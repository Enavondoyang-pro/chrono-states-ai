import type { GameCommand } from "./commands";
import { normalizeMapGeoId } from "../data/mapCountryRegistry";
import type { MapTerritoryChange } from "./mapTerritory";
import type {
  AiWorldDirectorSource,
  CountryId,
  EventTone,
  GameEvent,
  GameState,
  JumpForwardDuration,
  MapCountrySelection,
  PendingAction,
} from "../types/game";

const LM_STUDIO_API_BASE = "/lmstudio/v1";
const REQUEST_TIMEOUT_MS = 180_000;

export type WorldDirectorRelationChange = {
  targetGeoId: string | null;
  targetCountryId: CountryId | null;
  targetName: string;
  delta: number;
  reason: string;
};

export type WorldDirectorResult = {
  source: AiWorldDirectorSource;
  fallbackReason?: string;
  summary: string;
  events: GameEvent[];
  relationChanges: WorldDirectorRelationChange[];
  territoryChanges: MapTerritoryChange[];
};

type RunWorldDirectorParams = {
  gameState: GameState;
  command: GameCommand;
  selectedTarget: MapCountrySelection | null;
  nextTurn: number;
  jumpForwardDuration?: JumpForwardDuration;
  jumpForwardLabel?: string;
  diplomaticSummary?: string;
  pendingActions?: PendingAction[];
  processedCommands?: GameCommand[];
};

type LmStudioModelsResponse = {
  data?: Array<{
    id?: string;
  }>;
};

type LmStudioChatResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
      reasoning_content?: string | null;
    };
    finish_reason?: string | null;
  }>;
};

type LmWorldDirectorResponse = {
  summary?: string;
  events?: Array<{
    title?: string;
    text?: string;
    tone?: string;
  }>;
  relationChanges?: Array<{
    targetGeoId?: string | null;
    targetCountryId?: string | null;
    targetName?: string;
    delta?: number;
    reason?: string;
  }>;
  territoryChanges?: Array<{
    targetGeoId?: string;
    newOwnerCountryId?: string | null;
    targetName?: string;
    reason?: string;
  }>;
};

const validCountryIds: CountryId[] = [
  "russia",
  "germany",
  "france",
  "britain",
  "austria",
  "ottoman",
];

const validEventTones: EventTone[] = ["neutral", "good", "warning", "danger"];

export async function runWorldDirectorWithFallback(
  params: RunWorldDirectorParams
): Promise<WorldDirectorResult> {
  const lmStudioResult = await tryRunWorldDirectorWithLmStudio(params);

  if (lmStudioResult.ok) {
    return lmStudioResult.result;
  }

  return createFallbackWorldDirectorResult({
    ...params,
    fallbackReason: lmStudioResult.reason,
  });
}

async function tryRunWorldDirectorWithLmStudio(
  params: RunWorldDirectorParams
): Promise<
  | {
      ok: true;
      result: WorldDirectorResult;
    }
  | {
      ok: false;
      reason: string;
    }
> {
  try {
    const modelId = await getLoadedModelId();

    if (!modelId) {
      return {
        ok: false,
        reason: "AI World Director: LM Studio не вернул модель через /v1/models.",
      };
    }

    const response = await requestWorldDirectorCompletion(modelId, params);
    const rawContent = getAssistantContent(response);
    const finishReason = response.choices?.[0]?.finish_reason ?? "unknown";

    if (!rawContent) {
      return {
        ok: false,
        reason: `AI World Director: пустой ответ LM Studio. finish_reason=${finishReason}.`,
      };
    }

    const parsed = parseJsonFromModel(rawContent);

    if (!parsed) {
      return {
        ok: false,
        reason: `AI World Director: ответ пришёл, но это невалидный JSON. Начало ответа: ${rawContent
          .slice(0, 220)
          .replace(/\s+/g, " ")}`,
      };
    }

    return {
      ok: true,
      result: normalizeWorldDirectorResult(parsed, params),
    };
  } catch (error) {
    return {
      ok: false,
      reason: getReadableErrorReason(error),
    };
  }
}

async function getLoadedModelId(): Promise<string | null> {
  const response = await fetchJsonWithTimeout<LmStudioModelsResponse>(
    `${LM_STUDIO_API_BASE}/models`,
    {
      method: "GET",
    },
    5_000
  );

  const modelId = response.data?.find((model) => Boolean(model.id))?.id;

  return modelId ?? null;
}

async function requestWorldDirectorCompletion(
  modelId: string,
  params: RunWorldDirectorParams
): Promise<LmStudioChatResponse> {
  const payload: Record<string, unknown> = {
    model: modelId,
    messages: [
      {
        role: "system",
        content: buildWorldDirectorSystemPrompt(),
      },
      {
        role: "user",
        content: buildWorldDirectorUserPrompt(params),
      },
    ],
    temperature: 0.2,
    top_p: 0.8,
    max_tokens: 900,
    stream: false,
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "world_director_result",
        strict: true,
        schema: buildWorldDirectorJsonSchema(),
      },
    },
  };

  return await fetchJsonWithTimeout<LmStudioChatResponse>(
    `${LM_STUDIO_API_BASE}/chat/completions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
    REQUEST_TIMEOUT_MS
  );
}

function buildWorldDirectorSystemPrompt(): string {
  return [
    "Ты AI World Director для браузерной grand strategy игры.",
    "Твоя задача — создать мировую реакцию на команду игрока.",
    "Не меняй состояние игры напрямую.",
    "Не симулируй бесконечную историю.",
    "Верни только валидный JSON.",
    "Не пиши reasoning.",
    "Не пиши markdown.",
    "Не используй блоки кода.",
    "События должны быть короткими и игровыми.",
    "relationChanges — это только рекомендации, движок сам проверит и применит их.",
    "Не создавай больше 4 событий.",
    "Не создавай больше 6 изменений отношений.",
    "delta должен быть от -15 до 15.",
    "Если команда мягкая, изменения должны быть небольшими.",
    "Если команда военная или кризисная, события должны быть напряжёнными.",
    "/no_think",
  ].join("\n");
}

function buildWorldDirectorUserPrompt(params: RunWorldDirectorParams): string {
  const playerCountry = params.gameState.countries.find(
    (country) => country.id === params.gameState.playerCountryId
  );

  const selectedTarget = params.selectedTarget
    ? {
        geoId: params.selectedTarget.geoId,
        name: params.selectedTarget.name,
        actionTargetName: params.selectedTarget.actionTargetName,
        iso3: params.selectedTarget.iso3,
        linkedCountryId: params.selectedTarget.linkedCountryId,
        isCoreCountry: params.selectedTarget.isCoreCountry,
        relationToPlayer: params.selectedTarget.relationToPlayer,
        statusToPlayer: params.selectedTarget.statusToPlayer,
      }
    : null;

  const coreCountries = params.gameState.countries.map((country) => ({
    id: country.id,
    name: country.name,
    shortName: country.shortName,
    relationToPlayer: country.relationToPlayer,
    statusToPlayer: country.statusToPlayer,
    economy: country.economy,
    army: country.army,
    diplomacy: country.diplomacy,
    stability: country.stability,
  }));

  const recentTurns = params.gameState.turnHistory.slice(0, 5).map((entry) => ({
    turn: entry.turn,
    year: entry.year,
    target: entry.targetName,
    commandType: entry.commandType,
    commandSource: entry.commandSource,
    commandFallback: Boolean(entry.commandFallbackReason),
    directorSource: entry.worldDirectorSource,
    directorFallback: Boolean(entry.worldDirectorFallbackReason),
    summary: truncateForPrompt(entry.worldDirectorSummary, 180),
    relationChanges: entry.relationChanges.slice(0, 3).map((change) => ({
      target: change.targetName,
      delta: change.delta,
      reason: truncateForPrompt(change.reason, 120),
    })),
  }));

  return JSON.stringify(
    {
      task: "Create world reaction for this strategy game command batch.",
      turn: params.nextTurn,
      year: params.gameState.year,
      date: params.gameState.date,
      jumpForward: params.jumpForwardLabel
        ? {
            duration: params.jumpForwardDuration ?? null,
            label: params.jumpForwardLabel,
          }
        : null,
      playerCountry: playerCountry
        ? {
            id: playerCountry.id,
            name: playerCountry.name,
            economy: playerCountry.economy,
            army: playerCountry.army,
            diplomacy: playerCountry.diplomacy,
            stability: playerCountry.stability,
          }
        : null,
      command: {
        source: params.command.source,
        type: params.command.type,
        category: params.command.category,
        targetGeoId: params.command.targetGeoId,
        targetCountryId: params.command.targetCountryId,
        targetName: params.command.targetName,
        intensity: params.command.intensity,
        method: params.command.method,
        description: params.command.description,
      },
      pendingActions: (params.pendingActions ?? []).map((action) => ({
        text: truncateForPrompt(action.text, 220),
        targetName: action.targetName,
      })),
      processedCommands: (params.processedCommands ?? []).map((command) => ({
        type: command.type,
        targetName: command.targetName,
        intensity: command.intensity,
      })),
      diplomaticSummary: params.diplomaticSummary ?? null,
      selectedTarget,
      coreCountries,
      recentTurns,
      rules: [
        "Return only JSON.",
        "Do not directly rewrite the whole world.",
        "Events must be plausible and short.",
        "Use recentTurns as short-term campaign memory and avoid contradicting it.",
        "Use diplomaticSummary when evaluating diplomacy.",
        "Escalate or de-escalate consistently with repeated recent actions.",
        "Relation changes are recommendations only.",
        "For non-core countries use targetCountryId null and targetGeoId if known.",
        "Core country ids allowed: russia, germany, france, britain, austria, ottoman.",
        "Core geo ids: russia=643, germany=276, france=250, britain=826, austria=040, ottoman=792.",
        "Use territoryChanges sparingly for major war outcomes or annexations.",
        "newOwnerCountryId null restores default map ownership for that geoId.",
      ],
    },
    null,
    2
  );
}

function buildWorldDirectorJsonSchema() {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      summary: {
        type: "string",
      },
      events: {
        type: "array",
        maxItems: 4,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            title: {
              type: "string",
            },
            text: {
              type: "string",
            },
            tone: {
              type: "string",
              enum: validEventTones,
            },
          },
          required: ["title", "text", "tone"],
        },
      },
      relationChanges: {
        type: "array",
        maxItems: 6,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            targetGeoId: {
              type: ["string", "null"],
            },
            targetCountryId: {
              type: ["string", "null"],
              enum: [...validCountryIds, null],
            },
            targetName: {
              type: "string",
            },
            delta: {
              type: "integer",
              minimum: -15,
              maximum: 15,
            },
            reason: {
              type: "string",
            },
          },
          required: [
            "targetGeoId",
            "targetCountryId",
            "targetName",
            "delta",
            "reason",
          ],
        },
      },
      territoryChanges: {
        type: "array",
        maxItems: 4,
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            targetGeoId: {
              type: "string",
            },
            newOwnerCountryId: {
              type: ["string", "null"],
              enum: [...validCountryIds, null],
            },
            targetName: {
              type: "string",
            },
            reason: {
              type: "string",
            },
          },
          required: [
            "targetGeoId",
            "newOwnerCountryId",
            "targetName",
            "reason",
          ],
        },
      },
    },
    required: ["summary", "events", "relationChanges", "territoryChanges"],
  };
}

function truncateForPrompt(value: string, maxLength: number): string {
  const normalizedValue = value.replace(/\s+/g, " ").trim();

  if (normalizedValue.length <= maxLength) {
    return normalizedValue;
  }

  return `${normalizedValue.slice(0, maxLength - 3).trim()}...`;
}

function normalizeWorldDirectorResult(
  rawResult: LmWorldDirectorResponse,
  params: RunWorldDirectorParams
): WorldDirectorResult {
  const summary =
    typeof rawResult.summary === "string" && rawResult.summary.trim()
      ? rawResult.summary.trim()
      : "AI World Director обработал последствия приказа.";

  const events = normalizeDirectorEvents(rawResult.events, params);
  const relationChanges = normalizeRelationChanges(
    rawResult.relationChanges,
    params
  );
  const territoryChanges = normalizeTerritoryChanges(
    rawResult.territoryChanges,
    params
  );

  return {
    source: "lm-studio",
    summary,
    events,
    relationChanges,
    territoryChanges,
  };
}

function normalizeDirectorEvents(
  rawEvents: LmWorldDirectorResponse["events"],
  params: RunWorldDirectorParams
): GameEvent[] {
  const safeEvents = Array.isArray(rawEvents) ? rawEvents.slice(0, 4) : [];

  if (safeEvents.length === 0) {
    return [
      {
        id: `turn-${params.nextTurn}-world-director-${params.command.id}-0`,
        turn: params.nextTurn,
        title: "AI World Director обработал последствия",
        text: "Мировая система оценивает последствия приказа игрока.",
        tone: "neutral",
      },
    ];
  }

  return safeEvents.map((event, index) => ({
    id: `turn-${params.nextTurn}-world-director-${params.command.id}-${index}`,
    turn: params.nextTurn,
    title:
      typeof event.title === "string" && event.title.trim()
        ? event.title.trim().slice(0, 90)
        : "Мировая реакция",
    text:
      typeof event.text === "string" && event.text.trim()
        ? event.text.trim().slice(0, 420)
        : "Мировые акторы оценивают последствия приказа.",
    tone: normalizeEventTone(event.tone),
  }));
}

function normalizeRelationChanges(
  rawChanges: LmWorldDirectorResponse["relationChanges"],
  params: RunWorldDirectorParams
): WorldDirectorRelationChange[] {
  const safeChanges = Array.isArray(rawChanges) ? rawChanges.slice(0, 6) : [];

  return safeChanges
    .map((change): WorldDirectorRelationChange | null => {
      const targetCountryId = normalizeCountryId(change.targetCountryId);
      const targetGeoId =
        typeof change.targetGeoId === "string" && change.targetGeoId.trim()
          ? normalizeMapGeoId(change.targetGeoId.trim())
          : null;

      const targetName =
        typeof change.targetName === "string" && change.targetName.trim()
          ? change.targetName.trim().slice(0, 80)
          : getFallbackTargetName({
              targetCountryId,
              targetGeoId,
              params,
            });

      if (!targetName) {
        return null;
      }

      const delta =
        typeof change.delta === "number"
          ? clamp(Math.round(change.delta), -15, 15)
          : 0;

      if (delta === 0) {
        return null;
      }

      const reason =
        typeof change.reason === "string" && change.reason.trim()
          ? change.reason.trim().slice(0, 180)
          : "AI World Director изменил дипломатическое восприятие.";

      return {
        targetGeoId,
        targetCountryId,
        targetName,
        delta,
        reason,
      };
    })
    .filter((change): change is WorldDirectorRelationChange => change !== null);
}

function normalizeTerritoryChanges(
  rawChanges: LmWorldDirectorResponse["territoryChanges"],
  params: RunWorldDirectorParams
): MapTerritoryChange[] {
  if (!Array.isArray(rawChanges)) {
    return [];
  }

  return rawChanges
    .map((change) => {
      if (!change || typeof change !== "object") {
        return null;
      }

      const targetGeoId = normalizeMapGeoId(change.targetGeoId);

      if (!targetGeoId) {
        return null;
      }

      const newOwnerCountryId =
        change.newOwnerCountryId === null
          ? null
          : normalizeCountryId(change.newOwnerCountryId);

      const targetName =
        typeof change.targetName === "string" && change.targetName.trim()
          ? change.targetName.trim()
          : params.selectedTarget?.actionTargetName ?? targetGeoId;

      const reason =
        typeof change.reason === "string" && change.reason.trim()
          ? change.reason.trim().slice(0, 180)
          : "AI World Director изменил контроль над территорией.";

      return {
        targetGeoId,
        newOwnerCountryId,
        targetName,
        reason,
      };
    })
    .filter((change): change is MapTerritoryChange => change !== null);
}

function createFallbackWorldDirectorResult(
  params: RunWorldDirectorParams & { fallbackReason: string }
): WorldDirectorResult {
  const { command, nextTurn, selectedTarget, fallbackReason } = params;
  const targetName =
    command.targetName ?? selectedTarget?.actionTargetName ?? "выбранная страна";

  const relationChanges: WorldDirectorRelationChange[] = [];
  const territoryChanges: MapTerritoryChange[] = [];

  if (command.type === "economic_pressure" && commandHasTarget(command)) {
    relationChanges.push({
      targetGeoId: command.targetGeoId ?? selectedTarget?.geoId ?? null,
      targetCountryId: command.targetCountryId,
      targetName,
      delta: -2,
      reason: "Экономическое давление ухудшает доверие целевой страны.",
    });
  }

  if (command.type === "diplomatic_talks" && commandHasTarget(command)) {
    relationChanges.push({
      targetGeoId: command.targetGeoId ?? selectedTarget?.geoId ?? null,
      targetCountryId: command.targetCountryId,
      targetName,
      delta: 2,
      reason: "Дипломатический контакт снижает напряжённость.",
    });
  }

  if (command.type === "declare_war" && commandHasTarget(command)) {
    relationChanges.push({
      targetGeoId: command.targetGeoId ?? selectedTarget?.geoId ?? null,
      targetCountryId: command.targetCountryId,
      targetName,
      delta: -5,
      reason: "Объявление войны усиливает долгосрочную враждебность.",
    });

    const targetGeoId = normalizeMapGeoId(
      command.targetGeoId ?? selectedTarget?.geoId
    );

    if (targetGeoId && command.targetCountryId) {
      territoryChanges.push({
        targetGeoId,
        newOwnerCountryId: params.gameState.playerCountryId,
        targetName,
        reason: "Военная кампания даёт игроку контроль над ключевой территорией цели.",
      });
    }
  }

  const tone: EventTone =
    command.type === "declare_war"
      ? "danger"
      : command.type === "economic_pressure" || command.type === "military_build_up"
        ? "warning"
        : command.type === "diplomatic_talks" || command.type === "industrial_investment"
          ? "good"
          : "neutral";

  return {
    source: "local-rules",
    fallbackReason,
    summary: "AI World Director не смог получить валидный ответ LM Studio.",
    events: [
      {
        id: `turn-${nextTurn}-world-director-fallback-${command.id}`,
        turn: nextTurn,
        title: "AI World Director: резервный режим",
        text: `Мир обработал последствия по локальным правилам. Причина: ${fallbackReason}`,
        tone,
      },
    ],
    relationChanges,
    territoryChanges,
  };
}

function getAssistantContent(response: LmStudioChatResponse): string | null {
  const message = response.choices?.[0]?.message;

  if (typeof message?.content === "string" && message.content.trim()) {
    return message.content.trim();
  }

  if (
    typeof message?.reasoning_content === "string" &&
    message.reasoning_content.trim()
  ) {
    return message.reasoning_content.trim();
  }

  return null;
}

function parseJsonFromModel(content: string): LmWorldDirectorResponse | null {
  const cleanedContent = content
    .trim()
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  const directParsed = tryParseDirectorObject(cleanedContent);

  if (directParsed) {
    return directParsed;
  }

  const candidates = extractBalancedJsonObjects(cleanedContent);

  for (const candidate of candidates) {
    const parsedCandidate = tryParseDirectorObject(candidate);

    if (parsedCandidate) {
      return parsedCandidate;
    }
  }

  return null;
}

function tryParseDirectorObject(value: string): LmWorldDirectorResponse | null {
  try {
    const parsed = JSON.parse(value) as LmWorldDirectorResponse;

    if (
      parsed &&
      typeof parsed === "object" &&
      typeof parsed.summary === "string" &&
      Array.isArray(parsed.events) &&
      Array.isArray(parsed.relationChanges) &&
      (parsed.territoryChanges === undefined ||
        Array.isArray(parsed.territoryChanges))
    ) {
      return parsed;
    }

    return null;
  } catch {
    return null;
  }
}

function extractBalancedJsonObjects(value: string): string[] {
  const results: string[] = [];
  let depth = 0;
  let startIndex = -1;
  let isInsideString = false;
  let isEscaped = false;

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];

    if (isInsideString) {
      if (isEscaped) {
        isEscaped = false;
      } else if (char === "\\") {
        isEscaped = true;
      } else if (char === '"') {
        isInsideString = false;
      }

      continue;
    }

    if (char === '"') {
      isInsideString = true;
      continue;
    }

    if (char === "{") {
      if (depth === 0) {
        startIndex = index;
      }

      depth += 1;
      continue;
    }

    if (char === "}") {
      if (depth > 0) {
        depth -= 1;

        if (depth === 0 && startIndex !== -1) {
          results.push(value.slice(startIndex, index + 1));
          startIndex = -1;
        }
      }
    }
  }

  return results;
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function getReadableErrorReason(error: unknown): string {
  if (error instanceof DOMException && error.name === "AbortError") {
    return "AI World Director: превышено время ожидания ответа 180 секунд.";
  }

  if (error instanceof Error) {
    return `AI World Director: ошибка запроса: ${error.message}`;
  }

  return "AI World Director: неизвестная ошибка запроса.";
}

function normalizeCountryId(value: unknown): CountryId | null {
  if (typeof value === "string" && validCountryIds.includes(value as CountryId)) {
    return value as CountryId;
  }

  return null;
}

function normalizeEventTone(value: unknown): EventTone {
  if (typeof value === "string" && validEventTones.includes(value as EventTone)) {
    return value as EventTone;
  }

  return "neutral";
}

function getFallbackTargetName(params: {
  targetCountryId: CountryId | null;
  targetGeoId: string | null;
  params: RunWorldDirectorParams;
}): string | null {
  const { targetCountryId, targetGeoId, params: runParams } = params;

  if (targetCountryId) {
    const country = runParams.gameState.countries.find(
      (item) => item.id === targetCountryId
    );

    if (country) {
      return country.name;
    }
  }

  if (targetGeoId && runParams.selectedTarget?.geoId === targetGeoId) {
    return runParams.selectedTarget.actionTargetName;
  }

  if (runParams.command.targetName) {
    return runParams.command.targetName;
  }

  return null;
}

function commandHasTarget(command: GameCommand): boolean {
  return Boolean(command.targetGeoId || command.targetCountryId || command.targetName);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

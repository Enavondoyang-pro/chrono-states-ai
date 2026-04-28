import {
  createCommandId,
  type CommandIntensity,
  type GameCommand,
  type GameCommandType,
} from "./commands";
import {
  detectActionCategory,
  detectTargetCountryId,
  interpretPlayerActionLocally,
  type InterpretPlayerActionParams,
} from "./localAIInterpreter";
import type { ActionCategory, CountryId } from "../types/game";

const LM_STUDIO_API_BASE = "/lmstudio/v1";
const REQUEST_TIMEOUT_MS = 1000_000;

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

type LmStudioCommandResponse = {
  type?: string;
  targetGeoId?: string | null;
  targetCountryId?: string | null;
  targetName?: string | null;
  intensity?: number;
  method?: string;
  description?: string;
  confidence?: number;
};

type LmStudioAttemptResult =
  | {
      ok: true;
      command: GameCommand;
    }
  | {
      ok: false;
      reason: string;
    };

const validCommandTypes: GameCommandType[] = [
  "declare_war",
  "peace_talks",
  "diplomatic_talks",
  "economic_pressure",
  "military_build_up",
  "industrial_investment",
  "internal_reform",
  "general_order",
];

const validCountryIds: CountryId[] = [
  "russia",
  "germany",
  "france",
  "britain",
  "austria",
  "ottoman",
];

export async function interpretPlayerActionWithLmStudioFallback(
  params: InterpretPlayerActionParams
): Promise<GameCommand> {
  const fallbackCommand = interpretPlayerActionLocally(params);

  const lmStudioResult = await tryInterpretPlayerActionWithLmStudio(
    params,
    fallbackCommand
  );

  if (lmStudioResult.ok) {
    return lmStudioResult.command;
  }

  return {
    ...fallbackCommand,
    fallbackReason: lmStudioResult.reason,
  };
}

async function tryInterpretPlayerActionWithLmStudio(
  params: InterpretPlayerActionParams,
  fallbackCommand: GameCommand
): Promise<LmStudioAttemptResult> {
  try {
    const modelId = await getLoadedModelId();

    if (!modelId) {
      return {
        ok: false,
        reason: "LM Studio: модель не найдена через /v1/models.",
      };
    }

    const response = await requestChatCompletion(modelId, params);
    const rawContent = getAssistantContent(response);
    const finishReason = response.choices?.[0]?.finish_reason ?? "unknown";

    if (!rawContent) {
      return {
        ok: false,
        reason: `LM Studio: пустой ответ. finish_reason=${finishReason}.`,
      };
    }

    const parsedCommand = parseJsonFromModel(rawContent);

    if (!parsedCommand) {
      return {
        ok: false,
        reason: `LM Studio: ответ пришёл, но это невалидный JSON. Начало ответа: ${rawContent
          .slice(0, 220)
          .replace(/\s+/g, " ")}`,
      };
    }

    const command = normalizeLmStudioCommand({
      rawCommand: parsedCommand,
      params,
      fallbackCommand,
    });

    return {
      ok: true,
      command,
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

async function requestChatCompletion(
  modelId: string,
  params: InterpretPlayerActionParams
): Promise<LmStudioChatResponse> {
  const structuredPayload = buildChatPayload({
    modelId,
    params,
    useStructuredOutput: true,
  });

  try {
    return await fetchJsonWithTimeout<LmStudioChatResponse>(
      `${LM_STUDIO_API_BASE}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(structuredPayload),
      },
      REQUEST_TIMEOUT_MS
    );
  } catch (error) {
    console.warn(
      "LM Studio structured JSON request failed. Retrying without response_format.",
      error
    );

    const plainPayload = buildChatPayload({
      modelId,
      params,
      useStructuredOutput: false,
    });

    return await fetchJsonWithTimeout<LmStudioChatResponse>(
      `${LM_STUDIO_API_BASE}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(plainPayload),
      },
      REQUEST_TIMEOUT_MS
    );
  }
}

function buildChatPayload(params: {
  modelId: string;
  params: InterpretPlayerActionParams;
  useStructuredOutput: boolean;
}): Record<string, unknown> {
  const { modelId, params: interpretParams, useStructuredOutput } = params;

  const payload: Record<string, unknown> = {
    model: modelId,
    messages: [
      {
        role: "system",
        content: buildSystemPrompt(),
      },
      {
        role: "user",
        content: buildCompactUserPrompt(interpretParams),
      },
    ],
    temperature: 0,
    top_p: 0.75,
    max_tokens: 180,
    stream: false,
  };

  if (useStructuredOutput) {
    payload.response_format = {
      type: "json_schema",
      json_schema: {
        name: "game_command",
        strict: true,
        schema: buildGameCommandJsonSchema(),
      },
    };
  }

  return payload;
}

function buildGameCommandJsonSchema() {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      type: {
        type: "string",
        enum: validCommandTypes,
      },
      targetGeoId: {
        type: ["string", "null"],
      },
      targetCountryId: {
        type: ["string", "null"],
        enum: [...validCountryIds, null],
      },
      targetName: {
        type: ["string", "null"],
      },
      intensity: {
        type: "integer",
        enum: [1, 2, 3, 4, 5],
      },
      method: {
        type: "string",
      },
      description: {
        type: "string",
      },
      confidence: {
        type: "number",
        minimum: 0,
        maximum: 1,
      },
    },
    required: [
      "type",
      "targetGeoId",
      "targetCountryId",
      "targetName",
      "intensity",
      "method",
      "description",
      "confidence",
    ],
  };
}

function buildSystemPrompt(): string {
  return [
    "Ты JSON-интерпретатор приказов для grand strategy игры.",
    "Верни только валидный JSON-объект.",
    "Не пиши reasoning.",
    "Не пиши thinking process.",
    "Не пиши markdown.",
    "Не пиши пояснения.",
    "Не используй блоки кода.",
    "Ответ должен быть только JSON.",
    "/no_think",
  ].join("\n");
}

function buildCompactUserPrompt(params: InterpretPlayerActionParams): string {
  const selectedTarget = params.selectedTarget
    ? {
        geoId: params.selectedTarget.geoId,
        iso3: params.selectedTarget.iso3,
        name: params.selectedTarget.name,
        actionTargetName: params.selectedTarget.actionTargetName,
        linkedCountryId: params.selectedTarget.linkedCountryId,
        isCoreCountry: params.selectedTarget.isCoreCountry,
      }
    : null;

  return [
    "/no_think",
    "Convert this strategy game order to JSON.",
    `Order: ${params.playerText}`,
    `Selected target: ${JSON.stringify(selectedTarget)}`,
    "Allowed type: declare_war, peace_talks, diplomatic_talks, economic_pressure, military_build_up, industrial_investment, internal_reform, general_order.",
    "Intensity must be 1, 2, 3, 4, or 5.",
    "For non-core countries targetCountryId must be null.",
    "If selected target exists and player does not clearly name another country, use selected target.",
    "Return JSON only.",
  ].join("\n");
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

function normalizeLmStudioCommand(params: {
  rawCommand: LmStudioCommandResponse;
  params: InterpretPlayerActionParams;
  fallbackCommand: GameCommand;
}): GameCommand {
  const { rawCommand, params: interpretParams, fallbackCommand } = params;

  const normalizedType = normalizeCommandType(
    rawCommand.type,
    fallbackCommand.type
  );

  const detectedCategory = detectActionCategory(interpretParams.playerText);
  const category = getCategoryForCommandType(normalizedType, detectedCategory);

  const detectedTargetCountryId = detectTargetCountryId(
    interpretParams.playerText,
    interpretParams.countries
  );

  const selectedTarget =
    interpretParams.selectedTarget?.statusToPlayer !== "player"
      ? interpretParams.selectedTarget
      : null;

  const rawCountryId =
    typeof rawCommand.targetCountryId === "string"
      ? rawCommand.targetCountryId
      : null;

  const targetCountryId =
    normalizeCountryId(rawCountryId) ??
    detectedTargetCountryId ??
    selectedTarget?.linkedCountryId ??
    fallbackCommand.targetCountryId;

  const rawGeoId =
    typeof rawCommand.targetGeoId === "string" && rawCommand.targetGeoId.trim()
      ? rawCommand.targetGeoId.trim()
      : null;

  const targetGeoId =
    rawGeoId ?? selectedTarget?.geoId ?? fallbackCommand.targetGeoId;

  const rawTargetName =
    typeof rawCommand.targetName === "string" && rawCommand.targetName.trim()
      ? rawCommand.targetName.trim()
      : null;

  const targetName =
    rawTargetName ??
    selectedTarget?.actionTargetName ??
    getCountryNameById(targetCountryId, interpretParams) ??
    fallbackCommand.targetName;

  const intensity = normalizeIntensity(
    rawCommand.intensity,
    fallbackCommand.intensity
  );

  const method =
    typeof rawCommand.method === "string" && rawCommand.method.trim()
      ? normalizeMethod(rawCommand.method)
      : fallbackCommand.method;

  const description =
    typeof rawCommand.description === "string" && rawCommand.description.trim()
      ? rawCommand.description.trim()
      : fallbackCommand.description;

  const confidence = normalizeConfidence(
    rawCommand.confidence,
    Math.max(fallbackCommand.confidence, 0.85)
  );

  return {
    id: createCommandId(interpretParams.turn),
    rawText: interpretParams.playerText,

    source: "lm-studio",

    type: normalizedType,
    category,

    targetGeoId,
    targetCountryId,
    targetName,

    intensity,
    method,
    description,

    confidence,
    needsTarget: commandNeedsTarget(normalizedType),
  };
}

function parseJsonFromModel(content: string): LmStudioCommandResponse | null {
  const cleanedContent = content
    .trim()
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  const directParsed = tryParseCommandObject(cleanedContent);

  if (directParsed) {
    return directParsed;
  }

  const candidates = extractBalancedJsonObjects(cleanedContent);

  for (const candidate of candidates) {
    const parsedCandidate = tryParseCommandObject(candidate);

    if (parsedCandidate) {
      return parsedCandidate;
    }
  }

  return null;
}

function tryParseCommandObject(value: string): LmStudioCommandResponse | null {
  try {
    const parsed = JSON.parse(value) as LmStudioCommandResponse;

    if (
      parsed &&
      typeof parsed === "object" &&
      typeof parsed.type === "string" &&
      validCommandTypes.includes(parsed.type as GameCommandType)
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
    return "LM Studio: превышено время ожидания ответа 180 секунд.";
  }

  if (error instanceof Error) {
    return `LM Studio: ошибка запроса: ${error.message}`;
  }

  return "LM Studio: неизвестная ошибка запроса.";
}

function normalizeCommandType(
  value: unknown,
  fallback: GameCommandType
): GameCommandType {
  if (
    typeof value === "string" &&
    validCommandTypes.includes(value as GameCommandType)
  ) {
    return value as GameCommandType;
  }

  return fallback;
}

function getCategoryForCommandType(
  type: GameCommandType,
  fallback: ActionCategory
): ActionCategory {
  if (type === "declare_war" || type === "military_build_up") {
    return "military";
  }

  if (type === "peace_talks" || type === "diplomatic_talks") {
    return "diplomacy";
  }

  if (type === "economic_pressure" || type === "industrial_investment") {
    return "economy";
  }

  if (type === "internal_reform") {
    return "internal";
  }

  return fallback;
}

function normalizeCountryId(value: string | null): CountryId | null {
  if (value && validCountryIds.includes(value as CountryId)) {
    return value as CountryId;
  }

  return null;
}

function getCountryNameById(
  countryId: CountryId | null,
  params: InterpretPlayerActionParams
): string | null {
  if (!countryId) {
    return null;
  }

  return (
    params.countries.find((country) => country.id === countryId)?.name ?? null
  );
}

function normalizeIntensity(
  value: unknown,
  fallback: CommandIntensity
): CommandIntensity {
  if (typeof value !== "number") {
    return fallback;
  }

  if (value <= 1) return 1;
  if (value === 2) return 2;
  if (value === 3) return 3;
  if (value === 4) return 4;

  return 5;
}

function normalizeConfidence(value: unknown, fallback: number): number {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return fallback;
  }

  return Math.max(0, Math.min(1, Number(value.toFixed(2))));
}

function normalizeMethod(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-zа-яё0-9]+/gi, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
}

function commandNeedsTarget(type: GameCommandType): boolean {
  return (
    type === "declare_war" ||
    type === "peace_talks" ||
    type === "diplomatic_talks" ||
    type === "economic_pressure"
  );
}

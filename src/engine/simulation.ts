import { getJumpForwardOption } from "../data/jumpForward";
import {
  getCoreCountryIdByGeoId,
  getMapCountryByCoreCountryId,
  normalizeMapGeoId,
} from "../data/mapCountryRegistry";
import {
  getCommandIntensityLabel,
  getGameCommandTypeLabel,
  type GameCommand,
} from "./commands";
import { clearQueuedActions, queuePlayerAction } from "./actionQueue";
import { getRecentDiplomaticSummary } from "./diplomacyChat";
import {
  advanceGameDateByDuration,
  getYearFromGameDate,
} from "./gameDate";
import { interpretPlayerActionWithLmStudioFallback } from "./lmStudioClient";
import {
  detectActionCategory,
  detectTargetCountryId,
} from "./localAIInterpreter";
import {
  runWorldDirectorWithFallback,
  type WorldDirectorRelationChange,
} from "./worldDirector";
import type {
  ActionCategory,
  Country,
  CountryId,
  DiplomaticStatus,
  GameEvent,
  GameState,
  JumpForwardDuration,
  MapCountrySelection,
  AiDiagnostics,
  PendingAction,
  TurnHistoryEntry,
  WorldCountryDynamicState,
} from "../types/game";

export { detectActionCategory, detectTargetCountryId };

import { createGameStateFromPreset } from "./presetBootstrap";
import {
  applyTerritoryChanges,
  createTerritoryChangeEvents,
} from "./mapTerritory";
import { createSnapshot } from "./snapshots";

const TURN_HISTORY_LIMIT = 50;

export type JumpForwardResult = {
  nextState: GameState;
  newEvents: GameEvent[];
  jumpTurn: number;
  preJumpSnapshotId: string;
};

export function createInitialGameState(): GameState {
  return createGameStateFromPreset({
    presetId: "modern-multipolar-2026",
    playerCountryId: "russia",
  });
}

export function getPlayerCountry(gameState: GameState): Country {
  const playerCountry = gameState.countries.find(
    (country) => country.id === gameState.playerCountryId
  );

  if (!playerCountry) {
    throw new Error("Страна игрока не найдена в состоянии игры.");
  }

  return playerCountry;
}

export function getWorldDiplomacyState(
  gameState: GameState,
  geoId: string,
  linkedCountryId: CountryId | null
): WorldCountryDynamicState {
  const normalizedGeoId = normalizeMapGeoId(geoId);

  if (linkedCountryId) {
    const linkedCountry = gameState.countries.find(
      (country) => country.id === linkedCountryId
    );

    if (linkedCountry) {
      return {
        geoId: normalizedGeoId,
        relationToPlayer: linkedCountry.relationToPlayer,
        statusToPlayer: linkedCountry.statusToPlayer,
        lastActionTurn: null,
      };
    }
  }

  return (
    gameState.worldDiplomacy[normalizedGeoId] ?? {
      geoId: normalizedGeoId,
      relationToPlayer: 0,
      statusToPlayer: "neutral",
      lastActionTurn: null,
    }
  );
}

export function getActionCategoryLabel(category: ActionCategory): string {
  if (category === "military") return "Военное";
  if (category === "economy") return "Экономическое";
  if (category === "diplomacy") return "Дипломатическое";
  if (category === "internal") return "Внутреннее";

  return "Общее";
}

export function getDiplomaticStatusLabel(status: DiplomaticStatus): string {
  if (status === "player") return "Игрок";
  if (status === "ally") return "Союзник";
  if (status === "friendly") return "Дружба";
  if (status === "neutral") return "Нейтралитет";
  if (status === "tense") return "Напряжение";
  if (status === "hostile") return "Вражда";

  return "Война";
}

export async function jumpForward(params: {
  currentState: GameState;
  duration: JumpForwardDuration;
  defaultTarget: MapCountrySelection | null;
}): Promise<JumpForwardResult> {
  const { currentState, duration, defaultTarget } = params;

  if (currentState.pendingActions.length === 0) {
    throw new Error(
      "Добавьте хотя бы один приказ в очередь перед Jump Forward."
    );
  }

  const stateWithSnapshot = createSnapshot({
    gameState: currentState,
    label: `Перед Jump Forward (${getJumpForwardOption(duration).shortLabel})`,
  });
  const preJumpSnapshotId = stateWithSnapshot.snapshots[0]?.id;

  if (!preJumpSnapshotId) {
    throw new Error("Не удалось создать снимок перед Jump Forward.");
  }

  const jumpOption = getJumpForwardOption(duration);
  const nextTurn = stateWithSnapshot.turn + 1;
  const nextDate = advanceGameDateByDuration(stateWithSnapshot.date, duration);
  const nextYear = getYearFromGameDate(nextDate);

  let countries = currentState.countries.map((country) => ({ ...country }));
  let worldDiplomacy = { ...currentState.worldDiplomacy };
  const processedCommands: GameCommand[] = [];
  const allEvents: GameEvent[] = [];

  for (const pendingAction of currentState.pendingActions) {
    const selectedTarget = buildTargetFromPendingAction(
      pendingAction,
      defaultTarget
    );

    const command = normalizeCommandTarget(
      await interpretPlayerActionWithLmStudioFallback({
        turn: stateWithSnapshot.turn,
        playerText: pendingAction.text,
        selectedTarget,
        countries: stateWithSnapshot.countries,
      }),
      stateWithSnapshot,
      selectedTarget
    );

    processedCommands.push(command);

    if (command.needsTarget && !commandHasTarget(command)) {
      allEvents.push(
        ...createTurnEvents({
          turn: currentState.turn,
          command,
          countries: currentState.countries,
        })
      );
      continue;
    }

    countries = countries.map((country) => {
      if (country.id !== currentState.playerCountryId) {
        return { ...country };
      }

      return applyPlayerCommand(country, command);
    });

    countries = simulateCoreWorldReaction({
      countries,
      playerCountryId: currentState.playerCountryId,
      command,
    });

    worldDiplomacy = simulateWorldTargetReaction({
      currentWorldDiplomacy: worldDiplomacy,
      selectedTarget,
      command,
      nextTurn,
    });
  }

  const primaryCommand = processedCommands[processedCommands.length - 1];

  if (!primaryCommand) {
    throw new Error("Не удалось обработать приказы.");
  }

  const worldDirectorResult = await runWorldDirectorWithFallback({
    gameState: currentState,
    command: primaryCommand,
    selectedTarget: defaultTarget,
    nextTurn,
    jumpForwardDuration: duration,
    jumpForwardLabel: jumpOption.label,
    diplomaticSummary: getRecentDiplomaticSummary(currentState),
    pendingActions: currentState.pendingActions,
    processedCommands,
  });

  countries = applyDirectorRelationChangesToCoreCountries({
    countries,
    relationChanges: worldDirectorResult.relationChanges,
    playerCountryId: currentState.playerCountryId,
  });

  worldDiplomacy = applyDirectorRelationChangesToWorldDiplomacy({
    currentWorldDiplomacy: worldDiplomacy,
    relationChanges: worldDirectorResult.relationChanges,
    nextTurn,
  });

  const territoryEvents = createTerritoryChangeEvents({
    turn: nextTurn,
    changes: worldDirectorResult.territoryChanges,
  });

  let mapOwnership = currentState.mapOwnership;

  if (worldDirectorResult.territoryChanges.length > 0) {
    const stateWithTerritory = applyTerritoryChanges(
      { ...currentState, mapOwnership },
      worldDirectorResult.territoryChanges
    );
    mapOwnership = stateWithTerritory.mapOwnership;
  }

  for (const command of processedCommands) {
    allEvents.push(
      ...createTurnEvents({
        turn: nextTurn,
        command,
        countries: currentState.countries,
      })
    );
  }

  allEvents.push(
    {
      id: `turn-${nextTurn}-jump-forward`,
      turn: nextTurn,
      title: "Jump Forward",
      text: `Время перемотано на ${jumpOption.label}. Обработано приказов: ${currentState.pendingActions.length}.`,
      tone: "neutral",
    },
    ...worldDirectorResult.events,
    ...territoryEvents
  );

  const combinedActionText = currentState.pendingActions
    .map((action, index) => `${index + 1}. ${action.text}`)
    .join("\n");

  const turnHistoryEntry = createTurnHistoryEntry({
    turn: nextTurn,
    year: nextYear,
    playerAction: combinedActionText,
    command: primaryCommand,
    selectedTarget: defaultTarget,
    worldDirectorResult,
    events: allEvents,
    jumpForwardLabel: jumpOption.label,
  });

  const nextState = clearQueuedActions({
    ...stateWithSnapshot,
    turn: nextTurn,
    year: nextYear,
    date: nextDate,
    countries,
    worldDiplomacy,
    mapOwnership,
    aiDiagnostics: {
      lastCommand: createCommandDiagnostics(primaryCommand, nextTurn),
      lastWorldDirector: createWorldDirectorDiagnostics(
        worldDirectorResult,
        nextTurn
      ),
    },
    turnHistory: [
      turnHistoryEntry,
      ...stateWithSnapshot.turnHistory,
    ].slice(0, TURN_HISTORY_LIMIT),
    events: [...allEvents, ...stateWithSnapshot.events],
  });

  return {
    nextState,
    newEvents: allEvents,
    jumpTurn: nextTurn,
    preJumpSnapshotId,
  };
}

/** @deprecated Используйте queuePlayerAction + jumpForward */
export async function processTurn(
  currentState: GameState,
  playerAction: string,
  selectedTarget: MapCountrySelection | null
): Promise<GameState> {
  const queuedState = queuePlayerAction({
    gameState: currentState,
    text: playerAction,
    lensId: "general",
    targetGeoId: selectedTarget?.geoId ?? null,
    targetCountryId: selectedTarget?.linkedCountryId ?? null,
    targetName: selectedTarget?.actionTargetName ?? null,
  });

  return jumpForward({
    currentState: queuedState,
    duration: "1month",
    defaultTarget: selectedTarget,
  }).then((result) => result.nextState);
}

function buildTargetFromPendingAction(
  pendingAction: PendingAction,
  defaultTarget: MapCountrySelection | null
): MapCountrySelection | null {
  if (!pendingAction.targetName) {
    return defaultTarget;
  }

  if (!defaultTarget) {
    return null;
  }

  return {
    ...defaultTarget,
    actionTargetName: pendingAction.targetName,
    linkedCountryId: pendingAction.targetCountryId,
  };
}

function normalizeCommandTarget(
  command: GameCommand,
  gameState: GameState,
  selectedTarget: MapCountrySelection | null
): GameCommand {
  const coreMapCountry = command.targetCountryId
    ? getMapCountryByCoreCountryId(command.targetCountryId)
    : null;

  const targetGeoId =
    coreMapCountry?.geoId ??
    (command.targetGeoId ? normalizeMapGeoId(command.targetGeoId) : null) ??
    selectedTarget?.geoId ??
    null;

  const targetCoreCountryId = targetGeoId
    ? getCoreCountryIdByGeoId(targetGeoId)
    : null;

  const targetCountryId =
    command.targetCountryId ??
    targetCoreCountryId ??
    (targetGeoId ? null : selectedTarget?.linkedCountryId ?? null);

  const targetCountry = targetCountryId
    ? gameState.countries.find((country) => country.id === targetCountryId) ??
      null
    : null;

  const targetName =
    command.targetName ??
    targetCountry?.name ??
    selectedTarget?.actionTargetName ??
    null;

  return {
    ...command,
    targetGeoId,
    targetCountryId,
    targetName,
  };
}

function applyPlayerCommand(player: Country, command: GameCommand): Country {
  const updatedPlayer = { ...player };
  const power = command.intensity;

  if (command.type === "declare_war") {
    updatedPlayer.army = clamp(updatedPlayer.army + 1, 0, 100);
    updatedPlayer.economy = clamp(updatedPlayer.economy - (2 + power), 0, 100);
    updatedPlayer.stability = clamp(
      updatedPlayer.stability - Math.ceil(power / 2),
      0,
      100
    );

    return updatedPlayer;
  }

  if (command.type === "military_build_up") {
    updatedPlayer.army = clamp(updatedPlayer.army + 2 + power, 0, 100);
    updatedPlayer.economy = clamp(
      updatedPlayer.economy - Math.ceil(power / 2),
      0,
      100
    );
    updatedPlayer.stability = clamp(updatedPlayer.stability - 1, 0, 100);

    return updatedPlayer;
  }

  if (command.type === "economic_pressure") {
    updatedPlayer.diplomacy = clamp(updatedPlayer.diplomacy - power, 0, 100);
    updatedPlayer.economy = clamp(updatedPlayer.economy - 1, 0, 100);

    return updatedPlayer;
  }

  if (command.type === "industrial_investment") {
    updatedPlayer.economy = clamp(updatedPlayer.economy + 2 + power, 0, 100);
    updatedPlayer.industry = clamp(updatedPlayer.industry + 2 + power, 0, 100);
    updatedPlayer.stability = clamp(updatedPlayer.stability + 1, 0, 100);

    return updatedPlayer;
  }

  if (command.type === "diplomatic_talks" || command.type === "peace_talks") {
    updatedPlayer.diplomacy = clamp(
      updatedPlayer.diplomacy + 2 + power,
      0,
      100
    );
    updatedPlayer.stability = clamp(updatedPlayer.stability + 1, 0, 100);

    return updatedPlayer;
  }

  if (command.type === "internal_reform") {
    updatedPlayer.stability = clamp(
      updatedPlayer.stability + 2 + power,
      0,
      100
    );
    updatedPlayer.economy = clamp(updatedPlayer.economy + 1, 0, 100);

    return updatedPlayer;
  }

  updatedPlayer.diplomacy = clamp(updatedPlayer.diplomacy + 1, 0, 100);

  return updatedPlayer;
}

function simulateCoreWorldReaction(params: {
  countries: Country[];
  playerCountryId: CountryId;
  command: GameCommand;
}): Country[] {
  const { countries, playerCountryId, command } = params;

  return countries.map((country) => {
    if (country.id === playerCountryId) {
      return country;
    }

    const updatedCountry = { ...country };
    const isTarget = country.id === command.targetCountryId;

    if (isTarget && command.type === "declare_war") {
      updatedCountry.relationToPlayer = -100;
      updatedCountry.statusToPlayer = "war";
      updatedCountry.army = clamp(
        updatedCountry.army + command.intensity,
        0,
        100
      );
      updatedCountry.stability = clamp(
        updatedCountry.stability - Math.ceil(command.intensity / 2),
        0,
        100
      );

      return updatedCountry;
    }

    if (
      isTarget &&
      command.type === "peace_talks" &&
      country.statusToPlayer === "war"
    ) {
      updatedCountry.relationToPlayer = -60;
      updatedCountry.statusToPlayer = "hostile";

      return updatedCountry;
    }

    if (command.type === "diplomatic_talks") {
      const improvement = isTarget ? 5 + command.intensity * 2 : 1;

      updatedCountry.relationToPlayer = clamp(
        updatedCountry.relationToPlayer + improvement,
        -100,
        100
      );
    }

    if (command.type === "economic_pressure") {
      const pressure = isTarget ? -(7 + command.intensity * 2) : -1;

      updatedCountry.relationToPlayer = clamp(
        updatedCountry.relationToPlayer + pressure,
        -100,
        100
      );
    }

    if (command.type === "military_build_up") {
      if (country.id === "germany" || country.id === "austria") {
        updatedCountry.relationToPlayer = clamp(
          updatedCountry.relationToPlayer - command.intensity,
          -100,
          100
        );
        updatedCountry.army = clamp(updatedCountry.army + 1, 0, 100);
      }

      if (country.id === "britain") {
        updatedCountry.relationToPlayer = clamp(
          updatedCountry.relationToPlayer - 1,
          -100,
          100
        );
      }
    }

    if (command.type === "internal_reform") {
      updatedCountry.relationToPlayer = clamp(
        updatedCountry.relationToPlayer + 1,
        -100,
        100
      );
    }

    if (updatedCountry.statusToPlayer !== "war") {
      updatedCountry.statusToPlayer = getStatusFromRelation(
        updatedCountry.relationToPlayer
      );
    }

    return updatedCountry;
  });
}

function simulateWorldTargetReaction(params: {
  currentWorldDiplomacy: Record<string, WorldCountryDynamicState>;
  selectedTarget: MapCountrySelection | null;
  command: GameCommand;
  nextTurn: number;
}): Record<string, WorldCountryDynamicState> {
  const { currentWorldDiplomacy, selectedTarget, command, nextTurn } = params;

  if (!selectedTarget || selectedTarget.statusToPlayer === "player") {
    return currentWorldDiplomacy;
  }

  if (selectedTarget.linkedCountryId !== null) {
    return currentWorldDiplomacy;
  }

  const targetGeoId = command.targetGeoId
    ? normalizeMapGeoId(command.targetGeoId)
    : normalizeMapGeoId(selectedTarget.geoId);

  if (!targetGeoId) {
    return currentWorldDiplomacy;
  }

  const previousState =
    currentWorldDiplomacy[targetGeoId] ?? {
      geoId: targetGeoId,
      relationToPlayer: 0,
      statusToPlayer: "neutral" as DiplomaticStatus,
      lastActionTurn: null,
    };

  let nextRelation = previousState.relationToPlayer;
  let nextStatus = previousState.statusToPlayer;

  if (command.type === "declare_war") {
    nextRelation = -100;
    nextStatus = "war";
  } else if (
    command.type === "peace_talks" &&
    previousState.statusToPlayer === "war"
  ) {
    nextRelation = -60;
    nextStatus = "hostile";
  } else if (command.type === "diplomatic_talks") {
    nextRelation = clamp(nextRelation + 5 + command.intensity * 2, -100, 100);
    nextStatus =
      previousState.statusToPlayer === "war"
        ? "war"
        : getStatusFromRelation(nextRelation);
  } else if (command.type === "economic_pressure") {
    nextRelation = clamp(nextRelation - (7 + command.intensity * 2), -100, 100);
    nextStatus =
      previousState.statusToPlayer === "war"
        ? "war"
        : getStatusFromRelation(nextRelation);
  } else if (command.type === "military_build_up") {
    nextRelation = clamp(nextRelation - command.intensity, -100, 100);
    nextStatus =
      previousState.statusToPlayer === "war"
        ? "war"
        : getStatusFromRelation(nextRelation);
  } else {
    return currentWorldDiplomacy;
  }

  return {
    ...currentWorldDiplomacy,
    [targetGeoId]: {
      geoId: targetGeoId,
      relationToPlayer: nextRelation,
      statusToPlayer: nextStatus,
      lastActionTurn: nextTurn,
    },
  };
}

function applyDirectorRelationChangesToCoreCountries(params: {
  countries: Country[];
  relationChanges: WorldDirectorRelationChange[];
  playerCountryId: CountryId;
}): Country[] {
  const { countries, relationChanges, playerCountryId } = params;

  return countries.map((country) => {
    if (country.id === playerCountryId) {
      return country;
    }

    const matchingChanges = relationChanges.filter((change) => {
      const changeCountryId = getCountryIdFromRelationChange(change);
      return changeCountryId === country.id;
    });

    if (matchingChanges.length === 0) {
      return country;
    }

    const totalDelta = matchingChanges.reduce(
      (sum, change) => sum + change.delta,
      0
    );

    const nextRelation = clamp(country.relationToPlayer + totalDelta, -100, 100);

    return {
      ...country,
      relationToPlayer: nextRelation,
      statusToPlayer:
        country.statusToPlayer === "war"
          ? "war"
          : getStatusFromRelation(nextRelation),
    };
  });
}

function applyDirectorRelationChangesToWorldDiplomacy(params: {
  currentWorldDiplomacy: Record<string, WorldCountryDynamicState>;
  relationChanges: WorldDirectorRelationChange[];
  nextTurn: number;
}): Record<string, WorldCountryDynamicState> {
  const { currentWorldDiplomacy, relationChanges, nextTurn } = params;
  const nextWorldDiplomacy = { ...currentWorldDiplomacy };

  for (const change of relationChanges) {
    const coreCountryId = getCountryIdFromRelationChange(change);

    if (coreCountryId) {
      continue;
    }

    if (!change.targetGeoId) {
      continue;
    }

    const targetGeoId = normalizeMapGeoId(change.targetGeoId);
    const previousState =
      nextWorldDiplomacy[targetGeoId] ?? {
        geoId: targetGeoId,
        relationToPlayer: 0,
        statusToPlayer: "neutral" as DiplomaticStatus,
        lastActionTurn: null,
      };

    const nextRelation = clamp(
      previousState.relationToPlayer + change.delta,
      -100,
      100
    );

    nextWorldDiplomacy[targetGeoId] = {
      geoId: targetGeoId,
      relationToPlayer: nextRelation,
      statusToPlayer:
        previousState.statusToPlayer === "war"
          ? "war"
          : getStatusFromRelation(nextRelation),
      lastActionTurn: nextTurn,
    };
  }

  return nextWorldDiplomacy;
}

function getCountryIdFromRelationChange(
  change: WorldDirectorRelationChange
): CountryId | null {
  if (change.targetCountryId) {
    return change.targetCountryId;
  }

  if (change.targetGeoId) {
    return getCoreCountryIdByGeoId(change.targetGeoId);
  }

  return null;
}

function createTurnEvents(params: {
  turn: number;
  command: GameCommand;
  countries: Country[];
}): GameEvent[] {
  const { turn, command, countries } = params;

  const targetCountry = countries.find(
    (country) => country.id === command.targetCountryId
  );

  const targetName = targetCountry?.name ?? command.targetName;

  const sourceLabel =
    command.source === "lm-studio" ? "LM Studio" : "локальные правила";

  const commandEventText = `${getGameCommandTypeLabel(
    command.type
  )}. Источник: ${sourceLabel}. Интенсивность: ${getCommandIntensityLabel(
    command.intensity
  )}. Метод: ${command.method}. Уверенность: ${Math.round(
    command.confidence * 100
  )}%. ${
    command.fallbackReason ? `Причина fallback: ${command.fallbackReason}` : ""
  }`.trim();

  const commandEvent: GameEvent = {
    id: `turn-${turn}-command-${command.id}`,
    turn,
    title:
      command.source === "lm-studio"
        ? "LM Studio распознал приказ"
        : "Локальный интерпретатор распознал приказ",
    text: commandEventText,
    tone: command.source === "lm-studio" ? "good" : "warning",
  };

  if (command.needsTarget && !targetName) {
    return [
      commandEvent,
      {
        id: `turn-${turn}-missing-target-${command.id}`,
        turn,
        title: "Цель приказа не определена",
        text: "Приказ требует цель. Выбери страну на карте или через поиск, затем повтори действие.",
        tone: "warning",
      },
    ];
  }

  if (targetName && command.type === "declare_war") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-war-player-${command.id}`,
        turn,
        title: "Война объявлена",
        text: `Россия объявила войну государству: ${targetName}.`,
        tone: "danger",
      },
      {
        id: `turn-${turn}-war-target-${command.id}`,
        turn,
        title: `Реакция: ${targetName}`,
        text: `${targetName} начинает мобилизацию и готовится к вооружённому конфликту с Россией.`,
        tone: "danger",
      },
      {
        id: `turn-${turn}-war-world-${command.id}`,
        turn,
        title: "Международный кризис",
        text: "Мировые центры силы встревожены резкой эскалацией. Риски расширения конфликта растут.",
        tone: "warning",
      },
    ];
  }

  if (targetName && command.type === "peace_talks") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-peace-player-${command.id}`,
        turn,
        title: "Мирная инициатива",
        text: `Россия предлагает начать переговоры с государством: ${targetName}.`,
        tone: "neutral",
      },
      {
        id: `turn-${turn}-peace-target-${command.id}`,
        turn,
        title: `Ответ: ${targetName}`,
        text: `${targetName} готова рассмотреть переговоры, но уровень доверия остаётся низким.`,
        tone: "warning",
      },
    ];
  }

  if (targetName && command.type === "diplomatic_talks") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-diplomacy-target-${command.id}`,
        turn,
        title: "Дипломатическая инициатива",
        text: `Россия начинает дипломатические переговоры с государством: ${targetName}.`,
        tone: "good",
      },
    ];
  }

  if (targetName && command.type === "economic_pressure") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-economy-pressure-${command.id}`,
        turn,
        title: "Экономическое давление",
        text: `Россия оказывает экономическое давление на государство: ${targetName}.`,
        tone: "warning",
      },
    ];
  }

  if (command.type === "military_build_up") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-military-player-${command.id}`,
        turn,
        title: "Военное усиление",
        text: `Россия усиливает военный потенциал. Детали приказа: ${command.description}`,
        tone: "warning",
      },
    ];
  }

  if (command.type === "industrial_investment") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-economy-player-${command.id}`,
        turn,
        title: "Экономическая программа",
        text: `Россия запускает экономическую программу. Детали приказа: ${command.description}`,
        tone: "good",
      },
    ];
  }

  if (command.type === "internal_reform") {
    return [
      commandEvent,
      {
        id: `turn-${turn}-internal-player-${command.id}`,
        turn,
        title: "Внутренняя политика",
        text: `Россия проводит внутренние изменения. Детали приказа: ${command.description}`,
        tone: "good",
      },
    ];
  }

  return [
    commandEvent,
    {
      id: `turn-${turn}-general-player-${command.id}`,
      turn,
      title: "Общий государственный приказ",
      text: `Приказ принят: ${command.description}`,
      tone: "neutral",
    },
  ];
}

function commandHasTarget(command: GameCommand): boolean {
  return Boolean(command.targetGeoId || command.targetCountryId || command.targetName);
}

function createCommandDiagnostics(
  command: GameCommand,
  turn: number
): NonNullable<AiDiagnostics["lastCommand"]> {
  return {
    turn,
    source: command.source,
    fallbackReason: command.fallbackReason ?? null,
  };
}

function createWorldDirectorDiagnostics(
  worldDirectorResult: Awaited<ReturnType<typeof runWorldDirectorWithFallback>>,
  turn: number
): NonNullable<AiDiagnostics["lastWorldDirector"]> {
  return {
    turn,
    source: worldDirectorResult.source,
    fallbackReason: worldDirectorResult.fallbackReason ?? null,
  };
}

function createTurnHistoryEntry(params: {
  turn: number;
  year: number;
  playerAction: string;
  command: GameCommand;
  selectedTarget: MapCountrySelection | null;
  worldDirectorResult: Awaited<ReturnType<typeof runWorldDirectorWithFallback>>;
  events: GameEvent[];
  jumpForwardLabel?: string;
}): TurnHistoryEntry {
  const {
    turn,
    year,
    playerAction,
    command,
    selectedTarget,
    worldDirectorResult,
    events,
    jumpForwardLabel,
  } = params;

  return {
    id: `turn-history-${turn}-${command.id}`,
    turn,
    year,
    playerAction: jumpForwardLabel
      ? `[Jump Forward: ${jumpForwardLabel}]\n${playerAction}`
      : playerAction,
    commandType: command.type,
    commandSource: command.source,
    commandFallbackReason: command.fallbackReason ?? null,
    targetName: command.targetName ?? selectedTarget?.actionTargetName ?? null,
    worldDirectorSource: worldDirectorResult.source,
    worldDirectorFallbackReason: worldDirectorResult.fallbackReason ?? null,
    worldDirectorSummary: worldDirectorResult.summary,
    eventTitles: events.map((event) => event.title),
    relationChanges: worldDirectorResult.relationChanges.map((change) => ({
      targetName: change.targetName,
      delta: change.delta,
      reason: change.reason,
    })),
  };
}

function getStatusFromRelation(relation: number): DiplomaticStatus {
  if (relation >= 70) return "ally";
  if (relation >= 25) return "friendly";
  if (relation > -15) return "neutral";
  if (relation > -40) return "tense";

  return "hostile";
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

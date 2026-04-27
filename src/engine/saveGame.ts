import type {
  AiDiagnostics,
  AiDiagnosticsEntry,
  AiCommandSource,
  AiWorldDirectorSource,
  Country,
  CountryId,
  DiplomaticStatus,
  EventTone,
  GameEvent,
  GameState,
  WorldCountryDynamicState,
} from "../types/game";

export const SAVE_VERSION = 1;

const SAVE_STORAGE_KEY = "chrono-states-ai:save-game";

type SavedGameEnvelope = {
  version: typeof SAVE_VERSION;
  gameState: GameState;
};

const validCountryIds: readonly CountryId[] = [
  "russia",
  "germany",
  "france",
  "britain",
  "austria",
  "ottoman",
];

const validDiplomaticStatuses: readonly DiplomaticStatus[] = [
  "player",
  "ally",
  "friendly",
  "neutral",
  "tense",
  "hostile",
  "war",
];

const validEventTones: readonly EventTone[] = [
  "neutral",
  "good",
  "warning",
  "danger",
];

const validAiSources: readonly (AiCommandSource | AiWorldDirectorSource)[] = [
  "lm-studio",
  "local-rules",
];

export function saveGameState(gameState: GameState): void {
  const storage = getLocalStorage();

  if (!storage) {
    return;
  }

  try {
    const envelope: SavedGameEnvelope = {
      version: SAVE_VERSION,
      gameState,
    };

    storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(envelope));
  } catch (error) {
    console.warn("Failed to save game state.", error);
  }
}

export function loadGameState(): GameState | null {
  const storage = getLocalStorage();

  if (!storage) {
    return null;
  }

  try {
    const rawSave = storage.getItem(SAVE_STORAGE_KEY);

    if (!rawSave) {
      return null;
    }

    const parsedSave = JSON.parse(rawSave) as unknown;

    if (!isSavedGameEnvelope(parsedSave)) {
      return null;
    }

    return parsedSave.gameState;
  } catch (error) {
    console.warn("Failed to load saved game state.", error);
    return null;
  }
}

export function clearSavedGameState(): void {
  const storage = getLocalStorage();

  if (!storage) {
    return;
  }

  try {
    storage.removeItem(SAVE_STORAGE_KEY);
  } catch (error) {
    console.warn("Failed to clear saved game state.", error);
  }
}

function getLocalStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function isSavedGameEnvelope(value: unknown): value is SavedGameEnvelope {
  return (
    isRecord(value) &&
    value.version === SAVE_VERSION &&
    isGameState(value.gameState)
  );
}

function isGameState(value: unknown): value is GameState {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isFiniteNumber(value.turn) &&
    isFiniteNumber(value.year) &&
    isCountryId(value.playerCountryId) &&
    Array.isArray(value.countries) &&
    value.countries.every(isCountry) &&
    isWorldDiplomacy(value.worldDiplomacy) &&
    isAiDiagnostics(value.aiDiagnostics) &&
    Array.isArray(value.events) &&
    value.events.every(isGameEvent)
  );
}

function isCountry(value: unknown): value is Country {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isCountryId(value.id) &&
    isString(value.name) &&
    isString(value.shortName) &&
    isString(value.government) &&
    isString(value.leader) &&
    isString(value.mapClassName) &&
    isFiniteNumber(value.stability) &&
    isFiniteNumber(value.economy) &&
    isFiniteNumber(value.army) &&
    isFiniteNumber(value.diplomacy) &&
    isFiniteNumber(value.industry) &&
    isFiniteNumber(value.population) &&
    isFiniteNumber(value.relationToPlayer) &&
    isDiplomaticStatus(value.statusToPlayer)
  );
}

function isWorldDiplomacy(
  value: unknown
): value is Record<string, WorldCountryDynamicState> {
  return isRecord(value) && Object.values(value).every(isWorldCountryState);
}

function isWorldCountryState(
  value: unknown
): value is WorldCountryDynamicState {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.geoId) &&
    isFiniteNumber(value.relationToPlayer) &&
    isDiplomaticStatus(value.statusToPlayer) &&
    (value.lastActionTurn === null || isFiniteNumber(value.lastActionTurn))
  );
}

function isAiDiagnostics(value: unknown): value is AiDiagnostics {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNullableAiDiagnosticsEntry<AiCommandSource>(value.lastCommand) &&
    isNullableAiDiagnosticsEntry<AiWorldDirectorSource>(
      value.lastWorldDirector
    )
  );
}

function isNullableAiDiagnosticsEntry<TSource extends string>(
  value: unknown
): value is AiDiagnosticsEntry<TSource> | null {
  if (value === null) {
    return true;
  }

  if (!isRecord(value)) {
    return false;
  }

  return (
    isFiniteNumber(value.turn) &&
    isAiSource(value.source) &&
    (value.fallbackReason === null || isString(value.fallbackReason))
  );
}

function isGameEvent(value: unknown): value is GameEvent {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.id) &&
    isFiniteNumber(value.turn) &&
    isString(value.title) &&
    isString(value.text) &&
    isEventTone(value.tone)
  );
}

function isCountryId(value: unknown): value is CountryId {
  return (
    isString(value) && (validCountryIds as readonly string[]).includes(value)
  );
}

function isDiplomaticStatus(value: unknown): value is DiplomaticStatus {
  return (
    isString(value) &&
    (validDiplomaticStatuses as readonly string[]).includes(value)
  );
}

function isEventTone(value: unknown): value is EventTone {
  return (
    isString(value) && (validEventTones as readonly string[]).includes(value)
  );
}

function isAiSource(
  value: unknown
): value is AiCommandSource | AiWorldDirectorSource {
  return isString(value) && (validAiSources as readonly string[]).includes(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

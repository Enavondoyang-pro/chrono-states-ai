import type { GamePreset, GamePresetId } from "../data/presets";
import type { CountryId, CustomPresetId, GameDate, MapGeoId } from "../types/game";

export type CustomGamePreset = {
  id: CustomPresetId;
  title: string;
  description: string;
  worldContext: string;
  startingDate: GameDate;
  playableCountries: CountryId[];
  defaultPlayerCountryId: CountryId;
  openingEventTitle: string;
  openingEventText: string;
  initialMapOwnership?: Partial<Record<MapGeoId, CountryId>>;
  createdAt: number;
  updatedAt: number;
};

export type PlayablePreset = GamePreset | CustomGamePreset;

const CUSTOM_PRESETS_STORAGE_KEY = "chrono-states-ai:custom-presets";

export function isCustomPresetId(
  presetId: string
): presetId is CustomPresetId {
  return presetId.startsWith("custom-");
}

export function loadCustomPresets(): CustomGamePreset[] {
  const storage = getLocalStorage();

  if (!storage) {
    return [];
  }

  try {
    const raw = storage.getItem(CUSTOM_PRESETS_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isCustomGamePreset);
  } catch {
    return [];
  }
}

export function saveCustomPresets(presets: CustomGamePreset[]): void {
  const storage = getLocalStorage();

  if (!storage) {
    return;
  }

  storage.setItem(CUSTOM_PRESETS_STORAGE_KEY, JSON.stringify(presets));
}

export function upsertCustomPreset(
  preset: Omit<CustomGamePreset, "id" | "createdAt" | "updatedAt"> & {
    id?: CustomPresetId;
  }
): CustomGamePreset {
  const existing = loadCustomPresets();
  const now = Date.now();
  const nextPreset: CustomGamePreset = {
    ...preset,
    id: preset.id ?? createCustomPresetId(preset.title),
    createdAt: preset.id
      ? existing.find((item) => item.id === preset.id)?.createdAt ?? now
      : now,
    updatedAt: now,
  };

  const nextPresets = [
    nextPreset,
    ...existing.filter((item) => item.id !== nextPreset.id),
  ];

  saveCustomPresets(nextPresets);

  return nextPreset;
}

export function deleteCustomPreset(presetId: CustomPresetId): void {
  saveCustomPresets(loadCustomPresets().filter((preset) => preset.id !== presetId));
}

export function getAllPlayablePresets(
  builtInPresets: GamePreset[]
): PlayablePreset[] {
  return [...loadCustomPresets(), ...builtInPresets];
}

export function resolvePresetById(
  presetId: GamePresetId | CustomPresetId | string,
  builtInPresets: GamePreset[]
): PlayablePreset | null {
  if (isCustomPresetId(presetId)) {
    return loadCustomPresets().find((preset) => preset.id === presetId) ?? null;
  }

  return builtInPresets.find((preset) => preset.id === presetId) ?? null;
}

function createCustomPresetId(title: string): CustomPresetId {
  const slug = title
    .toLowerCase()
    .replace(/[^a-zа-яё0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);

  return `custom-${slug || "preset"}-${Date.now()}`;
}

function isCustomGamePreset(value: unknown): value is CustomGamePreset {
  if (!value || typeof value !== "object") {
    return false;
  }

  const preset = value as CustomGamePreset;

  return (
    typeof preset.id === "string" &&
    preset.id.startsWith("custom-") &&
    typeof preset.title === "string" &&
    typeof preset.description === "string" &&
    typeof preset.worldContext === "string" &&
    typeof preset.openingEventTitle === "string" &&
    typeof preset.openingEventText === "string" &&
    Array.isArray(preset.playableCountries) &&
    typeof preset.defaultPlayerCountryId === "string" &&
    isGameDate(preset.startingDate) &&
    isOptionalMapOwnership(preset.initialMapOwnership)
  );
}

function isOptionalMapOwnership(
  value: unknown
): value is Partial<Record<MapGeoId, CountryId>> | undefined {
  if (value === undefined) {
    return true;
  }

  if (!value || typeof value !== "object") {
    return false;
  }

  return Object.values(value).every(
    (ownerId) => typeof ownerId === "string"
  );
}

function isGameDate(value: unknown): value is GameDate {
  if (!value || typeof value !== "object") {
    return false;
  }

  const date = value as GameDate;

  return (
    typeof date.year === "number" &&
    typeof date.month === "number" &&
    typeof date.day === "number"
  );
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

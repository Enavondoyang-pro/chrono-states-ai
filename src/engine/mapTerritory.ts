import { getCoreCountryIdByGeoId } from "../data/mapCountryRegistry";
import type { CountryId, GameState, MapGeoId } from "../types/game";

export type MapTerritoryChange = {
  targetGeoId: MapGeoId;
  newOwnerCountryId: CountryId | null;
  targetName: string;
  reason: string;
};

export function getDefaultMapOwner(geoId: MapGeoId): CountryId | null {
  return getCoreCountryIdByGeoId(geoId);
}

export function getEffectiveMapOwner(
  gameState: GameState,
  geoId: MapGeoId
): CountryId | null {
  const override = gameState.mapOwnership[geoId];

  if (override !== undefined) {
    return override;
  }

  return getDefaultMapOwner(geoId);
}

export function isTerritoryOccupied(
  gameState: GameState,
  geoId: MapGeoId
): boolean {
  const defaultOwner = getDefaultMapOwner(geoId);
  const effectiveOwner = getEffectiveMapOwner(gameState, geoId);

  if (!defaultOwner || !effectiveOwner) {
    return false;
  }

  return defaultOwner !== effectiveOwner;
}

export function applyTerritoryChanges(
  gameState: GameState,
  changes: MapTerritoryChange[]
): GameState {
  if (changes.length === 0) {
    return gameState;
  }

  const nextOwnership = { ...gameState.mapOwnership };

  for (const change of changes) {
    const defaultOwner = getDefaultMapOwner(change.targetGeoId);

    if (
      change.newOwnerCountryId === null ||
      change.newOwnerCountryId === defaultOwner
    ) {
      delete nextOwnership[change.targetGeoId];
      continue;
    }

    nextOwnership[change.targetGeoId] = change.newOwnerCountryId;
  }

  return {
    ...gameState,
    mapOwnership: nextOwnership,
  };
}

export function createTerritoryChangeEvents(params: {
  turn: number;
  changes: MapTerritoryChange[];
}): Array<{
  id: string;
  turn: number;
  title: string;
  text: string;
  tone: "neutral" | "good" | "warning" | "danger";
}> {
  return params.changes.map((change, index) => ({
    id: `turn-${params.turn}-territory-${change.targetGeoId}-${index}`,
    turn: params.turn,
    title: "Изменение контроля на карте",
    text: `${change.targetName}: ${change.reason}`,
    tone: "warning" as const,
  }));
}

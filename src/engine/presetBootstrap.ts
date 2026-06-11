import { initialCountries } from "../data/countries";
import { resolvePresetById, type PlayablePreset } from "../data/customPresets";
import { gamePresets } from "../data/presets";
import {
  getRelationToPlayer,
  getStatusFromRelation,
} from "../data/presets";
import type {
  Country,
  CountryId,
  GameEvent,
  GameState,
  PresetRef,
} from "../types/game";

export function createGameStateFromPreset(params: {
  presetId: PresetRef;
  playerCountryId: CountryId;
}): GameState {
  const preset = resolvePresetById(params.presetId, gamePresets);

  if (!preset) {
    throw new Error("Preset не найден.");
  }

  return createGameStateFromPlayablePreset(preset, params.playerCountryId);
}

export function createGameStateFromPlayablePreset(
  preset: PlayablePreset,
  playerCountryId: CountryId
): GameState {
  if (!preset.playableCountries.includes(playerCountryId)) {
    throw new Error("Выбранная страна недоступна в этом preset.");
  }

  const countries = bootstrapCountriesForPlayer(playerCountryId);
  const openingEvents: GameEvent[] = [
    {
      id: `preset-${preset.id}-opening`,
      turn: 1,
      title: preset.openingEventTitle,
      text: preset.openingEventText,
      tone: "neutral",
    },
    {
      id: `preset-${preset.id}-briefing`,
      turn: 1,
      title: "Брифинг руководства",
      text: `${preset.worldContext} Вы играете за ${countries.find((country) => country.id === playerCountryId)?.name ?? "государство"}.`,
      tone: "good",
    },
  ];

  return {
    turn: 1,
    year: preset.startingDate.year,
    date: { ...preset.startingDate },
    presetId: preset.id,
    playerCountryId,
    countries,
    worldDiplomacy: {},
    mapOwnership: getInitialMapOwnershipFromPreset(preset),
    pendingActions: [],
    diplomaticChats: [],
    activeChatId: null,
    advisorMessages: [],
    aiDiagnostics: {
      lastCommand: null,
      lastWorldDirector: null,
    },
    turnHistory: [],
    events: openingEvents,
    snapshots: [],
  };
}

function bootstrapCountriesForPlayer(playerCountryId: CountryId): Country[] {
  return initialCountries.map((country) => {
    const relationToPlayer = getRelationToPlayer(country.id, playerCountryId);

    return {
      ...country,
      relationToPlayer,
      statusToPlayer:
        country.id === playerCountryId
          ? "player"
          : getStatusFromRelation(relationToPlayer),
    };
  });
}

export function stripSnapshotsFromState(gameState: GameState): GameState {
  return {
    ...gameState,
    snapshots: [],
  };
}

function getInitialMapOwnershipFromPreset(
  preset: PlayablePreset
): Partial<Record<string, CountryId>> {
  if ("initialMapOwnership" in preset && preset.initialMapOwnership) {
    return { ...preset.initialMapOwnership };
  }

  return {};
}

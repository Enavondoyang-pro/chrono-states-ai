import { initialCountries } from "../data/countries";
import {
  getPresetById,
  getRelationToPlayer,
  getStatusFromRelation,
} from "../data/presets";
import type {
  Country,
  CountryId,
  GameEvent,
  GamePresetId,
  GameState,
} from "../types/game";

export function createGameStateFromPreset(params: {
  presetId: GamePresetId;
  playerCountryId: CountryId;
}): GameState {
  const preset = getPresetById(params.presetId);

  if (!preset.playableCountries.includes(params.playerCountryId)) {
    throw new Error("Выбранная страна недоступна в этом preset.");
  }

  const countries = bootstrapCountriesForPlayer(params.playerCountryId);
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
      text: `${preset.worldContext} Вы играете за ${countries.find((country) => country.id === params.playerCountryId)?.name ?? "государство"}.`,
      tone: "good",
    },
  ];

  return {
    turn: 1,
    year: preset.startingDate.year,
    date: { ...preset.startingDate },
    presetId: preset.id,
    playerCountryId: params.playerCountryId,
    countries,
    worldDiplomacy: {},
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

import type { CountryId, DiplomaticStatus, GameDate } from "../types/game";

export type GamePresetId = "modern-multipolar-2026" | "europe-tension-2026";

export type GamePreset = {
  id: GamePresetId;
  title: string;
  description: string;
  worldContext: string;
  startingDate: GameDate;
  playableCountries: CountryId[];
  defaultPlayerCountryId: CountryId;
  openingEventTitle: string;
  openingEventText: string;
};

export const gamePresets: GamePreset[] = [
  {
    id: "modern-multipolar-2026",
    title: "Многополярный мир 2026",
    description:
      "Современный геополитический сценарий. Экономика, дипломатия и сила связаны в хрупком равновесии.",
    worldContext:
      "2026 год. Мир остаётся многополярным. Крупные державы конкурируют за влияние, ресурсы и технологии.",
    startingDate: { year: 2026, month: 1, day: 1 },
    playableCountries: [
      "russia",
      "germany",
      "france",
      "britain",
      "austria",
      "ottoman",
    ],
    defaultPlayerCountryId: "russia",
    openingEventTitle: "Начало современного сценария",
    openingEventText:
      "Мир находится в состоянии сложного многополярного равновесия. Экономика, дипломатия, ресурсы и военная мощь связаны между собой.",
  },
  {
    id: "europe-tension-2026",
    title: "Европейское напряжение 2026",
    description:
      "Сценарий с повышенной европейской эскалацией. Дипломатия и экономика на первом плане.",
    worldContext:
      "2026 год. Европа остаётся центром стратегического соперничества. Любой приказ может быстро изменить баланс.",
    startingDate: { year: 2026, month: 3, day: 15 },
    playableCountries: ["russia", "germany", "france", "britain", "austria"],
    defaultPlayerCountryId: "germany",
    openingEventTitle: "Европа на грани",
    openingEventText:
      "Европейские державы находятся в состоянии повышенного напряжения. Дипломатические каналы работают, но доверие хрупко.",
  },
];

const relationMatrix: Record<CountryId, Record<CountryId, number>> = {
  russia: {
    russia: 100,
    germany: -20,
    france: 20,
    britain: 5,
    austria: -5,
    ottoman: -35,
  },
  germany: {
    russia: -15,
    germany: 100,
    france: 35,
    britain: 25,
    austria: 40,
    ottoman: -10,
  },
  france: {
    russia: 15,
    germany: 30,
    france: 100,
    britain: 45,
    austria: 20,
    ottoman: -5,
  },
  britain: {
    russia: 0,
    germany: 20,
    france: 40,
    britain: 100,
    austria: 15,
    ottoman: -15,
  },
  austria: {
    russia: -10,
    germany: 35,
    france: 25,
    britain: 10,
    austria: 100,
    ottoman: -20,
  },
  ottoman: {
    russia: -30,
    germany: -5,
    france: 0,
    britain: -10,
    austria: -15,
    ottoman: 100,
  },
};

export function getPresetById(presetId: GamePresetId): GamePreset {
  return gamePresets.find((preset) => preset.id === presetId) ?? gamePresets[0];
}

export function getRelationToPlayer(
  countryId: CountryId,
  playerCountryId: CountryId
): number {
  return relationMatrix[playerCountryId]?.[countryId] ?? 0;
}

export function getStatusFromRelation(relation: number): DiplomaticStatus {
  if (relation >= 70) return "ally";
  if (relation >= 25) return "friendly";
  if (relation > -15) return "neutral";
  if (relation > -40) return "tense";

  return "hostile";
}

export function getPlayableCountryLabel(countryId: CountryId): string {
  if (countryId === "russia") return "Россия";
  if (countryId === "germany") return "Германия";
  if (countryId === "france") return "Франция";
  if (countryId === "britain") return "Великобритания";
  if (countryId === "austria") return "Австрия";

  return "Турция";
}

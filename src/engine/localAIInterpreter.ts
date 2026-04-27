import { createCommandId, type GameCommand } from "./commands";
import type {
  ActionCategory,
  Country,
  CountryId,
  MapCountrySelection,
} from "../types/game";

export type InterpretPlayerActionParams = {
  turn: number;
  playerText: string;
  selectedTarget: MapCountrySelection | null;
  countries: Country[];
};

const countryAliases: Record<CountryId, string[]> = {
  russia: ["россия", "россий", "русск", "москва"],
  germany: ["герман", "немц", "берлин"],
  france: ["франц", "париж"],
  britain: ["британ", "англи", "лондон", "великобрит"],
  austria: ["австр", "вена"],
  ottoman: ["турц", "турция", "анкара", "стамбул"],
};

export function interpretPlayerActionLocally(
  params: InterpretPlayerActionParams
): GameCommand {
  const { turn, playerText, selectedTarget, countries } = params;
  const normalizedText = normalizeText(playerText);

  const category = detectActionCategory(playerText);
  const detectedTargetCountryId = detectTargetCountryId(playerText, countries);

  const selectedNonPlayerTarget =
    selectedTarget && selectedTarget.statusToPlayer !== "player"
      ? selectedTarget
      : null;

  const targetCountry = detectedTargetCountryId
    ? countries.find((country) => country.id === detectedTargetCountryId) ?? null
    : null;

  const targetCountryId =
    targetCountry?.id ?? selectedNonPlayerTarget?.linkedCountryId ?? null;

  const targetGeoId = selectedNonPlayerTarget?.geoId ?? null;

  const targetName =
    targetCountry?.name ?? selectedNonPlayerTarget?.actionTargetName ?? null;

  const hasTarget = targetName !== null;
  const intensity = detectIntensity(normalizedText);
  const type = detectCommandType({
    normalizedText,
    category,
    hasTarget,
  });

  return {
    id: createCommandId(turn),
    rawText: playerText,

    source: "local-rules",

    type,
    category,

    targetGeoId,
    targetCountryId,
    targetName,

    intensity,
    method: detectMethod(normalizedText, type),
    description: buildCommandDescription({
      playerText,
      targetName,
      intensity,
    }),

    confidence: estimateConfidence({
      normalizedText,
      category,
      hasTarget,
    }),
    needsTarget: commandNeedsTarget(type),
  };
}

export function detectActionCategory(actionText: string): ActionCategory {
  const text = normalizeText(actionText);

  if (
    includesAny(text, [
      "арм",
      "войск",
      "войн",
      "мобилизац",
      "фронт",
      "оборон",
      "атака",
      "атак",
      "наступ",
      "вторж",
      "границ",
      "воен",
      "флот",
      "артиллер",
      "дивиз",
      "корпус",
      "ракет",
      "пво",
      "удар",
      "оккуп",
    ])
  ) {
    return "military";
  }

  if (
    includesAny(text, [
      "эконом",
      "завод",
      "промышлен",
      "бюджет",
      "налог",
      "железн",
      "торгов",
      "производ",
      "инвест",
      "финанс",
      "санкц",
      "давлен",
      "экспорт",
      "импорт",
      "рынок",
      "энергет",
      "ресурс",
    ])
  ) {
    return "economy";
  }

  if (
    includesAny(text, [
      "диплом",
      "союз",
      "переговор",
      "договор",
      "посоль",
      "отношен",
      "мир",
      "пакт",
      "ультиматум",
      "конференц",
      "саммит",
      "коалиц",
    ])
  ) {
    return "diplomacy";
  }

  if (
    includesAny(text, [
      "реформ",
      "народ",
      "стабиль",
      "образован",
      "полици",
      "цензур",
      "закон",
      "восстан",
      "революц",
      "пропаганд",
      "здравоохран",
      "коррупц",
    ])
  ) {
    return "internal";
  }

  return "general";
}

export function detectTargetCountryId(
  actionText: string,
  countries: Country[]
): CountryId | null {
  const text = normalizeText(actionText);

  for (const country of countries) {
    if (country.id === "russia") {
      continue;
    }

    const aliases = countryAliases[country.id];
    const hasAlias = aliases.some((alias) => text.includes(alias));

    if (hasAlias) {
      return country.id;
    }
  }

  return null;
}

function detectCommandType(params: {
  normalizedText: string;
  category: ActionCategory;
  hasTarget: boolean;
}): GameCommand["type"] {
  const { normalizedText, category, hasTarget } = params;

  if (
    hasTarget &&
    category === "military" &&
    includesAny(normalizedText, [
      "объяв",
      "войн",
      "вторж",
      "атак",
      "наступ",
      "оккуп",
      "удар",
    ])
  ) {
    return "declare_war";
  }

  if (
    hasTarget &&
    category === "diplomacy" &&
    includesAny(normalizedText, [
      "мир",
      "перемир",
      "урегулир",
      "прекратить войну",
      "заключить мир",
    ])
  ) {
    return "peace_talks";
  }

  if (hasTarget && category === "diplomacy") {
    return "diplomatic_talks";
  }

  if (hasTarget && category === "economy") {
    return "economic_pressure";
  }

  if (category === "military") {
    return "military_build_up";
  }

  if (category === "economy") {
    return "industrial_investment";
  }

  if (category === "internal") {
    return "internal_reform";
  }

  return "general_order";
}

function detectIntensity(normalizedText: string): GameCommand["intensity"] {
  if (
    includesAny(normalizedText, [
      "максим",
      "полномасштаб",
      "тоталь",
      "жестк",
      "полностью",
      "всеми силами",
    ])
  ) {
    return 5;
  }

  if (
    includesAny(normalizedText, [
      "сильн",
      "активн",
      "масштаб",
      "крупн",
      "значительн",
    ])
  ) {
    return 4;
  }

  if (
    includesAny(normalizedText, [
      "средн",
      "умерен",
      "постеп",
      "планов",
      "системн",
    ])
  ) {
    return 3;
  }

  if (
    includesAny(normalizedText, [
      "мягк",
      "осторож",
      "частич",
      "огранич",
      "точечн",
    ])
  ) {
    return 2;
  }

  return 3;
}

function detectMethod(
  normalizedText: string,
  type: GameCommand["type"]
): string {
  if (type === "economic_pressure") {
    if (includesAny(normalizedText, ["санкц"])) return "sanctions";
    if (includesAny(normalizedText, ["экспорт", "импорт", "торгов"]))
      return "trade_restrictions";
    if (includesAny(normalizedText, ["энергет", "ресурс", "нефт", "газ"]))
      return "resource_pressure";

    return "economic_pressure";
  }

  if (type === "diplomatic_talks") {
    if (includesAny(normalizedText, ["союз", "коалиц"]))
      return "alliance_talks";
    if (includesAny(normalizedText, ["договор", "пакт"]))
      return "treaty_talks";

    return "diplomatic_channel";
  }

  if (type === "military_build_up") {
    if (includesAny(normalizedText, ["флот"])) return "navy_build_up";
    if (includesAny(normalizedText, ["пво", "ракет"])) return "air_defense";
    if (includesAny(normalizedText, ["границ", "фронт"]))
      return "border_build_up";

    return "general_military_build_up";
  }

  if (type === "industrial_investment") {
    if (includesAny(normalizedText, ["технолог", "наук"])) return "technology";
    if (includesAny(normalizedText, ["завод", "производ"])) return "industry";
    if (includesAny(normalizedText, ["железн", "логист"])) return "logistics";

    return "general_industry";
  }

  if (type === "internal_reform") {
    if (includesAny(normalizedText, ["образован"])) return "education";
    if (includesAny(normalizedText, ["закон", "коррупц"])) return "law_reform";
    if (includesAny(normalizedText, ["пропаганд", "стабиль"]))
      return "stability_policy";

    return "general_reform";
  }

  return "general";
}

function buildCommandDescription(params: {
  playerText: string;
  targetName: string | null;
  intensity: GameCommand["intensity"];
}): string {
  const { playerText, targetName, intensity } = params;

  const targetPart = targetName ? ` Цель: ${targetName}.` : "";
  return `${playerText.trim()}${targetPart} Интенсивность: ${intensity}/5.`;
}

function estimateConfidence(params: {
  normalizedText: string;
  category: ActionCategory;
  hasTarget: boolean;
}): number {
  const { normalizedText, category, hasTarget } = params;

  let score = 0.45;

  if (category !== "general") {
    score += 0.2;
  }

  if (hasTarget) {
    score += 0.2;
  }

  if (normalizedText.length >= 40) {
    score += 0.1;
  }

  if (normalizedText.length >= 90) {
    score += 0.05;
  }

  return Math.min(0.98, Number(score.toFixed(2)));
}

function commandNeedsTarget(type: GameCommand["type"]): boolean {
  return (
    type === "declare_war" ||
    type === "peace_talks" ||
    type === "diplomatic_talks" ||
    type === "economic_pressure"
  );
}

function includesAny(text: string, fragments: string[]): boolean {
  return fragments.some((fragment) => text.includes(fragment));
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .trim();
}
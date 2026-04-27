import type { ActionCategory, CountryId } from "../types/game";

export type GameCommandType =
  | "declare_war"
  | "peace_talks"
  | "diplomatic_talks"
  | "economic_pressure"
  | "military_build_up"
  | "industrial_investment"
  | "internal_reform"
  | "general_order";

export type CommandIntensity = 1 | 2 | 3 | 4 | 5;

export type GameCommandSource = "lm-studio" | "local-rules";

export type GameCommand = {
  id: string;
  rawText: string;

  source: GameCommandSource;
  fallbackReason?: string;

  type: GameCommandType;
  category: ActionCategory;

  targetGeoId: string | null;
  targetCountryId: CountryId | null;
  targetName: string | null;

  intensity: CommandIntensity;
  method: string;
  description: string;

  confidence: number;
  needsTarget: boolean;
};

export function getGameCommandTypeLabel(type: GameCommandType): string {
  if (type === "declare_war") return "Объявление войны";
  if (type === "peace_talks") return "Мирные переговоры";
  if (type === "diplomatic_talks") return "Дипломатия";
  if (type === "economic_pressure") return "Экономическое давление";
  if (type === "military_build_up") return "Военное усиление";
  if (type === "industrial_investment") return "Промышленное развитие";
  if (type === "internal_reform") return "Внутренние реформы";

  return "Общий приказ";
}

export function getCommandIntensityLabel(intensity: CommandIntensity): string {
  if (intensity === 1) return "низкая";
  if (intensity === 2) return "умеренная";
  if (intensity === 3) return "средняя";
  if (intensity === 4) return "высокая";

  return "максимальная";
}

export function createCommandId(turn: number): string {
  return `command-${turn}-${Date.now()}`;
}
import { requestLmStudioText, truncateText } from "./simpleChat";
import { getActionLensSuggestions } from "../data/mapModes";
import type {
  ActionLensId,
  Country,
  GameState,
  MapCountrySelection,
} from "../types/game";

export async function brainstormActions(params: {
  gameState: GameState;
  playerCountry: Country;
  selectedCountry: MapCountrySelection;
  actionLensId: ActionLensId;
}): Promise<string[]> {
  const { gameState, playerCountry, selectedCountry, actionLensId } = params;

  const lmStudioResult = await requestLmStudioText({
    systemPrompt: [
      "Ты генератор стратегических приказов для grand strategy игры.",
      "Верни ровно 3 коротких приказа.",
      "Каждый приказ с новой строки.",
      "Без нумерации.",
      "Без markdown.",
      "На русском языке.",
      "/no_think",
    ].join("\n"),
    userPrompt: [
      `Country: ${playerCountry.name}`,
      `Target: ${selectedCountry.actionTargetName}`,
      `Turn: ${gameState.turn}`,
      `Lens: ${actionLensId}`,
      `Stability: ${playerCountry.stability}, Army: ${playerCountry.army}, Diplomacy: ${playerCountry.diplomacy}`,
      "Suggest 3 plausible actions for the next turn queue.",
    ].join("\n"),
    maxTokens: 260,
  });

  if (lmStudioResult.ok) {
    const parsed = parseActionLines(lmStudioResult.text);

    if (parsed.length > 0) {
      return parsed.slice(0, 3);
    }
  }

  return getActionLensSuggestions(actionLensId, selectedCountry.actionTargetName).slice(
    0,
    3
  );
}

export async function enhanceActionText(params: {
  gameState: GameState;
  playerCountry: Country;
  selectedCountry: MapCountrySelection;
  draftAction: string;
}): Promise<string> {
  const { gameState, playerCountry, selectedCountry, draftAction } = params;
  const trimmedDraft = draftAction.trim();

  if (trimmedDraft.length < 3) {
    return trimmedDraft;
  }

  const lmStudioResult = await requestLmStudioText({
    systemPrompt: [
      "Ты редактор стратегических приказов для grand strategy игры.",
      "Улучши формулировку приказа: сделай её конкретнее, реалистичнее и игровой.",
      "Сохрани исходный смысл.",
      "Верни только улучшенный приказ одной строкой.",
      "Без markdown.",
      "На русском языке.",
      "/no_think",
    ].join("\n"),
    userPrompt: [
      `Country: ${playerCountry.name}`,
      `Target: ${selectedCountry.actionTargetName}`,
      `Turn: ${gameState.turn}`,
      `Draft action: ${trimmedDraft}`,
      "Enhance this action.",
    ].join("\n"),
    maxTokens: 180,
  });

  if (lmStudioResult.ok) {
    return truncateText(lmStudioResult.text.replace(/\s+/g, " ").trim(), 420);
  }

  return `${trimmedDraft} Уточнить цель: ${selectedCountry.actionTargetName}. Сохранить контролируемую эскалацию и подготовить последствия для Jump Forward.`;
}

function parseActionLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) =>
      line
        .replace(/^\s*[-*•\d.)]+\s*/u, "")
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter((line) => line.length >= 10);
}

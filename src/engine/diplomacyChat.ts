import { requestLmStudioText, truncateText } from "./simpleChat";
import type {
  ChatMessage,
  Country,
  DiplomaticChatThread,
  GameState,
  MapCountrySelection,
} from "../types/game";

export function createGroupDiplomaticChatThread(params: {
  gameState: GameState;
  targets: MapCountrySelection[];
  title?: string;
}): GameState {
  const { gameState, targets, title } = params;

  if (targets.length < 2) {
    return createDiplomaticChatThread({
      gameState,
      target: targets[0]!,
    });
  }

  const participantNames = targets.map((target) => target.actionTargetName);
  const participantKey = targets
    .map((target) => `${target.geoId}:${target.linkedCountryId ?? "none"}`)
    .sort()
    .join("|");

  const existingThread = gameState.diplomaticChats.find((thread) => {
    if (!thread.isGroup) {
      return false;
    }

    const threadKey = thread.participantNames.slice().sort().join("|");
    const nextKey = participantNames.slice().sort().join("|");

    return threadKey === nextKey;
  });

  if (existingThread) {
    return {
      ...gameState,
      activeChatId: existingThread.id,
    };
  }

  const thread: DiplomaticChatThread = {
    id: `group-chat-${participantKey}-${Date.now()}`,
    targetGeoId: null,
    targetCountryId: null,
    targetName: title ?? participantNames.join(" · "),
    participantNames,
    isGroup: true,
    messages: [],
    lastActivityTurn: gameState.turn,
  };

  return {
    ...gameState,
    diplomaticChats: [thread, ...gameState.diplomaticChats],
    activeChatId: thread.id,
  };
}

export function createDiplomaticChatThread(params: {
  gameState: GameState;
  target: MapCountrySelection;
  participantNames?: string[];
}): GameState {
  const { gameState, target, participantNames } = params;

  const existingThread = gameState.diplomaticChats.find((thread) => {
    return (
      thread.targetGeoId === target.geoId &&
      thread.targetCountryId === target.linkedCountryId
    );
  });

  if (existingThread) {
    return {
      ...gameState,
      activeChatId: existingThread.id,
    };
  }

  const thread: DiplomaticChatThread = {
    id: `chat-${target.geoId}-${Date.now()}`,
    targetGeoId: target.geoId,
    targetCountryId: target.linkedCountryId,
    targetName: target.actionTargetName,
    participantNames: participantNames ?? [target.actionTargetName],
    isGroup: (participantNames?.length ?? 1) > 1,
    messages: [],
    lastActivityTurn: gameState.turn,
  };

  return {
    ...gameState,
    diplomaticChats: [thread, ...gameState.diplomaticChats],
    activeChatId: thread.id,
  };
}

export function setActiveChatId(
  gameState: GameState,
  chatId: string | null
): GameState {
  return {
    ...gameState,
    activeChatId: chatId,
  };
}

export async function sendDiplomaticMessage(params: {
  gameState: GameState;
  chatId: string;
  playerCountry: Country;
  messageText: string;
}): Promise<GameState> {
  const { gameState, chatId, playerCountry, messageText } = params;
  const trimmedMessage = messageText.trim();

  if (!trimmedMessage) {
    return gameState;
  }

  const thread = gameState.diplomaticChats.find((item) => item.id === chatId);

  if (!thread) {
    return gameState;
  }

  const playerMessage: ChatMessage = {
    id: `chat-msg-${Date.now()}-player`,
    role: "player",
    authorName: playerCountry.name,
    content: trimmedMessage,
    turn: gameState.turn,
    createdAt: Date.now(),
  };

  const nationReply = await generateDiplomaticReply({
    gameState,
    thread,
    playerCountry,
    playerMessage,
  });

  const nextMessages = [...thread.messages, playerMessage, nationReply];

  const nextChats = gameState.diplomaticChats.map((item) => {
    if (item.id !== chatId) {
      return item;
    }

    return {
      ...item,
      messages: nextMessages,
      lastActivityTurn: gameState.turn,
    };
  });

  return {
    ...gameState,
    diplomaticChats: nextChats,
  };
}

export function getRecentDiplomaticSummary(
  gameState: GameState,
  maxThreads = 4,
  maxMessages = 4
): string {
  const recentThreads = [...gameState.diplomaticChats]
    .filter((thread) => thread.messages.length > 0)
    .sort((left, right) => right.lastActivityTurn - left.lastActivityTurn)
    .slice(0, maxThreads);

  if (recentThreads.length === 0) {
    return "Нет активной дипломатической переписки.";
  }

  return recentThreads
    .map((thread) => {
      const messages = thread.messages.slice(-maxMessages).map((message) => {
        return `${message.authorName}: ${truncateText(message.content, 180)}`;
      });

      return `[${thread.targetName}] ${messages.join(" | ")}`;
    })
    .join("\n");
}

async function generateDiplomaticReply(params: {
  gameState: GameState;
  thread: DiplomaticChatThread;
  playerCountry: Country;
  playerMessage: ChatMessage;
}): Promise<ChatMessage> {
  const { gameState, thread, playerCountry, playerMessage } = params;

  const targetCountry = thread.isGroup
    ? resolveGroupRepresentativeCountry(gameState, thread)
    : thread.targetCountryId
      ? gameState.countries.find(
          (country) => country.id === thread.targetCountryId
        ) ?? null
      : null;

  const lmStudioResult = await requestLmStudioText({
    systemPrompt: [
      "Ты дипломатический AI для grand strategy игры.",
      thread.isGroup
        ? "Отвечай от имени коалиции/группы государств."
        : "Отвечай от имени иностранного государства.",
      "Пиши коротко, по делу, 2-4 предложения.",
      "Учитывай тон сообщения игрока.",
      "Не используй markdown.",
      "/no_think",
    ].join("\n"),
    userPrompt: [
      `Player country: ${playerCountry.name}`,
      thread.isGroup
        ? `Group participants: ${thread.participantNames.join(", ")}`
        : `Target country: ${thread.targetName}`,
      `Relation: ${targetCountry?.relationToPlayer ?? 0}`,
      `Status: ${targetCountry?.statusToPlayer ?? "neutral"}`,
      `Turn: ${gameState.turn}`,
      `Player message: ${playerMessage.content}`,
      thread.isGroup
        ? "Reply as the diplomatic group, balancing all participants."
        : "Reply as the foreign nation.",
    ].join("\n"),
    maxTokens: 220,
  });

  const content = lmStudioResult.ok
    ? lmStudioResult.text
    : createFallbackDiplomaticReply({
        playerMessage: playerMessage.content,
        targetName: thread.isGroup
          ? thread.participantNames.join(", ")
          : thread.targetName,
        relation: targetCountry?.relationToPlayer ?? 0,
        fallbackReason: lmStudioResult.reason,
      });

  return {
    id: `chat-msg-${Date.now()}-nation`,
    role: "nation",
    authorName: thread.isGroup
      ? thread.participantNames.join(", ")
      : thread.targetName,
    content,
    turn: gameState.turn,
    createdAt: Date.now(),
  };
}

function resolveGroupRepresentativeCountry(
  gameState: GameState,
  thread: DiplomaticChatThread
): Country | null {
  const candidates = gameState.countries.filter(
    (country) =>
      country.id !== gameState.playerCountryId &&
      thread.participantNames.some((name) =>
        name.toLowerCase().includes(country.shortName.toLowerCase())
      )
  );

  if (candidates.length === 0) {
    return null;
  }

  return candidates.sort(
    (left, right) => left.relationToPlayer - right.relationToPlayer
  )[0]!;
}

function createFallbackDiplomaticReply(params: {
  playerMessage: string;
  targetName: string;
  relation: number;
  fallbackReason: string;
}): string {
  const { playerMessage, targetName, relation, fallbackReason } = params;
  const normalizedMessage = playerMessage.toLowerCase();

  if (
    normalizedMessage.includes("войн") ||
    normalizedMessage.includes("угроз") ||
    normalizedMessage.includes("ультимат")
  ) {
    return `${targetName} резко осуждает тон вашего послания и предупреждает о рисках эскалации. (${fallbackReason})`;
  }

  if (relation >= 20) {
    return `${targetName} благожелательно принимает ваше послание и предлагает продолжить переговоры в рабочем формате. (${fallbackReason})`;
  }

  if (relation <= -20) {
    return `${targetName} отвечает холодно и требует конкретных гарантий, прежде чем обсуждать дальнейшие шаги. (${fallbackReason})`;
  }

  return `${targetName} подтверждает получение сообщения и просит уточнить позицию вашего правительства. (${fallbackReason})`;
}

export const advisorPromptSuggestions = [
  "Какова текущая геополитическая ситуация вокруг моей страны?",
  "Какие 3 действия стоит сделать на следующем ходу?",
  "Как снизить риск эскалации с соседями?",
  "Какие страны сейчас наиболее враждебны?",
];

export async function sendAdvisorMessage(params: {
  gameState: GameState;
  playerCountry: Country;
  messageText: string;
}): Promise<GameState> {
  const { gameState, playerCountry, messageText } = params;
  const trimmedMessage = messageText.trim();

  if (!trimmedMessage) {
    return gameState;
  }

  const playerMessage = {
    id: `advisor-msg-${Date.now()}-player`,
    role: "player" as const,
    content: trimmedMessage,
    turn: gameState.turn,
    createdAt: Date.now(),
  };

  const advisorReply = await generateAdvisorReply({
    gameState,
    playerCountry,
    playerMessage,
  });

  return {
    ...gameState,
    advisorMessages: [
      ...gameState.advisorMessages,
      playerMessage,
      advisorReply,
    ],
  };
}

async function generateAdvisorReply(params: {
  gameState: GameState;
  playerCountry: Country;
  playerMessage: { content: string };
}) {
  const { gameState, playerCountry, playerMessage } = params;

  const hostileCountries = gameState.countries
    .filter(
      (country) =>
        country.id !== playerCountry.id &&
        (country.statusToPlayer === "hostile" || country.statusToPlayer === "war")
    )
    .map((country) => country.shortName)
    .join(", ");

  const lmStudioResult = await requestLmStudioText({
    systemPrompt: [
      "Ты стратегический советник в grand strategy игре.",
      "Дай практичный, короткий совет.",
      "3-5 предложений или короткий список.",
      "Не используй markdown.",
      "/no_think",
    ].join("\n"),
    userPrompt: [
      `Country: ${playerCountry.name}`,
      `Turn: ${gameState.turn}`,
      `Date: ${gameState.date.day}.${gameState.date.month}.${gameState.date.year}`,
      `Economy ${playerCountry.economy}, Army ${playerCountry.army}, Stability ${playerCountry.stability}, Diplomacy ${playerCountry.diplomacy}`,
      `Hostile actors: ${hostileCountries || "none"}`,
      `Queued actions: ${gameState.pendingActions.length}`,
      `Question: ${playerMessage.content}`,
    ].join("\n"),
    maxTokens: 280,
  });

  return {
    id: `advisor-msg-${Date.now()}-advisor`,
    role: "advisor" as const,
    content: lmStudioResult.ok
      ? lmStudioResult.text
      : createFallbackAdvisorReply({
          playerCountry,
          gameState,
          question: playerMessage.content,
          fallbackReason: lmStudioResult.reason,
        }),
    turn: gameState.turn,
    createdAt: Date.now(),
  };
}

function createFallbackAdvisorReply(params: {
  playerCountry: Country;
  gameState: GameState;
  question: string;
  fallbackReason: string;
}): string {
  const { playerCountry, gameState, question, fallbackReason } = params;

  return [
    `Советник (${playerCountry.shortName}):`,
    `Сейчас у вас ${gameState.pendingActions.length} приказ(ов) в очереди.`,
    `Стабильность ${playerCountry.stability}%, армия ${playerCountry.army}%.`,
    `Рекомендую уточнить цель: «${truncateText(question, 120)}», затем отправить 1-2 согласованных приказа и сделать Jump Forward.`,
    `Резервный режим: ${fallbackReason}`,
  ].join(" ");
}

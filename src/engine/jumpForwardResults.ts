import type { GameEvent, GameState } from "../types/game";

export function applyEditedJumpEvents(params: {
  gameState: GameState;
  jumpTurn: number;
  originalEventIds: string[];
  editedEvents: GameEvent[];
}): GameState {
  const { gameState, jumpTurn, originalEventIds, editedEvents } = params;
  const originalIdSet = new Set(originalEventIds);
  const editedById = new Map(editedEvents.map((event) => [event.id, event]));
  const keptIds = new Set(editedEvents.map((event) => event.id));

  const nextEvents = gameState.events
    .filter((event) => !originalIdSet.has(event.id) || keptIds.has(event.id))
    .map((event) => editedById.get(event.id) ?? event);

  const nextTurnHistory = gameState.turnHistory.map((entry) => {
    if (entry.turn !== jumpTurn) {
      return entry;
    }

    return {
      ...entry,
      eventTitles: editedEvents.map((event) => event.title),
    };
  });

  return {
    ...gameState,
    events: nextEvents,
    turnHistory: nextTurnHistory,
  };
}

export function findPreJumpSnapshotId(gameState: GameState): string | null {
  const preJumpSnapshot = gameState.snapshots.find((snapshot) =>
    snapshot.label.startsWith("Перед Jump Forward")
  );

  return preJumpSnapshot?.id ?? gameState.snapshots[0]?.id ?? null;
}

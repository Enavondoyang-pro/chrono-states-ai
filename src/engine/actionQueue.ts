import type {
  ActionLensId,
  CountryId,
  GameState,
  MapGeoId,
  PendingAction,
} from "../types/game";

export function queuePlayerAction(params: {
  gameState: GameState;
  text: string;
  lensId: ActionLensId;
  targetGeoId: MapGeoId | null;
  targetCountryId: CountryId | null;
  targetName: string | null;
}): GameState {
  const { gameState, text, lensId, targetGeoId, targetCountryId, targetName } =
    params;

  const pendingAction: PendingAction = {
    id: createPendingActionId(gameState.turn),
    text: text.trim(),
    lensId,
    targetGeoId,
    targetCountryId,
    targetName,
    queuedAtTurn: gameState.turn,
    createdAt: Date.now(),
  };

  return {
    ...gameState,
    pendingActions: [...gameState.pendingActions, pendingAction],
  };
}

export function updateQueuedAction(
  gameState: GameState,
  actionId: string,
  text: string
): GameState {
  return {
    ...gameState,
    pendingActions: gameState.pendingActions.map((action) => {
      if (action.id !== actionId) {
        return action;
      }

      return {
        ...action,
        text: text.trim(),
      };
    }),
  };
}

export function removeQueuedAction(
  gameState: GameState,
  actionId: string
): GameState {
  return {
    ...gameState,
    pendingActions: gameState.pendingActions.filter(
      (action) => action.id !== actionId
    ),
  };
}

export function clearQueuedActions(gameState: GameState): GameState {
  return {
    ...gameState,
    pendingActions: [],
  };
}

function createPendingActionId(turn: number): string {
  return `pending-action-${turn}-${Date.now()}`;
}

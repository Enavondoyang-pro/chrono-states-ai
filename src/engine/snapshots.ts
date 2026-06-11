import { stripSnapshotsFromState } from "./presetBootstrap";
import type { GameSnapshot, GameState } from "../types/game";

const SNAPSHOT_LIMIT = 12;

export function createSnapshot(params: {
  gameState: GameState;
  label: string;
}): GameState {
  const { gameState, label } = params;

  const snapshot: GameSnapshot = {
    id: `snapshot-${gameState.turn}-${Date.now()}`,
    label,
    turn: gameState.turn,
    date: { ...gameState.date },
    savedAt: Date.now(),
    state: stripSnapshotsFromState(structuredClone(gameState)),
  };

  return {
    ...gameState,
    snapshots: [snapshot, ...gameState.snapshots].slice(0, SNAPSHOT_LIMIT),
  };
}

export function restoreSnapshot(
  gameState: GameState,
  snapshotId: string
): GameState | null {
  const snapshot = gameState.snapshots.find((item) => item.id === snapshotId);

  if (!snapshot) {
    return null;
  }

  const restoredState = structuredClone(snapshot.state);

  return {
    ...restoredState,
    snapshots: gameState.snapshots,
  };
}

export function removeSnapshot(gameState: GameState, snapshotId: string): GameState {
  return {
    ...gameState,
    snapshots: gameState.snapshots.filter((snapshot) => snapshot.id !== snapshotId),
  };
}

export function formatSnapshotLabel(snapshot: GameSnapshot): string {
  return `${snapshot.label} · ход ${snapshot.turn}`;
}

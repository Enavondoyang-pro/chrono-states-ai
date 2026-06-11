import "./GameplayDock.css";

export type GameplayPanelId = "actions" | "chat" | "advisor" | null;

type GameplayDockProps = {
  activePanel: GameplayPanelId;
  pendingCount: number;
  chatCount: number;
  isBusy: boolean;
  onTogglePanel: (panel: Exclude<GameplayPanelId, null>) => void;
  onOpenJumpForward: () => void;
};

export function GameplayDock({
  activePanel,
  pendingCount,
  chatCount,
  isBusy,
  onTogglePanel,
  onOpenJumpForward,
}: GameplayDockProps) {
  return (
    <div className="gameplay-dock" aria-label="Gameplay tools">
      <button
        type="button"
        className={
          activePanel === "chat"
            ? "gameplay-dock-button gameplay-dock-button-active"
            : "gameplay-dock-button"
        }
        title="Diplomatic Chat"
        disabled={isBusy}
        onClick={() => onTogglePanel("chat")}
      >
        <span>💬</span>
        <strong>Chats</strong>
        {chatCount > 0 && <em>{chatCount}</em>}
      </button>

      <button
        type="button"
        className="gameplay-dock-button gameplay-dock-jump"
        title="Jump Forward"
        disabled={isBusy}
        onClick={onOpenJumpForward}
      >
        <span>⏩</span>
        <strong>Jump Forward</strong>
      </button>

      <button
        type="button"
        className={
          activePanel === "actions"
            ? "gameplay-dock-button gameplay-dock-button-active"
            : "gameplay-dock-button"
        }
        title="Actions"
        disabled={isBusy}
        onClick={() => onTogglePanel("actions")}
      >
        <span>⚡</span>
        <strong>Actions</strong>
        {pendingCount > 0 && <em>{pendingCount}</em>}
      </button>

      <button
        type="button"
        className={
          activePanel === "advisor"
            ? "gameplay-dock-button gameplay-dock-button-active"
            : "gameplay-dock-button"
        }
        title="Advisor"
        disabled={isBusy}
        onClick={() => onTogglePanel("advisor")}
      >
        <span>🏳️</span>
        <strong>Advisor</strong>
      </button>
    </div>
  );
}

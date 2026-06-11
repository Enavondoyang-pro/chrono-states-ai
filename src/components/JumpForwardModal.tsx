import { jumpForwardOptions } from "../data/jumpForward";
import { formatGameDate } from "../data/jumpForward";
import type { GameDate, GameState, JumpForwardDuration } from "../types/game";
import "./JumpForwardModal.css";

type JumpForwardModalProps = {
  isOpen: boolean;
  gameState: GameState;
  pendingCount: number;
  isBusy: boolean;
  onClose: () => void;
  onConfirm: (duration: JumpForwardDuration) => void;
};

export function JumpForwardModal({
  isOpen,
  gameState,
  pendingCount,
  isBusy,
  onClose,
  onConfirm,
}: JumpForwardModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="jump-forward-overlay" role="presentation" onClick={onClose}>
      <section
        className="jump-forward-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Jump Forward"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="jump-forward-header">
          <div>
            <span>⏩ Jump Forward</span>
            <h2>Перемотать время</h2>
            <p>
              Сейчас: {formatGameDate(gameState.date)} · Ход {gameState.turn} ·
              Приказов: {pendingCount}
            </p>
          </div>

          <button type="button" onClick={onClose} disabled={isBusy}>
            ✕
          </button>
        </header>

        <div className="jump-forward-grid">
          {jumpForwardOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="jump-forward-option"
              disabled={isBusy || pendingCount === 0}
              onClick={() => onConfirm(option.id)}
            >
              <strong>{option.label}</strong>
              <span>{option.description}</span>
              <em>{formatFutureDate(gameState.date, option.days)}</em>
            </button>
          ))}
        </div>

        {pendingCount === 0 && (
          <p className="jump-forward-warning">
            Сначала добавьте хотя бы один приказ в Actions.
          </p>
        )}
      </section>
    </div>
  );
}

function formatFutureDate(date: GameDate, days: number): string {
  const future = new Date(date.year, date.month - 1, date.day + days);
  return `→ ${future.getDate()}.${future.getMonth() + 1}.${future.getFullYear()}`;
}

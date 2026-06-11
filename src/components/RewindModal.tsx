import { formatGameDate } from "../data/jumpForward";
import { formatSnapshotLabel } from "../engine/snapshots";
import type { GameSnapshot } from "../types/game";
import "./RewindModal.css";

type RewindModalProps = {
  isOpen: boolean;
  snapshots: GameSnapshot[];
  isBusy: boolean;
  onClose: () => void;
  onRestore: (snapshotId: string) => void;
};

export function RewindModal({
  isOpen,
  snapshots,
  isBusy,
  onClose,
  onRestore,
}: RewindModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="rewind-overlay"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="rewind-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Rewind"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="rewind-header">
          <div>
            <span>↩ Rewind</span>
            <h2>Откат состояния</h2>
            <p>Восстановите сохранённый снимок до Jump Forward.</p>
          </div>

          <button type="button" onClick={onClose} disabled={isBusy}>
            ✕
          </button>
        </header>

        {snapshots.length === 0 ? (
          <p className="rewind-empty">
            Снимков пока нет. Они создаются автоматически перед Jump Forward.
          </p>
        ) : (
          <div className="rewind-list">
            {snapshots.map((snapshot) => (
              <article className="rewind-item" key={snapshot.id}>
                <div>
                  <strong>{formatSnapshotLabel(snapshot)}</strong>
                  <span>{formatGameDate(snapshot.date)}</span>
                </div>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => onRestore(snapshot.id)}
                >
                  Восстановить
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

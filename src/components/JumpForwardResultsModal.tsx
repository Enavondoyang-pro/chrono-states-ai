import { useState } from "react";
import type { GameEvent } from "../types/game";
import "./JumpForwardResultsModal.css";

type JumpForwardResultsModalProps = {
  isOpen: boolean;
  events: GameEvent[];
  jumpTurn: number;
  isBusy: boolean;
  onClose: () => void;
  onIntervene: () => void;
  onSaveCheckpoint: () => void;
};

export function JumpForwardResultsModal({
  isOpen,
  events,
  jumpTurn,
  isBusy,
  onClose,
  onIntervene,
  onSaveCheckpoint,
}: JumpForwardResultsModalProps) {
  const [visibleIndex, setVisibleIndex] = useState(0);

  if (!isOpen) {
    return null;
  }

  const currentEvent = events[visibleIndex] ?? null;
  const isLastEvent = visibleIndex >= events.length - 1;

  function handleNext() {
    if (isLastEvent) {
      onClose();
      return;
    }

    setVisibleIndex((index) => index + 1);
  }

  return (
    <div className="jump-results-overlay" role="presentation">
      <section
        className="jump-results-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Jump Forward Results"
      >
        <header className="jump-results-header">
          <div>
            <span>⏩ Jump Forward Results</span>
            <h2>События хода {jumpTurn}</h2>
            <p>
              {events.length === 0
                ? "Новых событий нет."
                : `Событие ${visibleIndex + 1} из ${events.length}`}
            </p>
          </div>
        </header>

        {currentEvent ? (
          <article className={`jump-results-event event-${currentEvent.tone}`}>
            <strong>{currentEvent.title}</strong>
            <p>{currentEvent.text}</p>
          </article>
        ) : (
          <p className="jump-results-empty">Симуляция завершена без новых событий.</p>
        )}

        <footer className="jump-results-footer">
          <button type="button" disabled={isBusy} onClick={onSaveCheckpoint}>
            Save
          </button>
          <button type="button" disabled={isBusy} onClick={onIntervene}>
            Intervene / Rewind
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={isBusy}
            onClick={handleNext}
          >
            {isLastEvent ? "Закрыть" : "Next event"}
          </button>
        </footer>
      </section>
    </div>
  );
}

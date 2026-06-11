import { useEffect, useState } from "react";
import type { EventTone, GameEvent } from "../types/game";
import "./JumpForwardResultsModal.css";

type JumpForwardResultsModalProps = {
  isOpen: boolean;
  events: GameEvent[];
  jumpTurn: number;
  isBusy: boolean;
  onClose: (editedEvents: GameEvent[]) => void;
  onRewind: () => void;
  onSaveCheckpoint: () => void;
};

const eventTones: EventTone[] = ["neutral", "good", "warning", "danger"];

export function JumpForwardResultsModal({
  isOpen,
  events,
  jumpTurn,
  isBusy,
  onClose,
  onRewind,
  onSaveCheckpoint,
}: JumpForwardResultsModalProps) {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [isInterveneMode, setIsInterveneMode] = useState(false);
  const [editedEvents, setEditedEvents] = useState<GameEvent[]>(events);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    setEditedEvents(events);
    setVisibleIndex(0);
    setIsInterveneMode(false);
    setSaveNotice(null);
  }, [events, jumpTurn, isOpen]);

  if (!isOpen) {
    return null;
  }

  const currentEvent = editedEvents[visibleIndex] ?? null;
  const isLastEvent = visibleIndex >= editedEvents.length - 1;

  function handleNext() {
    if (isLastEvent) {
      onClose(editedEvents);
      return;
    }

    setVisibleIndex((index) => index + 1);
  }

  function updateCurrentEvent(patch: Partial<GameEvent>) {
    if (!currentEvent) {
      return;
    }

    setEditedEvents((currentEvents) =>
      currentEvents.map((event, index) =>
        index === visibleIndex ? { ...event, ...patch } : event
      )
    );
  }

  function handleRemoveCurrentEvent() {
    if (editedEvents.length <= 1) {
      alert("Нельзя удалить последнее событие Jump Forward.");
      return;
    }

    setEditedEvents((currentEvents) =>
      currentEvents.filter((_, index) => index !== visibleIndex)
    );
    setVisibleIndex((index) => Math.max(0, index - 1));
  }

  function handleSaveCheckpointClick() {
    onSaveCheckpoint();
    setSaveNotice("Контрольная точка сохранена.");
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
              {editedEvents.length === 0
                ? "Новых событий нет."
                : `Событие ${visibleIndex + 1} из ${editedEvents.length}`}
            </p>
            {isInterveneMode && (
              <em className="jump-results-intervene-badge">
                Режим вмешательства — редактируйте текст событий
              </em>
            )}
            {saveNotice && <em className="jump-results-save-notice">{saveNotice}</em>}
          </div>
        </header>

        {currentEvent ? (
          isInterveneMode ? (
            <article className="jump-results-edit">
              <label>
                Заголовок
                <input
                  value={currentEvent.title}
                  onChange={(event) =>
                    updateCurrentEvent({ title: event.target.value })
                  }
                  disabled={isBusy}
                />
              </label>

              <label>
                Текст события
                <textarea
                  value={currentEvent.text}
                  onChange={(event) =>
                    updateCurrentEvent({ text: event.target.value })
                  }
                  rows={6}
                  disabled={isBusy}
                />
              </label>

              <label>
                Тон
                <select
                  value={currentEvent.tone}
                  onChange={(event) =>
                    updateCurrentEvent({ tone: event.target.value as EventTone })
                  }
                  disabled={isBusy}
                >
                  {eventTones.map((tone) => (
                    <option key={tone} value={tone}>
                      {tone}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className="danger-button"
                disabled={isBusy}
                onClick={handleRemoveCurrentEvent}
              >
                Удалить событие
              </button>
            </article>
          ) : (
            <article className={`jump-results-event event-${currentEvent.tone}`}>
              <strong>{currentEvent.title}</strong>
              <p>{currentEvent.text}</p>
            </article>
          )
        ) : (
          <p className="jump-results-empty">Симуляция завершена без новых событий.</p>
        )}

        <footer className="jump-results-footer">
          <button type="button" disabled={isBusy} onClick={handleSaveCheckpointClick}>
            Save
          </button>
          <button type="button" disabled={isBusy} onClick={onRewind}>
            Rewind
          </button>
          <button
            type="button"
            disabled={isBusy || editedEvents.length === 0}
            className={
              isInterveneMode
                ? "jump-results-intervene-active"
                : undefined
            }
            onClick={() => setIsInterveneMode((value) => !value)}
          >
            {isInterveneMode ? "Intervene: ON" : "Intervene"}
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={isBusy}
            onClick={handleNext}
          >
            {isLastEvent ? "Принять" : "Next event"}
          </button>
        </footer>
      </section>
    </div>
  );
}

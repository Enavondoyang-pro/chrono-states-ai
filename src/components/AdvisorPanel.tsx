import { useState } from "react";
import { advisorPromptSuggestions } from "../engine/diplomacyChat";
import type { Country, GameState } from "../types/game";
import "./AdvisorPanel.css";

type AdvisorPanelProps = {
  isOpen: boolean;
  gameState: GameState;
  playerCountry: Country;
  isBusy: boolean;
  onClose: () => void;
  onAskAdvisor: (message: string) => Promise<void>;
  onClearAdvisor: () => void;
};

export function AdvisorPanel({
  isOpen,
  gameState,
  playerCountry,
  isBusy,
  onClose,
  onAskAdvisor,
  onClearAdvisor,
}: AdvisorPanelProps) {
  const [draftMessage, setDraftMessage] = useState("");

  if (!isOpen) {
    return null;
  }

  async function handleAskAdvisor(prompt?: string) {
    const message = (prompt ?? draftMessage).trim();

    if (!message || isBusy) {
      return;
    }

    setDraftMessage("");
    await onAskAdvisor(message);
  }

  return (
    <aside className="advisor-panel" aria-label="Advisor">
      <header className="advisor-panel-header">
        <div>
          <span>🏳️ Advisor</span>
          <h2>Стратегический советник</h2>
          <p>{playerCountry.name}</p>
        </div>

        <div className="advisor-panel-actions">
          <button type="button" onClick={onClearAdvisor} disabled={isBusy}>
            Очистить
          </button>
          <button type="button" onClick={onClose} disabled={isBusy}>
            ✕
          </button>
        </div>
      </header>

      <div className="advisor-suggestions">
        {advisorPromptSuggestions.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isBusy}
            onClick={() => handleAskAdvisor(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="advisor-messages">
        {gameState.advisorMessages.length === 0 ? (
          <p className="advisor-empty">
            Спросите советника о ситуации, рисках или следующем ходе.
          </p>
        ) : (
          gameState.advisorMessages.map((message) => (
            <article
              key={message.id}
              className={
                message.role === "player"
                  ? "advisor-message advisor-message-player"
                  : "advisor-message advisor-message-advisor"
              }
            >
              <strong>{message.role === "player" ? "Вы" : "Советник"}</strong>
              <p>{message.content}</p>
            </article>
          ))
        )}
      </div>

      <div className="advisor-compose">
        <textarea
          value={draftMessage}
          onChange={(event) => setDraftMessage(event.target.value)}
          placeholder="Ask your advisor..."
          disabled={isBusy}
        />

        <button
          type="button"
          className="primary-button"
          disabled={isBusy || draftMessage.trim().length === 0}
          onClick={() => handleAskAdvisor()}
        >
          {isBusy ? "AI думает..." : "Спросить советника"}
        </button>
      </div>
    </aside>
  );
}

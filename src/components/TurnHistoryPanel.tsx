import type {
  AiCommandSource,
  AiWorldDirectorSource,
  TurnHistoryEntry,
} from "../types/game";
import "./TurnHistoryPanel.css";

type TurnHistoryPanelProps = {
  turnHistory: TurnHistoryEntry[];
};

export function TurnHistoryPanel({ turnHistory }: TurnHistoryPanelProps) {
  const visibleHistory = turnHistory.slice(0, 5);

  return (
    <section className="turn-history-panel" aria-label="Turn History">
      <div className="turn-history-header">
        <div>
          <span>Память партии</span>
          <h2>Turn History</h2>
        </div>

        <strong>{turnHistory.length}/50</strong>
      </div>

      {visibleHistory.length === 0 ? (
        <p className="turn-history-empty">
          История появится после первого успешного хода.
        </p>
      ) : (
        <div className="turn-history-list">
          {visibleHistory.map((entry) => {
            const fallbackMessages = getFallbackMessages(entry);

            return (
              <article className="turn-history-card" key={entry.id}>
                <div className="turn-history-card-head">
                  <strong>
                    Ход {entry.turn} · {entry.year}
                  </strong>
                  <span>{getCommandTypeLabel(entry.commandType)}</span>
                </div>

                <dl className="turn-history-meta">
                  <div>
                    <dt>Цель</dt>
                    <dd>{entry.targetName ?? "Без цели"}</dd>
                  </div>

                  <div>
                    <dt>Command</dt>
                    <dd>{getCommandSourceLabel(entry.commandSource)}</dd>
                  </div>

                  <div>
                    <dt>Director</dt>
                    <dd>{getWorldDirectorSourceLabel(entry.worldDirectorSource)}</dd>
                  </div>
                </dl>

                {fallbackMessages.length > 0 && (
                  <div className="turn-history-fallback">
                    <strong>Fallback</strong>
                    <span>{fallbackMessages.join(" · ")}</span>
                  </div>
                )}

                <p>{entry.worldDirectorSummary}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function getFallbackMessages(entry: TurnHistoryEntry): string[] {
  const messages: string[] = [];

  if (entry.commandFallbackReason) {
    messages.push(`Command: ${entry.commandFallbackReason}`);
  }

  if (entry.worldDirectorFallbackReason) {
    messages.push(`Director: ${entry.worldDirectorFallbackReason}`);
  }

  return messages;
}

function getCommandSourceLabel(source: AiCommandSource): string {
  return source === "lm-studio" ? "LM Studio" : "local rules";
}

function getWorldDirectorSourceLabel(source: AiWorldDirectorSource): string {
  return source === "lm-studio" ? "LM Studio" : "local-rules";
}

function getCommandTypeLabel(commandType: string): string {
  if (commandType === "declare_war") return "War";
  if (commandType === "peace_talks") return "Peace";
  if (commandType === "diplomatic_talks") return "Diplomacy";
  if (commandType === "economic_pressure") return "Pressure";
  if (commandType === "military_build_up") return "Military";
  if (commandType === "industrial_investment") return "Industry";
  if (commandType === "internal_reform") return "Reform";

  return "General";
}

import type {
  AiCommandSource,
  AiDiagnostics,
  AiDiagnosticsEntry,
  AiWorldDirectorSource,
} from "../types/game";
import "./AiStatusPanel.css";

type AiStatusPanelProps = {
  aiDiagnostics: AiDiagnostics;
};

export function AiStatusPanel({ aiDiagnostics }: AiStatusPanelProps) {
  return (
    <section className="ai-status-panel" aria-label="AI Status">
      <div className="ai-status-header">
        <div>
          <span>Диагностика</span>
          <h2>AI Status</h2>
        </div>

        <strong>{getLatestTurnLabel(aiDiagnostics)}</strong>
      </div>

      <div className="ai-status-grid">
        <AiStatusBlock
          title="Команда"
          entry={aiDiagnostics.lastCommand}
          getSourceLabel={getCommandSourceLabel}
        />

        <AiStatusBlock
          title="World Director"
          entry={aiDiagnostics.lastWorldDirector}
          getSourceLabel={getWorldDirectorSourceLabel}
        />
      </div>
    </section>
  );
}

function AiStatusBlock<TSource extends string>({
  title,
  entry,
  getSourceLabel,
}: {
  title: string;
  entry: AiDiagnosticsEntry<TSource> | null;
  getSourceLabel: (source: TSource) => string;
}) {
  if (!entry) {
    return (
      <article className="ai-status-block">
        <div className="ai-status-block-head">
          <h3>{title}</h3>
          <span className="ai-status-pill ai-status-idle">Нет данных</span>
        </div>

        <p className="ai-status-empty">Ожидается первый обработанный ход.</p>
      </article>
    );
  }

  const sourceLabel = getSourceLabel(entry.source);
  const sourceClassName =
    entry.source === "lm-studio"
      ? "ai-status-source-lm"
      : "ai-status-source-local";

  return (
    <article className="ai-status-block">
      <div className="ai-status-block-head">
        <h3>{title}</h3>
        <span className={`ai-status-pill ${sourceClassName}`}>
          {sourceLabel}
        </span>
      </div>

      <dl className="ai-status-list">
        <div>
          <dt>Ход</dt>
          <dd>{entry.turn}</dd>
        </div>

        <div>
          <dt>Fallback</dt>
          <dd>{entry.fallbackReason ? "Да" : "Нет"}</dd>
        </div>
      </dl>

      {entry.fallbackReason ? (
        <p className="ai-status-fallback">{entry.fallbackReason}</p>
      ) : (
        <p className="ai-status-muted">Fallback не использовался.</p>
      )}
    </article>
  );
}

function getLatestTurnLabel(aiDiagnostics: AiDiagnostics): string {
  const turns = [
    aiDiagnostics.lastCommand?.turn,
    aiDiagnostics.lastWorldDirector?.turn,
  ].filter((turn): turn is number => typeof turn === "number");

  if (turns.length === 0) {
    return "Ход -";
  }

  return `Ход ${Math.max(...turns)}`;
}

function getCommandSourceLabel(source: AiCommandSource): string {
  return source === "lm-studio" ? "LM Studio" : "локальные правила";
}

function getWorldDirectorSourceLabel(source: AiWorldDirectorSource): string {
  return source === "lm-studio" ? "LM Studio" : "local-rules";
}

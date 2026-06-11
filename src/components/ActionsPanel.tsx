import { ActionLensBar } from "./ActionLensBar";
import {
  detectActionCategory,
  detectTargetCountryId,
  getActionCategoryLabel,
} from "../engine/simulation";
import type { ActionLensId, GameState, MapCountrySelection, PendingAction } from "../types/game";
import "./ActionsPanel.css";

type ActionsPanelProps = {
  gameState: GameState;
  selectedCountry: MapCountrySelection;
  actionLensId: ActionLensId;
  playerAction: string;
  actionPlaceholder: string;
  isBusy: boolean;
  onChangeAction: (value: string) => void;
  onSelectLens: (lensId: ActionLensId) => void;
  onInsertAction: (example: string) => void;
  onQueueAction: () => void;
  onEditQueuedAction: (actionId: string, text: string) => void;
  onRemoveQueuedAction: (actionId: string) => void;
};

export function ActionsPanel({
  gameState,
  selectedCountry,
  actionLensId,
  playerAction,
  actionPlaceholder,
  isBusy,
  onChangeAction,
  onSelectLens,
  onInsertAction,
  onQueueAction,
  onEditQueuedAction,
  onRemoveQueuedAction,
}: ActionsPanelProps) {
  const actionCategory = detectActionCategory(playerAction);
  const targetCountryId = detectTargetCountryId(playerAction, gameState.countries);
  const targetCountry =
    gameState.countries.find((country) => country.id === targetCountryId) ?? null;

  return (
    <section className="actions-panel" aria-label="Actions">
      <div className="actions-panel-header">
        <div>
          <span className="actions-panel-kicker">⚡ Actions</span>
          <h2>Приказы страны</h2>
          <p>
            Добавьте один или несколько приказов. Ход начнётся только после Jump
            Forward.
          </p>
        </div>

        <div className="actions-panel-meta">
          <strong>{gameState.pendingActions.length}</strong>
          <span>в очереди</span>
        </div>
      </div>

      <ActionLensBar
        selectedLensId={actionLensId}
        targetName={selectedCountry.actionTargetName}
        isDisabled={isBusy}
        onSelectLens={onSelectLens}
        onInsertAction={onInsertAction}
      />

      <textarea
        value={playerAction}
        onChange={(event) => onChangeAction(event.target.value)}
        placeholder={actionPlaceholder}
        disabled={isBusy}
      />

      <div className="actions-panel-toolbar">
        <div className="detected-category">
          Тип: {getActionCategoryLabel(actionCategory)}
          {targetCountry && <span>Цель: {targetCountry.shortName}</span>}
        </div>

        <button
          className="primary-button"
          type="button"
          onClick={onQueueAction}
          disabled={isBusy}
        >
          Добавить приказ
        </button>
      </div>

      <QueuedActionsList
        actions={gameState.pendingActions}
        isBusy={isBusy}
        onEdit={onEditQueuedAction}
        onRemove={onRemoveQueuedAction}
      />
    </section>
  );
}

function QueuedActionsList({
  actions,
  isBusy,
  onEdit,
  onRemove,
}: {
  actions: PendingAction[];
  isBusy: boolean;
  onEdit: (actionId: string, text: string) => void;
  onRemove: (actionId: string) => void;
}) {
  if (actions.length === 0) {
    return (
      <p className="actions-queue-empty">
        Очередь пуста. Добавьте приказ и нажмите Jump Forward вверху экрана.
      </p>
    );
  }

  return (
    <div className="actions-queue">
      <div className="actions-queue-title">Очередь приказов</div>

      {actions.map((action, index) => (
        <article className="actions-queue-item" key={action.id}>
          <div className="actions-queue-item-head">
            <strong>
              #{index + 1}
              {action.targetName ? ` · ${action.targetName}` : ""}
            </strong>

            <button
              type="button"
              disabled={isBusy}
              onClick={() => onRemove(action.id)}
            >
              Удалить
            </button>
          </div>

          <textarea
            value={action.text}
            disabled={isBusy}
            onChange={(event) => onEdit(action.id, event.target.value)}
          />
        </article>
      ))}
    </div>
  );
}

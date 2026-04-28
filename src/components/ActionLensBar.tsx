import {
  actionLenses,
  getActionLensSuggestions,
} from "../data/mapModes";
import type { ActionLensId } from "../types/game";
import "./ActionLensBar.css";

type ActionLensBarProps = {
  selectedLensId: ActionLensId;
  targetName: string;
  isDisabled: boolean;
  onSelectLens: (lensId: ActionLensId) => void;
  onInsertAction: (action: string) => void;
};

export function ActionLensBar({
  selectedLensId,
  targetName,
  isDisabled,
  onSelectLens,
  onInsertAction,
}: ActionLensBarProps) {
  const suggestions = getActionLensSuggestions(selectedLensId, targetName);

  return (
    <section className="action-lens-panel" aria-label="Линзы действий">
      <div className="action-lens-buttons">
        {actionLenses.map((lens) => (
          <button
            key={lens.id}
            type="button"
            className={
              selectedLensId === lens.id
                ? "action-lens-button action-lens-button-active"
                : "action-lens-button"
            }
            title={lens.layerHint}
            disabled={isDisabled}
            onClick={() => onSelectLens(lens.id)}
          >
            {lens.shortTitle}
          </button>
        ))}
      </div>

      <div className="action-lens-suggestions">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={isDisabled}
            onClick={() => onInsertAction(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </section>
  );
}

import { mapModes } from "../data/mapModes";
import type { MapModeId } from "../types/game";
import "./MapModeBar.css";

type MapModeBarProps = {
  selectedModeId: MapModeId;
  onSelectMode: (modeId: MapModeId) => void;
};

export function MapModeBar({
  selectedModeId,
  onSelectMode,
}: MapModeBarProps) {
  return (
    <section className="map-mode-bar" aria-label="Режимы карты">
      {mapModes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          className={
            selectedModeId === mode.id
              ? "map-mode-button map-mode-button-active"
              : "map-mode-button"
          }
          title={mode.layerHint}
          onClick={() => onSelectMode(mode.id)}
        >
          {mode.shortTitle}
        </button>
      ))}
    </section>
  );
}

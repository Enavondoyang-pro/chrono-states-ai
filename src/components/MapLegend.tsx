import { getMapModeDefinition } from "../data/mapModes";
import { getMapLegendItems } from "../engine/mapStyling";
import type { MapModeId } from "../types/game";
import "./MapLegend.css";

type MapLegendProps = {
  mapModeId: MapModeId;
};

export function MapLegend({ mapModeId }: MapLegendProps) {
  const mode = getMapModeDefinition(mapModeId);
  const legendItems = getMapLegendItems(mapModeId);

  return (
    <section className="map-legend" aria-label="Легенда карты">
      <div className="map-legend-title">
        <strong>{mode.legendTitle}</strong>
        <span>{mode.description}</span>
      </div>

      <div className="map-legend-items">
        {legendItems.map((item) => (
          <span
            className="map-legend-item"
            key={`${item.label}-${item.color}`}
            title={item.description}
          >
            <i style={{ background: item.color }} />
            {item.label}
          </span>
        ))}
      </div>

      <p className="map-legend-hint">{mode.layerHint}</p>
    </section>
  );
}

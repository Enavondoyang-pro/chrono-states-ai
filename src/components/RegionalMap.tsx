import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { getPlayableCountryLabel } from "../data/presets";
import {
  getRegionalSubdivisions,
  type RegionalSubdivisionFeature,
} from "../data/regionalSubdivisions";
import { getEffectiveMapOwner } from "../engine/mapTerritory";
import { coreCountryColors } from "../engine/regionalMapStyling";
import type { CountryId, GameState, MapModeId } from "../types/game";
import "./RegionalMap.css";

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 520;

type RegionalMapProps = {
  gameState: GameState;
  focusCountryId: CountryId;
  activeMapMode: MapModeId;
  onBack: () => void;
};

export function RegionalMap({
  gameState,
  focusCountryId,
  activeMapMode,
  onBack,
}: RegionalMapProps) {
  const regionalData = getRegionalSubdivisions(focusCountryId);

  if (!regionalData) {
    return null;
  }

  const effectiveOwnerId =
    getEffectiveMapOwner(gameState, regionalData.parentGeoId) ?? focusCountryId;
  const ownerLabel = getPlayableCountryLabel(effectiveOwnerId);

  return (
    <div className="regional-map-shell">
      <header className="regional-map-header">
        <div>
          <button type="button" className="regional-map-back" onClick={onBack}>
            ← Мировая карта
          </button>
          <h2>Региональная карта · {regionalData.label}</h2>
          <p>
            Упрощённые административные зоны. Контроль страны:{" "}
            <strong>{ownerLabel}</strong>. Режим: {activeMapMode}.
          </p>
        </div>
      </header>

      <div className="regional-map-canvas">
        <ComposableMap
          projection="geoMercator"
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          projectionConfig={{ scale: 155 }}
        >
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} className="map-ocean" />

          <ZoomableGroup
            center={regionalData.center}
            zoom={regionalData.zoom}
            minZoom={regionalData.zoom}
            maxZoom={regionalData.zoom * 2.5}
          >
            <Geographies
              geography={{
                type: "FeatureCollection",
                features: regionalData.features,
              }}
            >
              {({ geographies }) =>
                geographies.map((rawGeo) => {
                  const feature = rawGeo as unknown as RegionalSubdivisionFeature;
                  const fill = getRegionFill({
                    gameState,
                    effectiveOwnerId,
                    regionIndex: regionalData.features.findIndex(
                      (item) => item.properties.id === feature.properties.id
                    ),
                  });

                  return (
                    <Geography
                      key={feature.properties.id}
                      geography={rawGeo as never}
                      className="regional-zone"
                      fill={fill}
                      stroke="rgba(255, 226, 157, 0.72)"
                      strokeWidth={0.8 / regionalData.zoom}
                      style={{
                        default: { outline: "none" },
                        hover: {
                          fill: "#d6b15d",
                          outline: "none",
                          cursor: "default",
                        },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      <div className="regional-map-legend">
        {regionalData.features.map((feature) => (
          <span key={feature.properties.id}>{feature.properties.name}</span>
        ))}
      </div>
    </div>
  );
}

function getRegionFill(params: {
  gameState: GameState;
  effectiveOwnerId: CountryId;
  regionIndex: number;
}): string {
  if (params.gameState.playerCountryId === params.effectiveOwnerId) {
    return "#f1d46b";
  }

  const baseColor = coreCountryColors[params.effectiveOwnerId];
  const lightnessShift = (params.regionIndex % 3) * 6;

  return shiftHexLightness(baseColor, lightnessShift);
}

function shiftHexLightness(hex: string, shift: number): string {
  const normalized = hex.replace("#", "");
  const channels = [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ].map((channel) => Math.max(0, Math.min(255, channel + shift)));

  return `#${channels
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
}

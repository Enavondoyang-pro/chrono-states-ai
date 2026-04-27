import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { geoCentroid } from "d3-geo";
import { createWorldCountryProfile } from "../engine/worldProfile";
import { getWorldDiplomacyState } from "../engine/simulation";
import type {
  Country,
  CountryId,
  DiplomaticStatus,
  GameState,
  MapCountrySelection,
  WorldCountryProfile,
} from "../types/game";
import "./WorldMap.css";

export type MapLayerMode = "political" | "relations" | "military" | "economy";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const WORLD_COPY_WIDTH = 1000;
const WORLD_COPY_OFFSETS = [-1, 0, 1];

const mapGeoIdToCountryId: Record<string, CountryId> = {
  "643": "russia",
  "276": "germany",
  "250": "france",
  "826": "britain",
  "040": "austria",
  "792": "ottoman",
};

const countryColors: Record<CountryId, string> = {
  russia: "#86a961",
  germany: "#777873",
  france: "#557fb9",
  britain: "#b65d5b",
  austria: "#bf9557",
  ottoman: "#a95b49",
};

const knownCountryNames: Record<CountryId, string> = {
  russia: "РОССИЯ",
  germany: "ГЕРМАНИЯ",
  france: "ФРАНЦИЯ",
  britain: "ВЕЛИКОБРИТАНИЯ",
  austria: "АВСТРИЯ",
  ottoman: "ТУРЦИЯ",
};

type MapPosition = {
  coordinates: [number, number];
  zoom: number;
};

type MapGeo = {
  id: string | number;
  rsmKey: string;
  properties?: {
    name?: string;
  };
} & Record<string, unknown>;

type WorldMapProps = {
  gameState: GameState;
  selectedCountry: MapCountrySelection | null;
  mapLayerMode: MapLayerMode;
  onSelectCountry: (country: MapCountrySelection) => void;
};

const defaultMapPosition: MapPosition = {
  coordinates: [20, 38],
  zoom: 1.55,
};

export function WorldMap({
  gameState,
  selectedCountry,
  mapLayerMode,
  onSelectCountry,
}: WorldMapProps) {
  const [mapPosition, setMapPosition] =
    useState<MapPosition>(defaultMapPosition);

  function getCountryByGeoId(geoId: unknown): Country | null {
    const normalizedGeoId = normalizeGeoId(geoId);
    const countryId = mapGeoIdToCountryId[normalizedGeoId];

    if (!countryId) {
      return null;
    }

    return (
      gameState.countries.find((country) => country.id === countryId) ?? null
    );
  }

  function handleMoveEnd(nextPosition: MapPosition) {
    setMapPosition({
      coordinates: [
        normalizeLongitude(nextPosition.coordinates[0]),
        clamp(nextPosition.coordinates[1], -78, 82),
      ],
      zoom: nextPosition.zoom,
    });
  }

  function zoomIn() {
    setMapPosition((currentPosition) => ({
      ...currentPosition,
      zoom: Math.min(currentPosition.zoom + 0.35, 8),
    }));
  }

  function zoomOut() {
    setMapPosition((currentPosition) => ({
      ...currentPosition,
      zoom: Math.max(currentPosition.zoom - 0.35, 1),
    }));
  }

  function resetMap() {
    setMapPosition(defaultMapPosition);
  }

  function createProfileForGeo(
    geo: MapGeo,
    country: Country | null
  ): WorldCountryProfile {
    const normalizedGeoId = normalizeGeoId(geo.id);
    const coordinates = getSafeCentroid(geo);
    const fullCountryName = getCountryNameForData(geo, country);

    return createWorldCountryProfile({
      geoId: normalizedGeoId,
      name: fullCountryName,
      coordinates,
      country,
    });
  }

  function selectCountry(geo: MapGeo, country: Country | null) {
    const normalizedGeoId = normalizeGeoId(geo.id);
    const fullCountryName = getCountryNameForData(geo, country);
    const diplomacyState = getWorldDiplomacyState(
      gameState,
      normalizedGeoId,
      country?.id ?? null
    );

    const profile = createProfileForGeo(geo, country);

    onSelectCountry({
      geoId: normalizedGeoId,
      name: fullCountryName,
      actionTargetName: country?.name ?? fullCountryName,
      linkedCountryId: country?.id ?? null,
      isPlayable: country !== null,
      relationToPlayer: diplomacyState.relationToPlayer,
      statusToPlayer: diplomacyState.statusToPlayer,
      profile,
    });
  }

  return (
    <div className="world-map-shell">
      <div className="world-map-header">
        <div>
          <h2>Политическая карта мира</h2>
          <p>
            Активный слой: <strong>{getMapLayerLabel(mapLayerMode)}</strong>.
            Клик по стране открывает карточку справа.
          </p>
        </div>

        <div className="world-map-legend">
          <span className="legend-item legend-player">Игрок</span>
          <span className="legend-item legend-war">Война</span>
          <span className="legend-item legend-known">Игровые державы</span>
          <span className="legend-item legend-neutral">Остальной мир</span>
        </div>
      </div>

      <div className="world-map-canvas">
        <ComposableMap
          projection="geoMercator"
          width={1000}
          height={520}
          projectionConfig={{
            scale: 155,
          }}
        >
          <rect width="1000" height="520" className="map-ocean" />

          <ZoomableGroup
            center={mapPosition.coordinates}
            zoom={mapPosition.zoom}
            minZoom={1}
            maxZoom={8}
            onMoveEnd={(nextPosition) =>
              handleMoveEnd(nextPosition as MapPosition)
            }
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) => (
                <>
                  {WORLD_COPY_OFFSETS.map((copyOffset) => (
                    <g
                      key={`world-copy-${copyOffset}`}
                      transform={`translate(${copyOffset * WORLD_COPY_WIDTH}, 0)`}
                    >
                      {geographies.map((rawGeo) => {
                        const geo = rawGeo as unknown as MapGeo;
                        const normalizedGeoId = normalizeGeoId(geo.id);
                        const country = getCountryByGeoId(geo.id);
                        const diplomacyState = getWorldDiplomacyState(
                          gameState,
                          normalizedGeoId,
                          country?.id ?? null
                        );
                        const profile = createProfileForGeo(geo, country);

                        const isKnownCountry = country !== null;
                        const isPlayerCountry =
                          country?.id === gameState.playerCountryId;
                        const isWar = diplomacyState.statusToPlayer === "war";
                        const isSelected =
                          selectedCountry?.geoId === normalizedGeoId;

                        return (
                          <Geography
                            key={`${copyOffset}-${geo.rsmKey}`}
                            geography={geo as never}
                            className={getCountryClassName({
                              isKnownCountry,
                              isPlayerCountry,
                              isWar,
                              isSelected,
                            })}
                            fill={getCountryFill({
                              mapLayerMode,
                              country,
                              geoId: normalizedGeoId,
                              relationToPlayer:
                                diplomacyState.relationToPlayer,
                              statusToPlayer:
                                diplomacyState.statusToPlayer,
                              profile,
                              isPlayerCountry,
                            })}
                            stroke={
                              isSelected
                                ? "#ffffff"
                                : getCountryStroke({
                                    isKnownCountry,
                                    isPlayerCountry,
                                    isWar,
                                  })
                            }
                            strokeWidth={
                              isSelected
                                ? 1.8 / mapPosition.zoom
                                : getCountryStrokeWidth({
                                    isKnownCountry,
                                    isWar,
                                    zoom: mapPosition.zoom,
                                  })
                            }
                            onClick={() => selectCountry(geo, country)}
                            style={{
                              default: {
                                outline: "none",
                              },
                              hover: {
                                fill: isKnownCountry ? "#d6b15d" : "#32465b",
                                outline: "none",
                                cursor: "pointer",
                              },
                              pressed: {
                                outline: "none",
                                cursor: "grabbing",
                              },
                            }}
                          />
                        );
                      })}

                      {geographies.map((rawGeo) => {
                        const geo = rawGeo as unknown as MapGeo;
                        const country = getCountryByGeoId(geo.id);

                        if (
                          !shouldRenderCountryLabel({
                            country,
                            geo,
                            zoom: mapPosition.zoom,
                          })
                        ) {
                          return null;
                        }

                        const coordinates = getSafeCentroid(geo);
                        const fullCountryName = getCountryNameForData(
                          geo,
                          country
                        );
                        const labelText = getMapLabelText(fullCountryName);

                        return (
                          <CountryLabel
                            key={`${copyOffset}-label-${geo.rsmKey}`}
                            coordinates={coordinates}
                            text={labelText}
                            zoom={mapPosition.zoom}
                            isKnownCountry={country !== null}
                          />
                        );
                      })}
                    </g>
                  ))}
                </>
              )}
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        <div className="map-controls">
          <button type="button" onClick={zoomIn}>
            +
          </button>
          <button type="button" onClick={zoomOut}>
            −
          </button>
          <button type="button" onClick={resetMap}>
            Центр
          </button>
        </div>

        <div className="map-overlay map-date">
          <strong>{gameState.year}</strong>
          <span>{getMapLayerLabel(mapLayerMode)}</span>
        </div>

        <div className="map-overlay map-help">
          Двигай карту мышью. Края мира повторяются. Слои карты переключаются
          сверху.
        </div>
      </div>
    </div>
  );
}

function CountryLabel({
  coordinates,
  text,
  zoom,
  isKnownCountry,
}: {
  coordinates: [number, number];
  text: string;
  zoom: number;
  isKnownCountry: boolean;
}) {
  const scale = 1 / zoom;
  const visualFontSize = isKnownCountry ? 12 : 8;
  const visualStrokeWidth = isKnownCountry ? 3.4 : 2.2;
  const markerRadius = isKnownCountry ? 3.2 : 1.8;
  const labelOffset = isKnownCountry ? 11 : 7;

  return (
    <Marker coordinates={coordinates}>
      <g className="map-marker-group" transform={`scale(${scale})`}>
        <circle r={markerRadius} className="map-marker" />

        <text
          textAnchor="middle"
          y={-labelOffset}
          className={
            isKnownCountry
              ? "map-country-label map-country-label-known"
              : "map-country-label"
          }
          style={{
            fontSize: `${visualFontSize}px`,
            strokeWidth: visualStrokeWidth,
          }}
        >
          {text}
        </text>
      </g>
    </Marker>
  );
}

function shouldRenderCountryLabel(params: {
  country: Country | null;
  geo: MapGeo;
  zoom: number;
}): boolean {
  const { country, geo, zoom } = params;

  if (isHiddenLabel(geo)) {
    return false;
  }

  if (!country) {
    return zoom >= 4.2;
  }

  if (country.id === "russia") {
    return zoom >= 1.1;
  }

  if (country.id === "britain" || country.id === "france") {
    return zoom >= 2.1;
  }

  if (country.id === "germany" || country.id === "austria") {
    return zoom >= 2.6;
  }

  if (country.id === "ottoman") {
    return zoom >= 2.4;
  }

  return zoom >= 3;
}

function getCountryFill(params: {
  mapLayerMode: MapLayerMode;
  country: Country | null;
  geoId: string;
  relationToPlayer: number;
  statusToPlayer: DiplomaticStatus;
  profile: WorldCountryProfile;
  isPlayerCountry: boolean;
}): string {
  const {
    mapLayerMode,
    country,
    geoId,
    relationToPlayer,
    statusToPlayer,
    profile,
    isPlayerCountry,
  } = params;

  if (isPlayerCountry) {
    return "#f1d46b";
  }

  if (statusToPlayer === "war") {
    return "#7f1d1d";
  }

  if (mapLayerMode === "relations") {
    return getRelationFill(relationToPlayer);
  }

  if (mapLayerMode === "military") {
    return getPowerFill(profile.army, "military");
  }

  if (mapLayerMode === "economy") {
    return getPowerFill(profile.economy, "economy");
  }

  if (country) {
    return countryColors[country.id];
  }

  return getNeutralCountryFill(geoId);
}

function getRelationFill(relation: number): string {
  if (relation >= 70) {
    return "#3fa35b";
  }

  if (relation >= 25) {
    return "#5d8f55";
  }

  if (relation > -15) {
    return "#4b5c6f";
  }

  if (relation > -40) {
    return "#b88634";
  }

  return "#9f3d3d";
}

function getPowerFill(score: number, mode: "military" | "economy"): string {
  const safeScore = clamp(score, 0, 100);
  const lightness = 18 + safeScore * 0.34;

  if (mode === "military") {
    return `hsl(8, 62%, ${lightness}%)`;
  }

  return `hsl(145, 48%, ${lightness}%)`;
}

function getNeutralCountryFill(geoId: string): string {
  const numericId = Number(geoId);
  const hue = 205 + (numericId % 30);
  const lightness = 17 + (numericId % 10);

  return `hsl(${hue}, 24%, ${lightness}%)`;
}

function getCountryStroke(params: {
  isKnownCountry: boolean;
  isPlayerCountry: boolean;
  isWar: boolean;
}): string {
  if (params.isWar) {
    return "#ff4b4b";
  }

  if (params.isPlayerCountry) {
    return "#f1d46b";
  }

  if (params.isKnownCountry) {
    return "rgba(255, 226, 157, 0.75)";
  }

  return "rgba(54, 75, 96, 0.62)";
}

function getCountryStrokeWidth(params: {
  isKnownCountry: boolean;
  isWar: boolean;
  zoom: number;
}): number {
  if (params.isWar) {
    return 1.8 / params.zoom;
  }

  if (params.isKnownCountry) {
    return 0.9 / params.zoom;
  }

  return 0.35 / params.zoom;
}

function getCountryClassName(params: {
  isKnownCountry: boolean;
  isPlayerCountry: boolean;
  isWar: boolean;
  isSelected: boolean;
}): string {
  const classNames = ["world-country"];

  if (params.isKnownCountry) {
    classNames.push("world-country-known");
  }

  if (params.isPlayerCountry) {
    classNames.push("world-country-player");
  }

  if (params.isWar) {
    classNames.push("world-country-war");
  }

  if (params.isSelected) {
    classNames.push("world-country-selected");
  }

  return classNames.join(" ");
}

function getCountryNameForData(geo: MapGeo, country: Country | null): string {
  if (country) {
    return knownCountryNames[country.id];
  }

  return String(geo.properties?.name ?? `Country ${normalizeGeoId(geo.id)}`);
}

function getMapLabelText(countryName: string): string {
  const upperName = countryName.toUpperCase();

  if (upperName.length <= 18) {
    return upperName;
  }

  return `${upperName.slice(0, 16)}…`;
}

function getMapLayerLabel(mapLayerMode: MapLayerMode): string {
  if (mapLayerMode === "relations") {
    return "Отношения";
  }

  if (mapLayerMode === "military") {
    return "Военный потенциал";
  }

  if (mapLayerMode === "economy") {
    return "Экономика";
  }

  return "Политическая карта";
}

function isHiddenLabel(geo: MapGeo): boolean {
  const name = geo.properties?.name;

  return (
    name === "Antarctica" ||
    name === "Fr. S. Antarctic Lands" ||
    name === "Seven seas (open ocean)"
  );
}

function getSafeCentroid(geo: MapGeo): [number, number] {
  const coordinates = geoCentroid(geo as never) as [number, number];

  if (Number.isFinite(coordinates[0]) && Number.isFinite(coordinates[1])) {
    return coordinates;
  }

  return [0, 0];
}

function normalizeGeoId(geoId: unknown): string {
  return String(geoId).padStart(3, "0");
}

function normalizeLongitude(longitude: number): number {
  return ((((longitude + 180) % 360) + 360) % 360) - 180;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
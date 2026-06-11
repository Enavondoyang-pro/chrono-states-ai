import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { geoCentroid, geoMercator, type GeoProjection } from "d3-geo";
import {
  getCoreCountryIdByGeoId,
  getDisplayCountryName,
  getMapCountryByGeoId,
  normalizeMapGeoId,
} from "../data/mapCountryRegistry";
import { getMapModeDefinition } from "../data/mapModes";
import { getCitiesForMapView } from "../data/mapCities";
import { getCountryMapStyle } from "../engine/mapStyling";
import {
  getEffectiveMapOwner,
  isTerritoryOccupied,
} from "../engine/mapTerritory";
import { createWorldCountryProfile } from "../engine/worldProfile";
import { getWorldDiplomacyState } from "../engine/simulation";
import { MapLegend } from "./MapLegend";
import type {
  Country,
  CountryId,
  GameState,
  MapModeId,
  MapCountrySelection,
  WorldCountryProfile,
} from "../types/game";
import "./WorldMap.css";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 520;
const MAP_PROJECTION_SCALE = 155;
const FALLBACK_WORLD_COPY_WIDTH = 974;
const mapProjection = geoMercator()
  .scale(MAP_PROJECTION_SCALE)
  .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
const computedWorldWidth = getProjectedWorldWidth(mapProjection);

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
  activeMapMode: MapModeId;
  onSelectCountry: (country: MapCountrySelection) => void;
  onOpenRegionalMap?: (countryId: CountryId) => void;
};

const defaultMapPosition: MapPosition = {
  coordinates: [20, 38],
  zoom: 1.55,
};

export function WorldMap({
  gameState,
  selectedCountry,
  activeMapMode,
  onSelectCountry,
  onOpenRegionalMap,
}: WorldMapProps) {
  const [mapPosition, setMapPosition] =
    useState<MapPosition>(defaultMapPosition);
  const mapMode = getMapModeDefinition(activeMapMode);

  function getCountryByGeoId(geoId: unknown): Country | null {
    const normalizedGeoId = normalizeMapGeoId(geoId);
    const effectiveOwnerId =
      getEffectiveMapOwner(gameState, normalizedGeoId) ??
      getCoreCountryIdByGeoId(geoId);

    if (!effectiveOwnerId) {
      return null;
    }

    return (
      gameState.countries.find((country) => country.id === effectiveOwnerId) ??
      null
    );
  }

  function getDefaultCountryIdByGeoId(geoId: unknown): CountryId | null {
    return getCoreCountryIdByGeoId(geoId);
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
    const normalizedGeoId = normalizeMapGeoId(geo.id);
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
    const normalizedGeoId = normalizeMapGeoId(geo.id);
    const mapCountry = getMapCountryByGeoId(normalizedGeoId);
    const fullCountryName = getCountryNameForData(geo, country);
    const diplomacyState = getWorldDiplomacyState(
      gameState,
      normalizedGeoId,
      country?.id ?? null
    );

    const profile = createProfileForGeo(geo, country);

    onSelectCountry({
      geoId: normalizedGeoId,
      iso3: mapCountry?.iso3 ?? null,
      name: fullCountryName,
      actionTargetName: country?.name ?? fullCountryName,
      linkedCountryId: country?.id ?? null,
      isCoreCountry: mapCountry?.isCoreCountry ?? country !== null,
      isPlayable: true,
      relationToPlayer: diplomacyState.relationToPlayer,
      statusToPlayer: diplomacyState.statusToPlayer,
      profile,
    });
  }

  function handleCountryClick(geo: MapGeo, country: Country | null) {
    selectCountry(geo, country);
  }

  function handleCountryDoubleClick(geo: MapGeo, country: Country | null) {
    const coreCountryId =
      country?.id ?? getCoreCountryIdByGeoId(geo.id) ?? null;

    if (coreCountryId && onOpenRegionalMap) {
      onOpenRegionalMap(coreCountryId);
      return;
    }

    selectCountry(geo, country);
  }

  return (
    <div className="world-map-shell">
      <div className="world-map-header">
        <div>
          <h2>Политическая карта мира</h2>
          <p>
            Активный слой: <strong>{mapMode.title}</strong>.
            Клик по стране открывает карточку справа.
          </p>
        </div>

        <MapLegend mapModeId={activeMapMode} />
      </div>

      <div className="world-map-canvas">
        <ComposableMap
          projection="geoMercator"
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          projectionConfig={{
            scale: MAP_PROJECTION_SCALE,
          }}
        >
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} className="map-ocean" />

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
                  {getWorldCopyOffsets(mapPosition.zoom).map((copyOffset) => (
                    <g
                      key={`world-copy-${copyOffset}`}
                      transform={`translate(${copyOffset * computedWorldWidth}, 0)`}
                    >
                      {geographies.map((rawGeo) => {
                        const geo = rawGeo as unknown as MapGeo;
                        const normalizedGeoId = normalizeMapGeoId(geo.id);
                        const mapCountry = getMapCountryByGeoId(normalizedGeoId);
                        const defaultCountryId = getDefaultCountryIdByGeoId(geo.id);
                        const effectiveOwnerId = getEffectiveMapOwner(
                          gameState,
                          normalizedGeoId
                        );
                        const country = getCountryByGeoId(geo.id);
                        const diplomacyState = getWorldDiplomacyState(
                          gameState,
                          normalizedGeoId,
                          defaultCountryId ?? country?.id ?? null
                        );
                        const profile = createProfileForGeo(geo, country);
                        const occupied = isTerritoryOccupied(
                          gameState,
                          normalizedGeoId
                        );

                        const isCoreCountry =
                          mapCountry?.isCoreCountry ?? defaultCountryId !== null;
                        const isPlayerCountry =
                          (effectiveOwnerId ?? defaultCountryId) ===
                          gameState.playerCountryId;
                        const isSelected =
                          selectedCountry?.geoId === normalizedGeoId;
                        const mapStyle = getCountryMapStyle({
                          mapModeId: activeMapMode,
                          geoId: normalizedGeoId,
                          coreCountryId:
                            defaultCountryId ?? mapCountry?.coreCountryId ?? null,
                          relationToPlayer:
                            diplomacyState.relationToPlayer,
                          statusToPlayer:
                            diplomacyState.statusToPlayer,
                          profile,
                          isPlayerCountry,
                          isCoreCountry,
                          isSelected,
                          zoom: mapPosition.zoom,
                          isOccupied: occupied,
                          occupyingCountryId: effectiveOwnerId,
                        });

                        return (
                          <Geography
                            key={`${copyOffset}-${geo.rsmKey}`}
                            geography={geo as never}
                            className={mapStyle.className}
                            fill={mapStyle.fill}
                            stroke={mapStyle.stroke}
                            strokeWidth={mapStyle.strokeWidth}
                            onClick={() => handleCountryClick(geo, country)}
                            onDoubleClick={() =>
                              handleCountryDoubleClick(geo, country)
                            }
                            style={{
                              default: {
                                outline: "none",
                              },
                              hover: {
                                fill: mapStyle.hoverFill,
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
                        const normalizedGeoId = normalizeMapGeoId(geo.id);
                        const mapCountry = getMapCountryByGeoId(normalizedGeoId);
                        const country = getCountryByGeoId(geo.id);

                        if (
                          !shouldRenderCountryLabel({
                            country,
                            geo,
                            isCoreCountry:
                              mapCountry?.isCoreCountry ?? country !== null,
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
                            isCoreCountry={
                              mapCountry?.isCoreCountry ?? country !== null
                            }
                          />
                        );
                      })}
                      <CityLayer
                        copyOffset={copyOffset}
                        gameState={gameState}
                        zoom={mapPosition.zoom}
                      />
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
          <span>{mapMode.title}</span>
        </div>

        <div className="map-overlay map-help">
          Двигай карту мышью. Двойной клик по core-державе открывает региональную
          карту. Слои карты переключаются сверху.
        </div>
      </div>
    </div>
  );
}

function CountryLabel({
  coordinates,
  text,
  zoom,
  isCoreCountry,
}: {
  coordinates: [number, number];
  text: string;
  zoom: number;
  isCoreCountry: boolean;
}) {
  const scale = 1 / zoom;
  const visualFontSize = isCoreCountry ? 12 : 8;
  const visualStrokeWidth = isCoreCountry ? 3.4 : 2.2;
  const markerRadius = isCoreCountry ? 3.2 : 1.8;
  const labelOffset = isCoreCountry ? 11 : 7;

  return (
    <Marker coordinates={coordinates}>
      <g className="map-marker-group" transform={`scale(${scale})`}>
        <circle r={markerRadius} className="map-marker" />

        <text
          textAnchor="middle"
          y={-labelOffset}
          className={
            isCoreCountry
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

function CityLayer({
  copyOffset,
  gameState,
  zoom,
}: {
  copyOffset: number;
  gameState: GameState;
  zoom: number;
}) {
  void copyOffset;
  const cities = getCitiesForMapView(zoom);
  const scale = 1 / zoom;

  return (
    <>
      {cities.map((city) => {
        const ownerId =
          getEffectiveMapOwner(gameState, city.geoId) ?? city.ownerCountryId;

        return (
          <Marker key={`city-${copyOffset}-${city.id}`} coordinates={city.coordinates}>
            <g className="map-city-marker" transform={`scale(${scale})`}>
              <circle
                r={city.isCapital ? 4.2 : 2.8}
                className={
                  city.isCapital ? "map-city map-city-capital" : "map-city"
                }
                style={{
                  fill:
                    ownerId === gameState.playerCountryId ? "#f1d46b" : "#d8e4ff",
                }}
              />
              {zoom >= 2.4 && (
                <text
                  textAnchor="middle"
                  y={-8}
                  className="map-city-label"
                  style={{ fontSize: city.isCapital ? "10px" : "8px" }}
                >
                  {city.name}
                </text>
              )}
            </g>
          </Marker>
        );
      })}
    </>
  );
}

function shouldRenderCountryLabel(params: {
  country: Country | null;
  geo: MapGeo;
  isCoreCountry: boolean;
  zoom: number;
}): boolean {
  const { country, geo, isCoreCountry, zoom } = params;

  if (isHiddenLabel(geo)) {
    return false;
  }

  if (!isCoreCountry) {
    return zoom >= 4.2;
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

function getCountryNameForData(geo: MapGeo, country: Country | null): string {
  if (country) {
    return country.name;
  }

  return getDisplayCountryName(geo.id, geo.properties?.name);
}

function getMapLabelText(countryName: string): string {
  const upperName = countryName.toUpperCase();

  if (upperName.length <= 18) {
    return upperName;
  }

  return `${upperName.slice(0, 16)}…`;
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

function getProjectedWorldWidth(projection: GeoProjection): number {
  const west = projection([-180, 0]);
  const east = projection([180, 0]);

  if (!west || !east) {
    return FALLBACK_WORLD_COPY_WIDTH;
  }

  const width = Math.abs(east[0] - west[0]);

  if (Number.isFinite(width) && width > 0) {
    return width;
  }

  return FALLBACK_WORLD_COPY_WIDTH;
}

function getWorldCopyOffsets(zoom: number): number[] {
  const safeZoom = clamp(zoom, 1, 8);
  const visibleWorldCopies = Math.ceil(
    MAP_WIDTH / safeZoom / computedWorldWidth
  );
  const maxOffset = Math.round(clamp(visibleWorldCopies + 1, 2, 4));
  const offsets: number[] = [];

  for (let offset = -maxOffset; offset <= maxOffset; offset += 1) {
    offsets.push(offset);
  }

  return offsets;
}

function normalizeLongitude(longitude: number): number {
  return ((((longitude + 180) % 360) + 360) % 360) - 180;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

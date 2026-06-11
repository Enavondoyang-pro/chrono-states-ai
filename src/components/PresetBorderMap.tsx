import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import {
  getCoreCountryIdByGeoId,
  getDisplayCountryName,
  getMapCountryByGeoId,
  normalizeMapGeoId,
} from "../data/mapCountryRegistry";
import { getPlayableCountryLabel } from "../data/presets";
import {
  getDefaultMapOwner,
} from "../engine/mapTerritory";
import { coreCountryColors } from "../engine/regionalMapStyling";
import type { CountryId, MapGeoId } from "../types/game";
import "./PresetBorderMap.css";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

const MAP_WIDTH = 720;
const MAP_HEIGHT = 320;

const coreGeoIds: MapGeoId[] = ["643", "276", "250", "826", "040", "792"];

type PresetBorderMapProps = {
  ownership: Partial<Record<MapGeoId, CountryId>>;
  playableCountries: CountryId[];
  onChange: (ownership: Partial<Record<MapGeoId, CountryId>>) => void;
};

export function PresetBorderMap({
  ownership,
  playableCountries,
  onChange,
}: PresetBorderMapProps) {
  function cycleOwner(geoId: MapGeoId) {
    const defaultOwner = getDefaultMapOwner(geoId);
    const currentOwner = ownership[geoId] ?? defaultOwner;
    const options = [
      defaultOwner,
      ...playableCountries.filter((countryId) => countryId !== defaultOwner),
    ].filter((value, index, array): value is CountryId => {
      return value !== null && array.indexOf(value) === index;
    });

    const currentIndex = options.findIndex((option) => option === currentOwner);
    const nextOwner = options[(currentIndex + 1) % options.length] ?? defaultOwner;
    const nextOwnership = { ...ownership };

    if (nextOwner === defaultOwner) {
      delete nextOwnership[geoId];
    } else {
      nextOwnership[geoId] = nextOwner;
    }

    onChange(nextOwnership);
  }

  return (
    <section className="preset-border-map">
      <header>
        <strong>Стартовые границы</strong>
        <span>Клик по core-державе меняет контроль</span>
      </header>

      <div className="preset-border-map-canvas">
        <ComposableMap
          projection="geoMercator"
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          projectionConfig={{ scale: 120 }}
        >
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} className="map-ocean" />

          <ZoomableGroup center={[20, 48]} zoom={1.2}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((rawGeo) => {
                  const geoId = normalizeMapGeoId(
                    (rawGeo as { id?: string | number }).id
                  );

                  if (!coreGeoIds.includes(geoId)) {
                    return null;
                  }

                  const defaultOwner = getDefaultMapOwner(geoId);
                  const effectiveOwner = ownership[geoId] ?? defaultOwner;
                  const fill =
                    effectiveOwner && coreCountryColors[effectiveOwner]
                      ? coreCountryColors[effectiveOwner]
                      : "#425469";

                  return (
                    <Geography
                      key={`border-${geoId}`}
                      geography={rawGeo as never}
                      fill={fill}
                      stroke="#f1d46b"
                      strokeWidth={0.6}
                      onClick={() => cycleOwner(geoId)}
                      style={{
                        default: { outline: "none", cursor: "pointer" },
                        hover: { fill: "#d6b15d", outline: "none" },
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

      <ul className="preset-border-map-legend">
        {coreGeoIds.map((geoId) => {
          const defaultOwner = getDefaultMapOwner(geoId);
          const effectiveOwner = ownership[geoId] ?? defaultOwner;
          const name = getDisplayCountryName(
            geoId,
            getMapCountryByGeoId(geoId)?.displayName
          );

          return (
            <li key={geoId}>
              <span>{name}</span>
              <strong>
                {effectiveOwner
                  ? getPlayableCountryLabel(effectiveOwner)
                  : "—"}
              </strong>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function createBorderOwnershipPreview(
  ownership: Partial<Record<MapGeoId, CountryId>>
): Partial<Record<MapGeoId, CountryId>> {
  const preview: Partial<Record<MapGeoId, CountryId>> = {};

  for (const geoId of coreGeoIds) {
    const owner = ownership[geoId];

    if (owner && owner !== getCoreCountryIdByGeoId(geoId)) {
      preview[geoId] = owner;
    }
  }

  return preview;
}

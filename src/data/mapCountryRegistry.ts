import {
  generatedWorldIndicatorsByIso3,
  worldBankIso3ByNumericId,
} from "./generatedWorldIndicators";
import type {
  CountryId,
  MapGeoId,
  WorldCountryMapProfile,
} from "../types/game";

const coreCountryIdByGeoId: Record<MapGeoId, CountryId> = {
  "040": "austria",
  "250": "france",
  "276": "germany",
  "643": "russia",
  "792": "ottoman",
  "826": "britain",
};

const mapCountriesByGeoId = createMapCountryRegistry();
const mapCountriesByName = createMapCountriesByName(mapCountriesByGeoId);
const mapCountriesByCoreCountryId =
  createMapCountriesByCoreCountryId(mapCountriesByGeoId);

export const mapCountryRegistry: WorldCountryMapProfile[] = Object.values(
  mapCountriesByGeoId
).sort((left, right) => {
  if (left.isCoreCountry && !right.isCoreCountry) return -1;
  if (!left.isCoreCountry && right.isCoreCountry) return 1;

  return left.displayName.localeCompare(right.displayName);
});

export function getMapCountryByGeoId(
  geoId: unknown
): WorldCountryMapProfile | null {
  return mapCountriesByGeoId[normalizeMapGeoId(geoId)] ?? null;
}

export function getMapCountryByName(
  name: string
): WorldCountryMapProfile | null {
  return mapCountriesByName[normalizeCountryName(name)] ?? null;
}

export function getCoreCountryIdByGeoId(geoId: unknown): CountryId | null {
  return getMapCountryByGeoId(geoId)?.coreCountryId ?? null;
}

export function getMapCountryByCoreCountryId(
  countryId: CountryId
): WorldCountryMapProfile | null {
  return mapCountriesByCoreCountryId[countryId] ?? null;
}

export function getDisplayCountryName(
  geoId: unknown,
  fallbackName?: string | null
): string {
  const normalizedGeoId = normalizeMapGeoId(geoId);

  return (
    mapCountriesByGeoId[normalizedGeoId]?.displayName ??
    fallbackName ??
    `Country ${normalizedGeoId}`
  );
}

export function normalizeMapGeoId(geoId: unknown): MapGeoId {
  return String(geoId).padStart(3, "0");
}

export function normalizeCountryName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-zа-яё0-9]+/gi, " ")
    .trim();
}

function createMapCountryRegistry(): Record<MapGeoId, WorldCountryMapProfile> {
  const result: Record<MapGeoId, WorldCountryMapProfile> = {};

  for (const [rawGeoId, iso3] of Object.entries(worldBankIso3ByNumericId)) {
    const geoId = normalizeMapGeoId(rawGeoId);
    const indicators = generatedWorldIndicatorsByIso3[iso3];
    const displayName = indicators?.name ?? `Country ${geoId}`;
    const coreCountryId = coreCountryIdByGeoId[geoId] ?? null;

    result[geoId] = {
      geoId,
      iso3,
      displayName,
      normalizedName: normalizeCountryName(displayName),
      coreCountryId,
      isCoreCountry: coreCountryId !== null,
      region: "unknown",
    };
  }

  return result;
}

function createMapCountriesByName(
  countriesByGeoId: Record<MapGeoId, WorldCountryMapProfile>
): Record<string, WorldCountryMapProfile> {
  const result: Record<string, WorldCountryMapProfile> = {};

  for (const country of Object.values(countriesByGeoId)) {
    result[country.normalizedName] = country;

    if (country.iso3) {
      result[normalizeCountryName(country.iso3)] = country;
    }
  }

  return result;
}

function createMapCountriesByCoreCountryId(
  countriesByGeoId: Record<MapGeoId, WorldCountryMapProfile>
): Partial<Record<CountryId, WorldCountryMapProfile>> {
  const result: Partial<Record<CountryId, WorldCountryMapProfile>> = {};

  for (const country of Object.values(countriesByGeoId)) {
    if (country.coreCountryId) {
      result[country.coreCountryId] = country;
    }
  }

  return result;
}

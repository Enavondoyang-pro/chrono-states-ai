import {
  generatedWorldIndicatorsByIso3,
  generatedWorldIndicatorsByName,
  type RealWorldCountryIndicators,
  worldBankIso3ByNumericId,
} from "../data/generatedWorldIndicators";
import type {
  Country,
  MapGeoId,
  WorldCountryProfile,
  WorldCountryRole,
  WorldRegion,
} from "../types/game";

type CreateWorldCountryProfileParams = {
  geoId: MapGeoId;
  name: string;
  coordinates: [number, number];
  country: Country | null;
};

const countryNameAliases: Record<string, string> = {
  "united states of america": "united states",
  "united states": "united states",
  usa: "united states",
  "u s a": "united states",
  сша: "united states",

  russia: "russian federation",
  "russian federation": "russian federation",
  россия: "russian federation",

  germany: "germany",
  германия: "germany",

  france: "france",
  франция: "france",

  britain: "united kingdom",
  "great britain": "united kingdom",
  "united kingdom": "united kingdom",
  великобритания: "united kingdom",
  британия: "united kingdom",

  turkey: "turkiye",
  turkiye: "turkiye",
  турция: "turkiye",

  austria: "austria",
  австрия: "austria",

  china: "china",
  китай: "china",

  india: "india",
  индия: "india",

  brazil: "brazil",
  бразилия: "brazil",

  "south korea": "korea rep",
  "republic of korea": "korea rep",
  "korea south": "korea rep",

  "north korea": "korea dem peoples rep",
  "democratic peoples republic of korea": "korea dem peoples rep",
  "korea north": "korea dem peoples rep",

  iran: "iran islamic rep",
  "iran islamic republic of": "iran islamic rep",

  syria: "syrian arab republic",
  "syrian arab republic": "syrian arab republic",

  egypt: "egypt arab rep",
  "egypt arab republic": "egypt arab rep",

  yemen: "yemen rep",
  "republic of yemen": "yemen rep",

  vietnam: "viet nam",
  "viet nam": "viet nam",

  laos: "lao pdr",
  "lao pdr": "lao pdr",

  venezuela: "venezuela rb",
  "venezuela rb": "venezuela rb",

  "democratic republic of the congo": "congo dem rep",
  "dem rep congo": "congo dem rep",
  "democratic republic congo": "congo dem rep",
  "congo kinshasa": "congo dem rep",

  "republic of the congo": "congo rep",
  "congo brazzaville": "congo rep",

  "ivory coast": "cote d ivoire",
  "cote d ivoire": "cote d ivoire",

  "czech republic": "czechia",
  czechia: "czechia",

  slovakia: "slovak republic",
  "slovak republic": "slovak republic",

  bahamas: "bahamas the",
  "the bahamas": "bahamas the",

  gambia: "gambia the",
  "the gambia": "gambia the",

  brunei: "brunei darussalam",
  "brunei darussalam": "brunei darussalam",

  "cape verde": "cabo verde",
  "cabo verde": "cabo verde",

  "east timor": "timor leste",
  "timor leste": "timor leste",

  palestine: "west bank and gaza",
  "west bank": "west bank and gaza",
  gaza: "west bank and gaza",

  macedonia: "north macedonia",
  "north macedonia": "north macedonia",

  swaziland: "eswatini",
  eswatini: "eswatini",

  "bosnia and herz": "bosnia and herzegovina",
  "bosnia and herzegovina": "bosnia and herzegovina",

  "central african rep": "central african republic",
  "central african republic": "central african republic",

  "dominican rep": "dominican republic",
  "dominican republic": "dominican republic",

  "eq guinea": "equatorial guinea",
  "equatorial guinea": "equatorial guinea",

  "s sudan": "south sudan",
  "south sudan": "south sudan",

  kyrgyzstan: "kyrgyz republic",
  "kyrgyz republic": "kyrgyz republic",

  "solomon is": "solomon islands",
  "solomon islands": "solomon islands",

  "st lucia": "st lucia",
  "saint lucia": "st lucia",

  "st vincent and the grenadines": "st vincent and the grenadines",
  "saint vincent and the grenadines": "st vincent and the grenadines",

  "st kitts and nevis": "st kitts and nevis",
  "saint kitts and nevis": "st kitts and nevis",
};

export function createWorldCountryProfile(
  params: CreateWorldCountryProfileParams
): WorldCountryProfile {
  const { geoId, name, coordinates, country } = params;
  const region = getRegionByCoordinates(coordinates);
  const realIndicators = findRealIndicators({
    geoId,
    countryName: name,
  });

  if (realIndicators) {
    return createRealProfile({
      geoId,
      name,
      coordinates,
      region,
      indicators: realIndicators,
      fallbackCountry: country,
    });
  }

  if (country) {
    return createFallbackFromPlayableCountry({
      geoId,
      name,
      coordinates,
      region,
      country,
    });
  }

  return createGeneratedFallbackProfile({
    geoId,
    name,
    coordinates,
    region,
  });
}

export function getWorldRegionLabel(region: WorldRegion): string {
  if (region === "europe") return "Европа";
  if (region === "asia") return "Азия";
  if (region === "africa") return "Африка";
  if (region === "north-america") return "Северная Америка";
  if (region === "south-america") return "Южная Америка";
  if (region === "oceania") return "Океания";
  if (region === "polar") return "Полярный регион";

  return "Неизвестный регион";
}

export function getWorldCountryRoleLabel(role: WorldCountryRole): string {
  if (role === "great-power") return "Великая держава";
  if (role === "regional-power") return "Региональная держава";
  if (role === "minor-state") return "Среднее государство";

  return "Малое государство";
}

export function formatPopulation(value: number | null): string {
  if (value === null) return "Нет данных";

  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)} млрд`;
  }

  return `${(value / 1_000_000).toFixed(1)} млн`;
}

export function formatUsd(value: number | null): string {
  if (value === null) return "Нет данных";

  if (value >= 1_000_000_000_000) {
    return `$${(value / 1_000_000_000_000).toFixed(2)} трлн`;
  }

  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)} млрд`;
  }

  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)} млн`;
  }

  return `$${Math.round(value).toLocaleString("ru-RU")}`;
}

export function formatPercent(value: number | null): string {
  if (value === null) return "Нет данных";
  return `${value.toFixed(1)}%`;
}

export function formatPersonnel(value: number | null): string {
  if (value === null) return "Нет данных";

  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)} млн`;
  }

  return Math.round(value).toLocaleString("ru-RU");
}

export function formatIndicatorYear(year: number | null): string {
  return year === null ? "год неизвестен" : String(year);
}

function createRealProfile(params: {
  geoId: string;
  name: string;
  coordinates: [number, number];
  region: WorldRegion;
  indicators: RealWorldCountryIndicators;
  fallbackCountry: Country | null;
}): WorldCountryProfile {
  const { geoId, name, coordinates, region, indicators, fallbackCountry } =
    params;

  const realPopulationTotal = indicators.population?.value ?? null;
  const realGdpCurrentUsd = indicators.gdpCurrentUsd?.value ?? null;
  const realIndustryShareOfGdp = indicators.industryShareOfGdp?.value ?? null;
  const realMilitaryExpenditureUsd =
    indicators.militaryExpenditureUsd?.value ?? null;
  const realArmedForcesPersonnel =
    indicators.armedForcesPersonnel?.value ?? null;

  const population =
    realPopulationTotal === null
      ? fallbackCountry?.population ??
        getGeneratedPopulation(createStableSeed(name), region)
      : Math.max(1, Math.round(realPopulationTotal / 1_000_000));

  const economy = scoreGdp(realGdpCurrentUsd, fallbackCountry?.economy);
  const industry = scoreIndustry(
    realIndustryShareOfGdp,
    fallbackCountry?.industry
  );
  const army = scoreArmy(
    realMilitaryExpenditureUsd,
    realArmedForcesPersonnel,
    fallbackCountry?.army
  );

  const stability =
    fallbackCountry?.stability ??
    getGeneratedStat(createStableSeed(name), 71, 38, 84);

  const diplomacy =
    fallbackCountry?.diplomacy ??
    getGeneratedStat(createStableSeed(name), 83, 30, 82);

  return {
    geoId,
    name,
    coordinates,
    region,
    role: getGeneratedRole({
      population,
      economy,
      army,
      industry,
    }),

    population,
    economy,
    army,
    industry,
    stability,
    diplomacy,

    dataSource: "world-bank",
    isGeneratedProfile: false,

    realPopulationTotal,
    realPopulationYear: indicators.population?.year ?? null,

    realGdpCurrentUsd,
    realGdpYear: indicators.gdpCurrentUsd?.year ?? null,

    realIndustryShareOfGdp,
    realIndustryYear: indicators.industryShareOfGdp?.year ?? null,

    realMilitaryExpenditureUsd,
    realMilitaryExpenditureYear:
      indicators.militaryExpenditureUsd?.year ?? null,

    realArmedForcesPersonnel,
    realArmedForcesPersonnelYear:
      indicators.armedForcesPersonnel?.year ?? null,
  };
}

function createFallbackFromPlayableCountry(params: {
  geoId: string;
  name: string;
  coordinates: [number, number];
  region: WorldRegion;
  country: Country;
}): WorldCountryProfile {
  const { geoId, name, coordinates, region, country } = params;

  return {
    geoId,
    name,
    coordinates,
    region,
    role: "regional-power",

    population: country.population,
    economy: country.economy,
    army: country.army,
    industry: country.industry,
    stability: country.stability,
    diplomacy: country.diplomacy,

    dataSource: "generated-fallback",
    isGeneratedProfile: false,

    realPopulationTotal: country.population * 1_000_000,
    realPopulationYear: null,

    realGdpCurrentUsd: null,
    realGdpYear: null,

    realIndustryShareOfGdp: null,
    realIndustryYear: null,

    realMilitaryExpenditureUsd: null,
    realMilitaryExpenditureYear: null,

    realArmedForcesPersonnel: null,
    realArmedForcesPersonnelYear: null,
  };
}

function createGeneratedFallbackProfile(params: {
  geoId: string;
  name: string;
  coordinates: [number, number];
  region: WorldRegion;
}): WorldCountryProfile {
  const { geoId, name, coordinates, region } = params;
  const seed = createStableSeed(`${geoId}-${name}`);

  const population = getGeneratedPopulation(seed, region);
  const economy = getGeneratedStat(seed, 31, 18, 78);
  const army = getGeneratedStat(seed, 47, 12, 72);
  const industry = getGeneratedStat(seed, 59, 10, 76);
  const stability = getGeneratedStat(seed, 71, 32, 88);
  const diplomacy = getGeneratedStat(seed, 83, 20, 80);

  return {
    geoId,
    name,
    coordinates,
    region,
    role: getGeneratedRole({
      population,
      economy,
      army,
      industry,
    }),

    population,
    economy,
    army,
    industry,
    stability,
    diplomacy,

    dataSource: "generated-fallback",
    isGeneratedProfile: true,

    realPopulationTotal: null,
    realPopulationYear: null,

    realGdpCurrentUsd: null,
    realGdpYear: null,

    realIndustryShareOfGdp: null,
    realIndustryYear: null,

    realMilitaryExpenditureUsd: null,
    realMilitaryExpenditureYear: null,

    realArmedForcesPersonnel: null,
    realArmedForcesPersonnelYear: null,
  };
}

function findRealIndicators(params: {
  geoId: string;
  countryName: string;
}): RealWorldCountryIndicators | null {
  const normalizedGeoId = normalizeGeoNumericId(params.geoId);
  const iso3 = worldBankIso3ByNumericId[normalizedGeoId];

  if (iso3 && generatedWorldIndicatorsByIso3[iso3]) {
    return generatedWorldIndicatorsByIso3[iso3];
  }

  const normalizedName = normalizeCountryName(params.countryName);
  const aliasName = countryNameAliases[normalizedName];

  return (
    generatedWorldIndicatorsByName[normalizedName] ??
    (aliasName ? generatedWorldIndicatorsByName[aliasName] : undefined) ??
    null
  );
}

function scoreGdp(value: number | null, fallback?: number): number {
  if (value === null || value <= 0) {
    return fallback ?? 35;
  }

  const score = Math.log10(value / 1_000_000_000 + 1) * 18;
  const trillionBonus = value >= 1_000_000_000_000 ? 18 : 0;

  return clamp(Math.round(score + trillionBonus), 18, 100);
}

function scoreIndustry(value: number | null, fallback?: number): number {
  if (value === null) {
    return fallback ?? 35;
  }

  return clamp(Math.round(value * 2.2), 10, 100);
}

function scoreArmy(
  militaryExpenditureUsd: number | null,
  armedForcesPersonnel: number | null,
  fallback?: number
): number {
  if (militaryExpenditureUsd === null && armedForcesPersonnel === null) {
    return fallback ?? 25;
  }

  const spendingScore =
    militaryExpenditureUsd === null || militaryExpenditureUsd <= 0
      ? fallback ?? 20
      : Math.log10(militaryExpenditureUsd / 1_000_000_000 + 1) * 22;

  const personnelScore =
    armedForcesPersonnel === null || armedForcesPersonnel <= 0
      ? fallback ?? 15
      : Math.log10(armedForcesPersonnel / 10_000 + 1) * 18;

  return clamp(
    Math.round(spendingScore * 0.65 + personnelScore * 0.35),
    8,
    100
  );
}

function getRegionByCoordinates(coordinates: [number, number]): WorldRegion {
  const [longitude, latitude] = coordinates;

  if (
    longitude < -180 ||
    longitude > 180 ||
    latitude < -90 ||
    latitude > 90
  ) {
    return "unknown";
  }

  if (latitude < -55 || latitude > 72) return "polar";

  if (longitude >= -25 && longitude <= 45 && latitude >= 35 && latitude <= 72) {
    return "europe";
  }

  if (longitude >= 25 && longitude <= 180 && latitude >= -10 && latitude <= 72) {
    return "asia";
  }

  if (longitude >= -20 && longitude <= 55 && latitude >= -35 && latitude < 35) {
    return "africa";
  }

  if (longitude >= -170 && longitude <= -50 && latitude >= 15) {
    return "north-america";
  }

  if (longitude >= -90 && longitude <= -30 && latitude < 15) {
    return "south-america";
  }

  if (longitude >= 110 && longitude <= 180 && latitude < 0) {
    return "oceania";
  }

  return "unknown";
}

function getGeneratedPopulation(seed: number, region: WorldRegion): number {
  const base = getGeneratedStat(seed, 17, 2, 85);

  if (region === "asia") return clamp(Math.round(base * 1.9), 3, 160);
  if (region === "europe") return clamp(Math.round(base * 0.85), 2, 95);
  if (region === "africa") return clamp(Math.round(base * 1.15), 2, 120);
  if (region === "north-america") return clamp(Math.round(base * 0.95), 2, 110);
  if (region === "south-america") return clamp(Math.round(base * 0.8), 2, 90);
  if (region === "oceania") return clamp(Math.round(base * 0.35), 1, 35);

  return clamp(base, 1, 80);
}

function getGeneratedRole(params: {
  population: number;
  economy: number;
  army: number;
  industry: number;
}): WorldCountryRole {
  const score =
    params.population * 0.25 +
    params.economy * 0.32 +
    params.army * 0.23 +
    params.industry * 0.2;

  if (score >= 82) return "great-power";
  if (score >= 64) return "regional-power";
  if (score >= 38) return "minor-state";

  return "small-state";
}

function getGeneratedStat(
  seed: number,
  salt: number,
  min: number,
  max: number
): number {
  const value = pseudoRandom(seed + salt);
  return Math.round(min + value * (max - min));
}

function createStableSeed(value: string): number {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash);
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function normalizeCountryName(value: string): string {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-zа-яё0-9]+/g, " ")
    .trim();
}

function normalizeGeoNumericId(geoId: string): string {
  return String(geoId).padStart(3, "0");
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

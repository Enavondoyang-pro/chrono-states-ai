import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const WORLD_BANK_API = "https://api.worldbank.org/v2/country/all/indicator";
const REST_COUNTRIES_API =
  "https://restcountries.com/v3.1/all?fields=cca3,ccn3,name,altSpellings";

const indicators = {
  population: "SP.POP.TOTL",
  gdpCurrentUsd: "NY.GDP.MKTP.CD",
  industryShareOfGdp: "NV.IND.TOTL.ZS",
  militaryExpenditureUsd: "MS.MIL.XPND.CD",
  armedForcesPersonnel: "MS.MIL.TOTL.P1",
};

const outputFilePath = path.resolve(
  process.cwd(),
  "src",
  "data",
  "generatedWorldIndicators.ts"
);

async function main() {
  console.log("Downloading country code map...");
  const restCountries = await fetchRestCountries();

  const iso3ByNumericId = buildIso3ByNumericId(restCountries);
  const restCountryNameAliases = buildRestCountryNameAliases(restCountries);

  console.log("Downloading World Bank indicators...");

  const indicatorData = {};

  for (const [fieldName, indicatorCode] of Object.entries(indicators)) {
    console.log(`Loading ${fieldName}: ${indicatorCode}`);
    indicatorData[fieldName] = await fetchWorldBankIndicator(indicatorCode);
  }

  const countriesByIso3 = mergeIndicatorsByIso3(indicatorData);
  const countriesByName = buildCountriesByName({
    countriesByIso3,
    restCountryNameAliases,
  });

  const fileContent = buildTypescriptFile({
    countriesByIso3,
    countriesByName,
    iso3ByNumericId,
  });

  await mkdir(path.dirname(outputFilePath), { recursive: true });
  await writeFile(outputFilePath, fileContent, "utf8");

  console.log("");
  console.log(`Generated: ${outputFilePath}`);
  console.log(`Countries/entities by ISO3: ${Object.keys(countriesByIso3).length}`);
  console.log(`Name aliases: ${Object.keys(countriesByName).length}`);
  console.log(`Numeric map entries: ${Object.keys(iso3ByNumericId).length}`);
  console.log("Done.");
}

async function fetchRestCountries() {
  const response = await fetch(REST_COUNTRIES_API);

  if (!response.ok) {
    throw new Error(`REST Countries request failed: ${response.status}`);
  }

  const payload = await response.json();

  if (!Array.isArray(payload)) {
    throw new Error("Unexpected REST Countries response.");
  }

  return payload;
}

async function fetchWorldBankIndicator(indicatorCode) {
  const firstPageUrl = `${WORLD_BANK_API}/${indicatorCode}?format=json&per_page=20000&page=1`;
  const firstPageResponse = await fetch(firstPageUrl);

  if (!firstPageResponse.ok) {
    throw new Error(
      `World Bank API request failed for ${indicatorCode}: ${firstPageResponse.status}`
    );
  }

  const firstPagePayload = await firstPageResponse.json();

  if (!Array.isArray(firstPagePayload) || !Array.isArray(firstPagePayload[1])) {
    throw new Error(`Unexpected World Bank API response for ${indicatorCode}`);
  }

  const meta = firstPagePayload[0] ?? {};
  const totalPages = Number(meta.pages ?? 1);

  let allRows = firstPagePayload[1];

  for (let page = 2; page <= totalPages; page += 1) {
    const pageUrl = `${WORLD_BANK_API}/${indicatorCode}?format=json&per_page=20000&page=${page}`;
    const pageResponse = await fetch(pageUrl);

    if (!pageResponse.ok) {
      throw new Error(
        `World Bank API request failed for ${indicatorCode}, page ${page}: ${pageResponse.status}`
      );
    }

    const pagePayload = await pageResponse.json();

    if (!Array.isArray(pagePayload) || !Array.isArray(pagePayload[1])) {
      throw new Error(
        `Unexpected World Bank API response for ${indicatorCode}, page ${page}`
      );
    }

    allRows = allRows.concat(pagePayload[1]);
  }

  return allRows
    .filter((row) => row?.value !== null && row?.countryiso3code)
    .map((row) => ({
      countryName: row.country?.value ?? "Unknown",
      iso3: String(row.countryiso3code).toUpperCase(),
      year: Number(row.date),
      value: Number(row.value),
    }));
}

function mergeIndicatorsByIso3(indicatorData) {
  const result = {};

  for (const [fieldName, rows] of Object.entries(indicatorData)) {
    for (const row of rows) {
      const iso3 = row.iso3;

      if (!result[iso3]) {
        result[iso3] = {
          name: row.countryName,
          normalizedName: normalizeCountryName(row.countryName),
          iso3,
        };
      }

      const currentValue = result[iso3][fieldName];

      if (!currentValue || row.year > currentValue.year) {
        result[iso3][fieldName] = {
          year: row.year,
          value: row.value,
        };
      }
    }
  }

  return sortObjectByCountryName(result);
}

function buildCountriesByName(params) {
  const { countriesByIso3, restCountryNameAliases } = params;
  const result = {};

  for (const country of Object.values(countriesByIso3)) {
    result[normalizeCountryName(country.name)] = country;
  }

  for (const [nameAlias, iso3] of Object.entries(restCountryNameAliases)) {
    const country = countriesByIso3[iso3];

    if (country) {
      result[nameAlias] = country;
    }
  }

  return Object.fromEntries(
    Object.entries(result).sort(([left], [right]) => left.localeCompare(right))
  );
}

function buildIso3ByNumericId(restCountries) {
  const result = {};

  for (const country of restCountries) {
    const iso3 = country?.cca3;
    const numericCode = country?.ccn3;

    if (!iso3 || !numericCode) {
      continue;
    }

    const normalizedNumericCode = String(numericCode).padStart(3, "0");
    result[normalizedNumericCode] = String(iso3).toUpperCase();
  }

  return Object.fromEntries(
    Object.entries(result).sort(([left], [right]) => left.localeCompare(right))
  );
}

function buildRestCountryNameAliases(restCountries) {
  const result = {};

  for (const country of restCountries) {
    const iso3 = country?.cca3;

    if (!iso3) {
      continue;
    }

    const aliases = new Set();

    if (country.name?.common) {
      aliases.add(country.name.common);
    }

    if (country.name?.official) {
      aliases.add(country.name.official);
    }

    if (Array.isArray(country.altSpellings)) {
      for (const alias of country.altSpellings) {
        aliases.add(alias);
      }
    }

    for (const alias of aliases) {
      const normalizedAlias = normalizeCountryName(alias);

      if (normalizedAlias) {
        result[normalizedAlias] = String(iso3).toUpperCase();
      }
    }
  }

  return result;
}

function sortObjectByCountryName(input) {
  return Object.fromEntries(
    Object.entries(input).sort(([, left], [, right]) =>
      left.name.localeCompare(right.name)
    )
  );
}

function buildTypescriptFile(params) {
  const { countriesByIso3, countriesByName, iso3ByNumericId } = params;
  const generatedAt = new Date().toISOString();

  return `export type WorldIndicatorValue = {
  year: number;
  value: number;
};

export type RealWorldCountryIndicators = {
  name: string;
  normalizedName: string;
  iso3: string;

  population?: WorldIndicatorValue;
  gdpCurrentUsd?: WorldIndicatorValue;
  industryShareOfGdp?: WorldIndicatorValue;
  militaryExpenditureUsd?: WorldIndicatorValue;
  armedForcesPersonnel?: WorldIndicatorValue;
};

export const generatedWorldIndicatorsAt = ${JSON.stringify(generatedAt)};

export const generatedWorldIndicatorsByIso3: Record<string, RealWorldCountryIndicators> = ${JSON.stringify(
    countriesByIso3,
    null,
    2
  )};

export const generatedWorldIndicatorsByName: Record<string, RealWorldCountryIndicators> = ${JSON.stringify(
    countriesByName,
    null,
    2
  )};

export const worldBankIso3ByNumericId: Record<string, string> = ${JSON.stringify(
    iso3ByNumericId,
    null,
    2
  )};
`;
}

function normalizeCountryName(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-zа-яё0-9]+/g, " ")
    .trim();
}

main().catch((error) => {
  console.error("");
  console.error("Failed to update world indicators.");
  console.error(error);
  process.exit(1);
});
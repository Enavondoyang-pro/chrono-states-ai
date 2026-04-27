import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const WORLD_BANK_API = "https://api.worldbank.org/v2/country/all/indicator";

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
  console.log("Downloading World Bank indicators...");

  const indicatorData = {};

  for (const [fieldName, indicatorCode] of Object.entries(indicators)) {
    console.log(`Loading ${fieldName}: ${indicatorCode}`);

    const rows = await fetchWorldBankIndicator(indicatorCode);
    indicatorData[fieldName] = rows;
  }

  const mergedCountries = mergeIndicators(indicatorData);
  const fileContent = buildTypescriptFile(mergedCountries);

  await mkdir(path.dirname(outputFilePath), { recursive: true });
  await writeFile(outputFilePath, fileContent, "utf8");

  console.log("");
  console.log(`Generated: ${outputFilePath}`);
  console.log(`Countries/entities in file: ${Object.keys(mergedCountries).length}`);
  console.log("Done.");
}

async function fetchWorldBankIndicator(indicatorCode) {
  const url = `${WORLD_BANK_API}/${indicatorCode}?format=json&per_page=20000`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `World Bank API request failed for ${indicatorCode}: ${response.status}`
    );
  }

  const payload = await response.json();

  if (!Array.isArray(payload) || !Array.isArray(payload[1])) {
    throw new Error(`Unexpected World Bank API response for ${indicatorCode}`);
  }

  return payload[1]
    .filter((row) => row?.value !== null && row?.countryiso3code)
    .map((row) => ({
      countryName: row.country?.value ?? "Unknown",
      iso3: row.countryiso3code,
      year: Number(row.date),
      value: Number(row.value),
    }));
}

function mergeIndicators(indicatorData) {
  const result = {};

  for (const [fieldName, rows] of Object.entries(indicatorData)) {
    for (const row of rows) {
      const key = normalizeCountryName(row.countryName);

      if (!result[key]) {
        result[key] = {
          name: row.countryName,
          normalizedName: key,
          iso3: row.iso3,
        };
      }

      const currentValue = result[key][fieldName];

      if (!currentValue || row.year > currentValue.year) {
        result[key][fieldName] = {
          year: row.year,
          value: row.value,
        };
      }
    }
  }

  return sortObjectByCountryName(result);
}

function sortObjectByCountryName(input) {
  return Object.fromEntries(
    Object.entries(input).sort(([, left], [, right]) =>
      left.name.localeCompare(right.name)
    )
  );
}

function buildTypescriptFile(countries) {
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

export const generatedWorldIndicatorsByName: Record<string, RealWorldCountryIndicators> = ${JSON.stringify(
    countries,
    null,
    2
  )};
`;
}

function normalizeCountryName(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

main().catch((error) => {
  console.error("");
  console.error("Failed to update world indicators.");
  console.error(error);
  process.exit(1);
});
import { useMemo, useState } from "react";
import {
  generatedWorldIndicatorsByIso3,
  worldBankIso3ByNumericId,
} from "../data/generatedWorldIndicators";
import { getWorldDiplomacyState } from "../engine/simulation";
import { createWorldCountryProfile } from "../engine/worldProfile";
import type {
  Country,
  CountryId,
  GameState,
  MapCountrySelection,
} from "../types/game";
import "./CountrySearchPanel.css";

type CountrySearchPanelProps = {
  gameState: GameState;
  selectedCountry: MapCountrySelection;
  onSelectCountry: (country: MapCountrySelection) => void;
};

type SearchableCountry = {
  geoId: string;
  iso3: string;
  name: string;
  linkedCountryId: CountryId | null;
};

const mapGeoIdToCountryId: Record<string, CountryId> = {
  "643": "russia",
  "276": "germany",
  "250": "france",
  "826": "britain",
  "040": "austria",
  "792": "ottoman",
};

export function CountrySearchPanel({
  gameState,
  selectedCountry,
  onSelectCountry,
}: CountrySearchPanelProps) {
  const [query, setQuery] = useState("");

  const countries = useMemo(() => {
    return buildSearchableCountries(gameState);
  }, [gameState]);

  const filteredCountries = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);

    if (!normalizedQuery) {
      return countries.slice(0, 18);
    }

    return countries
      .filter((country) => {
        const normalizedName = normalizeSearchText(country.name);
        const normalizedIso3 = normalizeSearchText(country.iso3);

        return (
          normalizedName.includes(normalizedQuery) ||
          normalizedIso3.includes(normalizedQuery)
        );
      })
      .slice(0, 24);
  }, [countries, query]);

  function selectCountry(country: SearchableCountry) {
    const linkedCountry = getLinkedCountry(gameState, country.linkedCountryId);

    const diplomacyState = getWorldDiplomacyState(
      gameState,
      country.geoId,
      linkedCountry?.id ?? null
    );

    const profile = createWorldCountryProfile({
      geoId: country.geoId,
      name: country.name,
      coordinates: [999, 999],
      country: linkedCountry,
    });

    onSelectCountry({
      geoId: country.geoId,
      name: country.name,
      actionTargetName: linkedCountry?.name ?? country.name,
      linkedCountryId: linkedCountry?.id ?? null,
      isPlayable: linkedCountry !== null,
      relationToPlayer: diplomacyState.relationToPlayer,
      statusToPlayer: diplomacyState.statusToPlayer,
      profile,
    });
  }

  return (
    <section className="country-search-panel">
      <div className="country-search-header">
        <div>
          <span>Быстрый выбор</span>
          <h2>Поиск страны</h2>
        </div>

        <strong>{countries.length}</strong>
      </div>

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Например: China, United States, India..."
      />

      <div className="country-search-results">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country) => {
            const isSelected = selectedCountry.geoId === country.geoId;

            return (
              <button
                key={country.geoId}
                type="button"
                className={
                  isSelected
                    ? "country-search-row country-search-row-selected"
                    : "country-search-row"
                }
                onClick={() => selectCountry(country)}
              >
                <span>{country.name}</span>
                <small>{country.iso3}</small>
              </button>
            );
          })
        ) : (
          <p className="country-search-empty">
            Ничего не найдено. Попробуй английское название страны.
          </p>
        )}
      </div>
    </section>
  );
}

function buildSearchableCountries(gameState: GameState): SearchableCountry[] {
  const result: SearchableCountry[] = [];

  for (const [geoId, iso3] of Object.entries(worldBankIso3ByNumericId)) {
    const indicators = generatedWorldIndicatorsByIso3[iso3];

    if (!indicators) {
      continue;
    }

    result.push({
      geoId,
      iso3,
      name: indicators.name,
      linkedCountryId: mapGeoIdToCountryId[geoId] ?? null,
    });
  }

  return result.sort((left, right) => {
    const leftLinkedCountry = getLinkedCountry(gameState, left.linkedCountryId);
    const rightLinkedCountry = getLinkedCountry(gameState, right.linkedCountryId);

    if (leftLinkedCountry && !rightLinkedCountry) {
      return -1;
    }

    if (!leftLinkedCountry && rightLinkedCountry) {
      return 1;
    }

    return left.name.localeCompare(right.name);
  });
}

function getLinkedCountry(
  gameState: GameState,
  countryId: CountryId | null
): Country | null {
  if (!countryId) {
    return null;
  }

  return (
    gameState.countries.find((country) => country.id === countryId) ?? null
  );
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
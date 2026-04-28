import { useMemo, useState } from "react";
import {
  mapCountryRegistry,
  normalizeCountryName,
} from "../data/mapCountryRegistry";
import { getWorldDiplomacyState } from "../engine/simulation";
import { createWorldCountryProfile } from "../engine/worldProfile";
import type {
  Country,
  CountryId,
  GameState,
  MapCountrySelection,
  WorldCountryMapProfile,
} from "../types/game";
import "./CountrySearchPanel.css";

type CountrySearchPanelProps = {
  gameState: GameState;
  selectedCountry: MapCountrySelection;
  onSelectCountry: (country: MapCountrySelection) => void;
};

type SearchableCountry = {
  geoId: string;
  iso3: string | null;
  name: string;
  normalizedName: string;
  linkedCountryId: CountryId | null;
  isCoreCountry: boolean;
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
    const normalizedQuery = normalizeCountryName(query);

    if (!normalizedQuery) {
      return countries.slice(0, 18);
    }

    return countries
      .filter((country) => {
        const normalizedIso3 = country.iso3
          ? normalizeCountryName(country.iso3)
          : "";

        return (
          country.normalizedName.includes(normalizedQuery) ||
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
      iso3: country.iso3,
      name: country.name,
      actionTargetName: linkedCountry?.name ?? country.name,
      linkedCountryId: linkedCountry?.id ?? null,
      isCoreCountry: country.isCoreCountry,
      isPlayable: true,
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
                <small>{country.iso3 ?? country.geoId}</small>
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
  return mapCountryRegistry.map(createSearchableCountry).sort((left, right) => {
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

function createSearchableCountry(
  country: WorldCountryMapProfile
): SearchableCountry {
  return {
    geoId: country.geoId,
    iso3: country.iso3,
    name: country.displayName,
    normalizedName: country.normalizedName,
    linkedCountryId: country.coreCountryId,
    isCoreCountry: country.isCoreCountry,
  };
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


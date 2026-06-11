import {
  formatIndicatorYear,
  formatPercent,
  formatPersonnel,
  formatPopulation,
  formatUsd,
  getWorldCountryRoleLabel,
  getWorldRegionLabel,
} from "../engine/worldProfile";
import { getDiplomaticStatusLabel } from "../engine/simulation";
import type { CountryId, MapCountrySelection } from "../types/game";
import "./SelectedCountryPanel.css";

type SelectedCountryPanelProps = {
  selectedCountry: MapCountrySelection;
  onInsertAction: (action: string) => void;
  onOpenRegionalMap?: (countryId: CountryId) => void;
};

export function SelectedCountryPanel({
  selectedCountry,
  onInsertAction,
  onOpenRegionalMap,
}: SelectedCountryPanelProps) {
  const profile = selectedCountry.profile;
  const isPlayer = selectedCountry.statusToPlayer === "player";

  return (
    <section className="selected-country-panel">
      <span className="selected-country-kicker">Выбранная страна</span>

      <h2>{selectedCountry.name}</h2>

      <p>
        {profile.dataSource === "world-bank"
          ? "Профиль построен на реальных показателях World Bank. Игровые проценты рассчитаны из этих данных."
          : profile.isGeneratedProfile
            ? "По этой стране пока нет сопоставленных реальных данных. Используется временный сгенерированный профиль."
            : "Страна подключена к основной игровой логике."}
      </p>

      <div className="selected-country-profile-grid">
        <ProfileValue label="Регион" value={getWorldRegionLabel(profile.region)} />
        <ProfileValue label="Роль" value={getWorldCountryRoleLabel(profile.role)} />
        <ProfileValue label="Население" value={`${profile.population}M`} />
        <ProfileValue label="Экономика" value={`${profile.economy}%`} />
        <ProfileValue label="Армия" value={`${profile.army}%`} />
        <ProfileValue label="Промышленность" value={`${profile.industry}%`} />
        <ProfileValue label="Стабильность" value={`${profile.stability}%`} />
        <ProfileValue label="Дипломатия" value={`${profile.diplomacy}%`} />
      </div>

      <div className="real-data-panel">
        <span className="real-data-title">Реальные показатели</span>

        <RealDataRow
          label="Население"
          value={formatPopulation(profile.realPopulationTotal)}
          year={profile.realPopulationYear}
        />

        <RealDataRow
          label="ВВП"
          value={formatUsd(profile.realGdpCurrentUsd)}
          year={profile.realGdpYear}
        />

        <RealDataRow
          label="Промышленность"
          value={formatPercent(profile.realIndustryShareOfGdp)}
          year={profile.realIndustryYear}
        />

        <RealDataRow
          label="Военные расходы"
          value={formatUsd(profile.realMilitaryExpenditureUsd)}
          year={profile.realMilitaryExpenditureYear}
        />

        <RealDataRow
          label="Военный персонал"
          value={formatPersonnel(profile.realArmedForcesPersonnel)}
          year={profile.realArmedForcesPersonnelYear}
        />
      </div>

      <div className="selected-country-meta">
        <span>
          Отношение: <strong>{selectedCountry.relationToPlayer}</strong>
        </span>

        <span>
          Статус:{" "}
          <strong>{getDiplomaticStatusLabel(selectedCountry.statusToPlayer)}</strong>
        </span>
      </div>

      <div className="selected-country-actions">
        {selectedCountry.isCoreCountry &&
          selectedCountry.linkedCountryId &&
          onOpenRegionalMap && (
            <button
              type="button"
              onClick={() =>
                onOpenRegionalMap(selectedCountry.linkedCountryId!)
              }
            >
              Региональная карта
            </button>
          )}

        <button
          type="button"
          disabled={isPlayer}
          onClick={() =>
            onInsertAction(
              `Начать дипломатические переговоры с ${selectedCountry.actionTargetName}.`
            )
          }
        >
          Переговоры
        </button>

        <button
          type="button"
          disabled={isPlayer}
          onClick={() =>
            onInsertAction(
              `Объявить войну ${selectedCountry.actionTargetName} и начать подготовку армии.`
            )
          }
        >
          Война
        </button>

        <button
          type="button"
          disabled={isPlayer}
          onClick={() =>
            onInsertAction(
              `Оказать экономическое давление на ${selectedCountry.actionTargetName}.`
            )
          }
        >
          Давление
        </button>
      </div>
    </section>
  );
}

function ProfileValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="profile-value">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function RealDataRow({
  label,
  value,
  year,
}: {
  label: string;
  value: string;
  year: number | null;
}) {
  return (
    <div className="real-data-row">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{formatIndicatorYear(year)}</small>
    </div>
  );
}
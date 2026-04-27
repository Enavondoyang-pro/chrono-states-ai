import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { AiStatusPanel } from "./components/AiStatusPanel";
import { CountrySearchPanel } from "./components/CountrySearchPanel";
import { SelectedCountryPanel } from "./components/SelectedCountryPanel";
import { TurnHistoryPanel } from "./components/TurnHistoryPanel";
import {
  clearSavedGameState,
  loadGameState,
  saveGameState,
} from "./engine/saveGame";
import {
  WorldMap,
  type MapLayerMode,
} from "./components/WorldMap";
import { createWorldCountryProfile } from "./engine/worldProfile";
import {
  createInitialGameState,
  detectActionCategory,
  detectTargetCountryId,
  getActionCategoryLabel,
  getDiplomaticStatusLabel,
  getPlayerCountry,
  getWorldDiplomacyState,
  processTurn,
} from "./engine/simulation";
import type { MapCountrySelection } from "./types/game";

function App() {
  const [gameState, setGameState] = useState(() => {
    return loadGameState() ?? createInitialGameState();
  });
  const [playerAction, setPlayerAction] = useState("");
  const [mapLayerMode, setMapLayerMode] =
    useState<MapLayerMode>("political");
  const [isProcessingTurn, setIsProcessingTurn] = useState(false);
  const [selectedMapCountry, setSelectedMapCountry] =
    useState<MapCountrySelection | null>(null);

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  const playerCountry = useMemo(() => {
    return getPlayerCountry(gameState);
  }, [gameState]);

  const selectedCountryForPanel = useMemo((): MapCountrySelection => {
    if (selectedMapCountry?.linkedCountryId) {
      const currentCountry = gameState.countries.find(
        (country) => country.id === selectedMapCountry.linkedCountryId
      );

      if (currentCountry) {
        const diplomacyState = getWorldDiplomacyState(
          gameState,
          selectedMapCountry.geoId,
          currentCountry.id
        );

        return {
          ...selectedMapCountry,
          actionTargetName: currentCountry.name,
          relationToPlayer: diplomacyState.relationToPlayer,
          statusToPlayer: diplomacyState.statusToPlayer,
          profile: createWorldCountryProfile({
            geoId: selectedMapCountry.geoId,
            name: selectedMapCountry.name,
            coordinates: selectedMapCountry.profile.coordinates,
            country: currentCountry,
          }),
        };
      }
    }

    if (selectedMapCountry) {
      const diplomacyState = getWorldDiplomacyState(
        gameState,
        selectedMapCountry.geoId,
        null
      );

      return {
        ...selectedMapCountry,
        relationToPlayer: diplomacyState.relationToPlayer,
        statusToPlayer: diplomacyState.statusToPlayer,
      };
    }

    return {
      geoId: "643",
      name: "РОССИЯ",
      actionTargetName: playerCountry.name,
      linkedCountryId: playerCountry.id,
      isPlayable: true,
      relationToPlayer: playerCountry.relationToPlayer,
      statusToPlayer: playerCountry.statusToPlayer,
      profile: createWorldCountryProfile({
        geoId: "643",
        name: "РОССИЯ",
        coordinates: [43, 56],
        country: playerCountry,
      }),
    };
  }, [gameState, playerCountry, selectedMapCountry]);

  const actionCategory = useMemo(() => {
    return detectActionCategory(playerAction);
  }, [playerAction]);

  const targetCountryId = useMemo(() => {
    return detectTargetCountryId(playerAction, gameState.countries);
  }, [playerAction, gameState.countries]);

  const targetCountry = useMemo(() => {
    return (
      gameState.countries.find((country) => country.id === targetCountryId) ??
      null
    );
  }, [gameState.countries, targetCountryId]);

  async function handleSubmitTurn() {
    if (isProcessingTurn) {
      return;
    }

    const trimmedAction = playerAction.trim();

    if (trimmedAction.length < 10) {
      alert(
        "Опиши действие подробнее. Например: провести мобилизацию, начать реформы или укрепить промышленность."
      );
      return;
    }

    setIsProcessingTurn(true);

    try {
      const nextGameState = await processTurn(
        gameState,
        trimmedAction,
        selectedCountryForPanel
      );

      setGameState(nextGameState);
      setPlayerAction("");
    } catch (error) {
      console.error(error);
      alert(
        "Произошла ошибка при обработке хода. Игра не должна была сломаться — пришли скрин ошибки, и мы исправим."
      );
    } finally {
      setIsProcessingTurn(false);
    }
  }

  function insertActionExample(example: string) {
    setPlayerAction(example);
  }

  function handleResetGame() {
    if (isProcessingTurn) {
      return;
    }

    clearSavedGameState();
    setGameState(createInitialGameState());
    setPlayerAction("");
    setSelectedMapCountry(null);
  }

  return (
    <main className="game-shell">
      <header className="top-bar">
        <section className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h1>ChronoStates AI</h1>
            <p>Современная браузерная AI-стратегия</p>
          </div>
        </section>

        <section className="resource-row">
          <ResourceCard title="Бюджет" value={`${playerCountry.economy * 12}K`} />
          <ResourceCard
            title="Стабильность"
            value={`${playerCountry.stability}%`}
          />
          <ResourceCard title="Армия" value={`${playerCountry.army}%`} />
          <ResourceCard title="Дипломатия" value={`${playerCountry.diplomacy}`} />
          <ResourceCard
            title="Промышленность"
            value={`${playerCountry.industry}%`}
          />
        </section>

        <section className="turn-box">
          <strong>{gameState.year} год</strong>
          <span>Ход {gameState.turn}</span>
          <button
            className="reset-game-button"
            type="button"
            onClick={handleResetGame}
            disabled={isProcessingTurn}
          >
            Новая партия
          </button>
        </section>
      </header>

      <section className="main-grid">
        <aside className="panel country-panel">
          <div className="country-header">
            <div className="emblem">◆</div>
            <div>
              <h2>{playerCountry.name}</h2>
              <p>Игровая страна</p>
            </div>
          </div>

          <div className="leader-card">
            <div className="leader-portrait">RF</div>
            <div>
              <span>Руководство</span>
              <strong>{playerCountry.leader}</strong>
              <small>{playerCountry.government}</small>
            </div>
          </div>

          <div className="section-title">Экономика</div>
          <StatLine label="Экономика" value={playerCountry.economy} />
          <StatLine label="Промышленность" value={playerCountry.industry} />
          <StatLine
            label="Население"
            value={playerCountry.population}
            suffix="M"
          />

          <div className="section-title">Армия и порядок</div>
          <StatLine label="Армия" value={playerCountry.army} />
          <StatLine label="Стабильность" value={playerCountry.stability} />
          <StatLine label="Дипломатия" value={playerCountry.diplomacy} />

          <div className="section-title">Национальные цели</div>
          <ul className="goals">
            <li>Укрепить экономическую устойчивость</li>
            <li>Сохранить внутреннюю стабильность</li>
            <li>Расширить дипломатическое влияние</li>
            <li>Контролировать риски эскалации</li>
          </ul>
        </aside>

        <section className="map-panel">
          <div className="map-toolbar">
            <button
              type="button"
              className={mapLayerMode === "political" ? "primary-button" : ""}
              onClick={() => setMapLayerMode("political")}
            >
              Политика
            </button>

            <button
              type="button"
              className={mapLayerMode === "relations" ? "primary-button" : ""}
              onClick={() => setMapLayerMode("relations")}
            >
              Отношения
            </button>

            <button
              type="button"
              className={mapLayerMode === "military" ? "primary-button" : ""}
              onClick={() => setMapLayerMode("military")}
            >
              Армия
            </button>

            <button
              type="button"
              className={mapLayerMode === "economy" ? "primary-button" : ""}
              onClick={() => setMapLayerMode("economy")}
            >
              Экономика
            </button>
          </div>

          <WorldMap
            gameState={gameState}
            selectedCountry={selectedCountryForPanel}
            mapLayerMode={mapLayerMode}
            onSelectCountry={setSelectedMapCountry}
          />

          <div className="action-panel">
            <div className="action-header">
              <div>
                <h2>Ваш ход</h2>
                <p>
                  Опишите приказ. LM Studio попробует превратить его в игровую
                  команду. Если локальный AI недоступен, сработает резервный
                  интерпретатор.
                </p>
              </div>

              <div className="detected-category">
                Тип: {getActionCategoryLabel(actionCategory)}
                {targetCountry && <span>Цель: {targetCountry.shortName}</span>}
              </div>
            </div>

            <textarea
              value={playerAction}
              onChange={(event) => setPlayerAction(event.target.value)}
              placeholder="Например: начать мягкое экономическое давление на США через торговые ограничения..."
              disabled={isProcessingTurn}
            />

            <div className="action-buttons">
              <button
                className="primary-button"
                type="button"
                onClick={handleSubmitTurn}
                disabled={isProcessingTurn}
              >
                {isProcessingTurn ? "AI обрабатывает..." : "Отправить действие"}
              </button>

              <button
                type="button"
                disabled={isProcessingTurn}
                onClick={() =>
                  insertActionExample(
                    "Начать дипломатические переговоры с Францией и Великобританией."
                  )
                }
              >
                Дипломатия
              </button>

              <button
                type="button"
                disabled={isProcessingTurn}
                onClick={() =>
                  insertActionExample(
                    "Провести модернизацию армии и усилить оборону ключевых направлений."
                  )
                }
              >
                Военные действия
              </button>

              <button
                type="button"
                disabled={isProcessingTurn}
                onClick={() =>
                  insertActionExample(
                    "Расширить промышленное производство и инвестировать в технологический сектор."
                  )
                }
              >
                Экономика
              </button>
            </div>
          </div>
        </section>

        <aside className="panel events-panel">
          <SelectedCountryPanel
            selectedCountry={selectedCountryForPanel}
            onInsertAction={insertActionExample}
          />

          <CountrySearchPanel
            gameState={gameState}
            selectedCountry={selectedCountryForPanel}
            onSelectCountry={setSelectedMapCountry}
          />

          <AiStatusPanel aiDiagnostics={gameState.aiDiagnostics} />

          <TurnHistoryPanel turnHistory={gameState.turnHistory} />

          <h2>Реакции и события</h2>

          <div className="event-list">
            {gameState.events.map((event) => (
              <article
                className={`event-card event-${event.tone}`}
                key={event.id}
              >
                <div className="event-header">
                  <strong>{event.title}</strong>
                  <span>Ход {event.turn}</span>
                </div>
                <p>{event.text}</p>
              </article>
            ))}
          </div>

          <div className="relations">
            <h2>Отношения</h2>

            {gameState.countries
              .filter((country) => country.id !== gameState.playerCountryId)
              .map((country) => (
                <div className="relation-row" key={country.id}>
                  <span>{country.shortName}</span>

                  <div className="relation-track">
                    <div
                      className={
                        country.relationToPlayer >= 0
                          ? "relation-fill relation-good"
                          : "relation-fill relation-bad"
                      }
                      style={{ width: `${Math.abs(country.relationToPlayer)}%` }}
                    />
                  </div>

                  <strong>{country.relationToPlayer}</strong>

                  <span className={`status-badge status-${country.statusToPlayer}`}>
                    {getDiplomaticStatusLabel(country.statusToPlayer)}
                  </span>
                </div>
              ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

function ResourceCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="resource-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

function StatLine({
  label,
  value,
  suffix = "%",
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className="stat-line">
      <div className="stat-head">
        <span>{label}</span>
        <strong>
          {value}
          {suffix}
        </strong>
      </div>

      <div className="stat-track">
        <div className="stat-fill" style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}

export default App;

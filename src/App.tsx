import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { ActionsPanel } from "./components/ActionsPanel";
import { AdvisorPanel } from "./components/AdvisorPanel";
import { AiStatusPanel } from "./components/AiStatusPanel";
import { CountrySearchPanel } from "./components/CountrySearchPanel";
import { DiplomaticChatPanel } from "./components/DiplomaticChatPanel";
import {
  GameplayDock,
  type GameplayPanelId,
} from "./components/GameplayDock";
import { JumpForwardModal } from "./components/JumpForwardModal";
import { MapModeBar } from "./components/MapModeBar";
import { SelectedCountryPanel } from "./components/SelectedCountryPanel";
import { TurnHistoryPanel } from "./components/TurnHistoryPanel";
import { formatGameDate } from "./data/jumpForward";
import { getActionLensPlaceholder } from "./data/mapModes";
import {
  queuePlayerAction,
  removeQueuedAction,
  updateQueuedAction,
} from "./engine/actionQueue";
import {
  createDiplomaticChatThread,
  sendAdvisorMessage,
  sendDiplomaticMessage,
  setActiveChatId,
} from "./engine/diplomacyChat";
import {
  clearSavedGameState,
  loadGameState,
  saveGameState,
} from "./engine/saveGame";
import {
  createInitialGameState,
  getDiplomaticStatusLabel,
  getPlayerCountry,
  getWorldDiplomacyState,
  jumpForward,
} from "./engine/simulation";
import { WorldMap } from "./components/WorldMap";
import { getMapCountryByGeoId } from "./data/mapCountryRegistry";
import { createWorldCountryProfile } from "./engine/worldProfile";
import type {
  ActionLensId,
  JumpForwardDuration,
  MapCountrySelection,
  MapModeId,
} from "./types/game";

function App() {
  const [gameState, setGameState] = useState(() => {
    return loadGameState() ?? createInitialGameState();
  });
  const [playerAction, setPlayerAction] = useState("");
  const [mapModeId, setMapModeId] = useState<MapModeId>("political");
  const [actionLensId, setActionLensId] = useState<ActionLensId>("general");
  const [isBusy, setIsBusy] = useState(false);
  const [activePanel, setActivePanel] = useState<GameplayPanelId>(null);
  const [isJumpForwardOpen, setIsJumpForwardOpen] = useState(false);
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
          isCoreCountry: true,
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

    const playerMapCountry = getMapCountryByGeoId("643");

    return {
      geoId: "643",
      iso3: playerMapCountry?.iso3 ?? "RUS",
      name: playerCountry.name,
      actionTargetName: playerCountry.name,
      linkedCountryId: playerCountry.id,
      isCoreCountry: true,
      isPlayable: true,
      relationToPlayer: playerCountry.relationToPlayer,
      statusToPlayer: playerCountry.statusToPlayer,
      profile: createWorldCountryProfile({
        geoId: "643",
        name: playerCountry.name,
        coordinates: [43, 56],
        country: playerCountry,
      }),
    };
  }, [gameState, playerCountry, selectedMapCountry]);

  const actionPlaceholder = useMemo(() => {
    return getActionLensPlaceholder(
      actionLensId,
      selectedCountryForPanel.actionTargetName
    );
  }, [actionLensId, selectedCountryForPanel.actionTargetName]);

  function togglePanel(panel: Exclude<GameplayPanelId, null>) {
    setActivePanel((currentPanel) => (currentPanel === panel ? null : panel));
  }

  function handleQueueAction() {
    const trimmedAction = playerAction.trim();

    if (trimmedAction.length < 10) {
      alert(
        "Опиши действие подробнее. Например: провести мобилизацию, начать реформы или укрепить промышленность."
      );
      return;
    }

    setGameState((currentState) =>
      queuePlayerAction({
        gameState: currentState,
        text: trimmedAction,
        lensId: actionLensId,
        targetGeoId: selectedCountryForPanel.geoId,
        targetCountryId: selectedCountryForPanel.linkedCountryId,
        targetName: selectedCountryForPanel.actionTargetName,
      })
    );
    setPlayerAction("");
    setActivePanel("actions");
  }

  async function handleJumpForward(duration: JumpForwardDuration) {
    if (isBusy) {
      return;
    }

    setIsBusy(true);

    try {
      const nextGameState = await jumpForward({
        currentState: gameState,
        duration,
        defaultTarget: selectedCountryForPanel,
      });

      setGameState(nextGameState);
      setIsJumpForwardOpen(false);
      setActivePanel(null);
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error
          ? error.message
          : "Произошла ошибка при Jump Forward."
      );
    } finally {
      setIsBusy(false);
    }
  }

  async function handleSendDiplomaticMessage(chatId: string, message: string) {
    if (isBusy) {
      return;
    }

    setIsBusy(true);

    try {
      const nextGameState = await sendDiplomaticMessage({
        gameState,
        chatId,
        playerCountry,
        messageText: message,
      });

      setGameState(nextGameState);
    } catch (error) {
      console.error(error);
      alert("Не удалось отправить дипломатическое сообщение.");
    } finally {
      setIsBusy(false);
    }
  }

  async function handleAskAdvisor(message: string) {
    if (isBusy) {
      return;
    }

    setIsBusy(true);

    try {
      const nextGameState = await sendAdvisorMessage({
        gameState,
        playerCountry,
        messageText: message,
      });

      setGameState(nextGameState);
    } catch (error) {
      console.error(error);
      alert("Советник временно недоступен.");
    } finally {
      setIsBusy(false);
    }
  }

  function handleStartChat(target: MapCountrySelection) {
    setGameState((currentState) =>
      createDiplomaticChatThread({
        gameState: currentState,
        target,
      })
    );
    setActivePanel("chat");
  }

  function handleSelectChat(chatId: string) {
    setGameState((currentState) => setActiveChatId(currentState, chatId));
    setActivePanel("chat");
  }

  function handleClearAdvisor() {
    setGameState((currentState) => ({
      ...currentState,
      advisorMessages: [],
    }));
  }

  function insertActionExample(example: string) {
    setPlayerAction(example);
    setActivePanel("actions");
  }

  function handleResetGame() {
    if (isBusy) {
      return;
    }

    clearSavedGameState();
    setGameState(createInitialGameState());
    setPlayerAction("");
    setSelectedMapCountry(null);
    setActivePanel(null);
    setIsJumpForwardOpen(false);
  }

  return (
    <main className="game-shell">
      <header className="top-bar">
        <section className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h1>ChronoStates AI</h1>
            <p>Pax Historia-style AI grand strategy</p>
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
          <strong>{formatGameDate(gameState.date)}</strong>
          <span>Ход {gameState.turn}</span>
          <button
            className="jump-forward-top-button"
            type="button"
            onClick={() => setIsJumpForwardOpen(true)}
            disabled={isBusy}
          >
            ⏩ Jump
          </button>
          <button
            className="reset-game-button"
            type="button"
            onClick={handleResetGame}
            disabled={isBusy}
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

          <div className="section-title">Pax-цикл</div>
          <ul className="goals">
            <li>Actions — добавить приказы в очередь</li>
            <li>Chats — вести дипломатию до прыжка</li>
            <li>Advisor — получить стратегический совет</li>
            <li>Jump Forward — перемотать время и симулировать мир</li>
          </ul>
        </aside>

        <section className="map-panel">
          <MapModeBar selectedModeId={mapModeId} onSelectMode={setMapModeId} />

          <WorldMap
            gameState={gameState}
            selectedCountry={selectedCountryForPanel}
            activeMapMode={mapModeId}
            onSelectCountry={setSelectedMapCountry}
          />

          {(activePanel === "actions" || activePanel === null) && (
            <ActionsPanel
              gameState={gameState}
              selectedCountry={selectedCountryForPanel}
              actionLensId={actionLensId}
              playerAction={playerAction}
              actionPlaceholder={actionPlaceholder}
              isBusy={isBusy}
              onChangeAction={setPlayerAction}
              onSelectLens={setActionLensId}
              onInsertAction={insertActionExample}
              onQueueAction={handleQueueAction}
              onEditQueuedAction={(actionId, text) => {
                setGameState((currentState) =>
                  updateQueuedAction(currentState, actionId, text)
                );
              }}
              onRemoveQueuedAction={(actionId) => {
                setGameState((currentState) =>
                  removeQueuedAction(currentState, actionId)
                );
              }}
            />
          )}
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

      <GameplayDock
        activePanel={activePanel}
        pendingCount={gameState.pendingActions.length}
        chatCount={gameState.diplomaticChats.length}
        isBusy={isBusy}
        onTogglePanel={togglePanel}
        onOpenJumpForward={() => setIsJumpForwardOpen(true)}
      />

      <JumpForwardModal
        isOpen={isJumpForwardOpen}
        gameState={gameState}
        pendingCount={gameState.pendingActions.length}
        isBusy={isBusy}
        onClose={() => setIsJumpForwardOpen(false)}
        onConfirm={handleJumpForward}
      />

      {activePanel === "chat" && (
        <DiplomaticChatPanel
          isOpen
          gameState={gameState}
          playerCountry={playerCountry}
          selectedCountry={selectedCountryForPanel}
          isBusy={isBusy}
          onClose={() => setActivePanel(null)}
          onStartChat={handleStartChat}
          onSelectChat={handleSelectChat}
          onSendMessage={handleSendDiplomaticMessage}
        />
      )}

      {activePanel === "advisor" && (
        <AdvisorPanel
          isOpen
          gameState={gameState}
          playerCountry={playerCountry}
          isBusy={isBusy}
          onClose={() => setActivePanel(null)}
          onAskAdvisor={handleAskAdvisor}
          onClearAdvisor={handleClearAdvisor}
        />
      )}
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

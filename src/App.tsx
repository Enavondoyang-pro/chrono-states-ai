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
import { JumpForwardResultsModal } from "./components/JumpForwardResultsModal";
import { MapModeBar } from "./components/MapModeBar";
import { RewindModal } from "./components/RewindModal";
import { ScenarioSetupScreen } from "./components/ScenarioSetupScreen";
import { SelectedCountryPanel } from "./components/SelectedCountryPanel";
import { TurnHistoryPanel } from "./components/TurnHistoryPanel";
import { RegionalMap } from "./components/RegionalMap";
import { WorldMap } from "./components/WorldMap";
import { formatGameDate } from "./data/jumpForward";
import { getActionLensPlaceholder } from "./data/mapModes";
import {
  getMapCountryByCoreCountryId,
} from "./data/mapCountryRegistry";
import { coreCountryIdsForRegionalMap } from "./data/regionalSubdivisions";
import {
  brainstormActions,
  enhanceActionText,
} from "./engine/actionAssistant";
import {
  queuePlayerAction,
  removeQueuedAction,
  updateQueuedAction,
} from "./engine/actionQueue";
import {
  createDiplomaticChatThread,
  createGroupDiplomaticChatThread,
  sendAdvisorMessage,
  sendDiplomaticMessage,
  setActiveChatId,
} from "./engine/diplomacyChat";
import { createGameStateFromPreset } from "./engine/presetBootstrap";
import {
  clearSavedGameState,
  loadGameState,
  saveGameState,
} from "./engine/saveGame";
import { createSnapshot, restoreSnapshot } from "./engine/snapshots";
import {
  applyEditedJumpEvents,
  findPreJumpSnapshotId,
} from "./engine/jumpForwardResults";
import { createWorldCountryProfile } from "./engine/worldProfile";
import {
  getDiplomaticStatusLabel,
  getPlayerCountry,
  getWorldDiplomacyState,
  jumpForward,
} from "./engine/simulation";
import type {
  ActionLensId,
  CountryId,
  GameEvent,
  GameState,
  JumpForwardDuration,
  MapCountrySelection,
  MapModeId,
  PresetRef,
} from "./types/game";

type ScreenMode = "setup" | "playing";

function App() {
  const savedGame = loadGameState();
  const [screenMode, setScreenMode] = useState<ScreenMode>(
    savedGame ? "playing" : "setup"
  );
  const [gameState, setGameState] = useState<GameState>(
    savedGame ?? createGameStateFromPreset({
      presetId: "modern-multipolar-2026",
      playerCountryId: "russia",
    })
  );
  const [playerAction, setPlayerAction] = useState("");
  const [brainstormIdeas, setBrainstormIdeas] = useState<string[]>([]);
  const [mapModeId, setMapModeId] = useState<MapModeId>("political");
  const [actionLensId, setActionLensId] = useState<ActionLensId>("general");
  const [isBusy, setIsBusy] = useState(false);
  const [activePanel, setActivePanel] = useState<GameplayPanelId>(null);
  const [isJumpForwardOpen, setIsJumpForwardOpen] = useState(false);
  const [isRewindOpen, setIsRewindOpen] = useState(false);
  const [jumpResults, setJumpResults] = useState<{
    events: GameEvent[];
    jumpTurn: number;
    preJumpSnapshotId: string;
    originalEventIds: string[];
  } | null>(null);
  const [mapView, setMapView] = useState<"world" | "regional">("world");
  const [regionalFocusCountryId, setRegionalFocusCountryId] =
    useState<CountryId | null>(null);
  const [selectedMapCountry, setSelectedMapCountry] =
    useState<MapCountrySelection | null>(null);

  useEffect(() => {
    if (screenMode === "playing") {
      saveGameState(gameState);
    }
  }, [gameState, screenMode]);

  const playerCountry = useMemo(() => {
    return getPlayerCountry(gameState);
  }, [gameState]);

  const playerMapCountry = useMemo(() => {
    return getMapCountryByCoreCountryId(playerCountry.id);
  }, [playerCountry.id]);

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

    const fallbackGeoId = playerMapCountry?.geoId ?? "643";

    return {
      geoId: fallbackGeoId,
      iso3: playerMapCountry?.iso3 ?? null,
      name: playerCountry.name,
      actionTargetName: playerCountry.name,
      linkedCountryId: playerCountry.id,
      isCoreCountry: true,
      isPlayable: true,
      relationToPlayer: playerCountry.relationToPlayer,
      statusToPlayer: playerCountry.statusToPlayer,
      profile: createWorldCountryProfile({
        geoId: fallbackGeoId,
        name: playerCountry.name,
        coordinates: [20, 50],
        country: playerCountry,
      }),
    };
  }, [gameState, playerCountry, playerMapCountry, selectedMapCountry]);

  const actionPlaceholder = useMemo(() => {
    return getActionLensPlaceholder(
      actionLensId,
      selectedCountryForPanel.actionTargetName
    );
  }, [actionLensId, selectedCountryForPanel.actionTargetName]);

  function handleOpenRegionalMap(countryId: CountryId) {
    if (!coreCountryIdsForRegionalMap.includes(countryId)) {
      return;
    }

    setRegionalFocusCountryId(countryId);
    setMapView("regional");
  }

  function handleBackToWorldMap() {
    setMapView("world");
    setRegionalFocusCountryId(null);
  }

  function startNewGame(presetId: PresetRef, playerCountryId: CountryId) {
    clearSavedGameState();
    setGameState(
      createGameStateFromPreset({
        presetId,
        playerCountryId,
      })
    );
    setPlayerAction("");
    setBrainstormIdeas([]);
    setSelectedMapCountry(null);
    setActivePanel(null);
    setJumpResults(null);
    setMapView("world");
    setRegionalFocusCountryId(null);
    setScreenMode("playing");
  }

  function continueSavedGame() {
    const loaded = loadGameState();

    if (loaded) {
      setGameState(loaded);
      setScreenMode("playing");
    }
  }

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

  async function handleBrainstorm() {
    if (isBusy) {
      return;
    }

    setIsBusy(true);

    try {
      const ideas = await brainstormActions({
        gameState,
        playerCountry,
        selectedCountry: selectedCountryForPanel,
        actionLensId,
      });
      setBrainstormIdeas(ideas);
    } finally {
      setIsBusy(false);
    }
  }

  async function handleEnhanceAction() {
    if (isBusy || playerAction.trim().length < 3) {
      return;
    }

    setIsBusy(true);

    try {
      const enhanced = await enhanceActionText({
        gameState,
        playerCountry,
        selectedCountry: selectedCountryForPanel,
        draftAction: playerAction,
      });
      setPlayerAction(enhanced);
    } finally {
      setIsBusy(false);
    }
  }

  async function handleJumpForward(duration: JumpForwardDuration) {
    if (isBusy) {
      return;
    }

    setIsBusy(true);

    try {
      const result = await jumpForward({
        currentState: gameState,
        duration,
        defaultTarget: selectedCountryForPanel,
      });

      setGameState(result.nextState);
      setIsJumpForwardOpen(false);
      setActivePanel(null);
      setJumpResults({
        events: result.newEvents,
        jumpTurn: result.jumpTurn,
        preJumpSnapshotId: result.preJumpSnapshotId,
        originalEventIds: result.newEvents.map((event) => event.id),
      });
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

  function handleRestoreSnapshot(snapshotId: string) {
    const restored = restoreSnapshot(gameState, snapshotId);

    if (!restored) {
      alert("Не удалось восстановить снимок.");
      return;
    }

    setGameState(restored);
    setJumpResults(null);
    setIsRewindOpen(false);
    setActivePanel(null);
  }

  function handleInterveneRewindFromResults() {
    const snapshotId =
      jumpResults?.preJumpSnapshotId ?? findPreJumpSnapshotId(gameState);

    if (!snapshotId) {
      setIsRewindOpen(true);
      return;
    }

    handleRestoreSnapshot(snapshotId);
  }

  function handleAcceptJumpResults(editedEvents: GameEvent[]) {
    if (!jumpResults) {
      setJumpResults(null);
      return;
    }

    setGameState((currentState) =>
      applyEditedJumpEvents({
        gameState: currentState,
        jumpTurn: jumpResults.jumpTurn,
        originalEventIds: jumpResults.originalEventIds,
        editedEvents,
      })
    );
    setJumpResults(null);
  }

  function handleSaveCheckpointFromResults() {
    setGameState((currentState) =>
      createSnapshot({
        gameState: currentState,
        label: "Manual checkpoint",
      })
    );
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

  function handleStartGroupChat(targets: MapCountrySelection[]) {
    setGameState((currentState) =>
      createGroupDiplomaticChatThread({
        gameState: currentState,
        targets,
      })
    );
    setActivePanel("chat");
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

  function handleOpenSetup() {
    if (isBusy) {
      return;
    }

    setScreenMode("setup");
    setActivePanel(null);
    setIsJumpForwardOpen(false);
    setJumpResults(null);
  }

  if (screenMode === "setup") {
    return (
      <ScenarioSetupScreen
        hasSavedGame={Boolean(loadGameState())}
        onContinueSavedGame={continueSavedGame}
        onStartGame={startNewGame}
      />
    );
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
            onClick={() => setIsRewindOpen(true)}
            disabled={isBusy}
          >
            ↩ Rewind
          </button>
          <button
            className="reset-game-button"
            type="button"
            onClick={handleOpenSetup}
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
              <p>Preset · {gameState.presetId}</p>
            </div>
          </div>

          <div className="leader-card">
            <div className="leader-portrait">
              {playerCountry.shortName.slice(0, 2).toUpperCase()}
            </div>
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
            <li>Actions — очередь приказов + Brainstorm/Enhance</li>
            <li>Chats — дипломатия до Jump Forward</li>
            <li>Advisor — стратегический совет</li>
            <li>Jump Forward — симуляция и Rewind</li>
          </ul>
        </aside>

        <section className="map-panel">
          <MapModeBar selectedModeId={mapModeId} onSelectMode={setMapModeId} />

          {mapView === "regional" && regionalFocusCountryId ? (
            <RegionalMap
              gameState={gameState}
              focusCountryId={regionalFocusCountryId}
              activeMapMode={mapModeId}
              onBack={handleBackToWorldMap}
            />
          ) : (
            <WorldMap
              gameState={gameState}
              selectedCountry={selectedCountryForPanel}
              activeMapMode={mapModeId}
              onSelectCountry={setSelectedMapCountry}
              onOpenRegionalMap={handleOpenRegionalMap}
            />
          )}

          {(activePanel === "actions" || activePanel === null) && (
            <ActionsPanel
              gameState={gameState}
              selectedCountry={selectedCountryForPanel}
              actionLensId={actionLensId}
              playerAction={playerAction}
              actionPlaceholder={actionPlaceholder}
              isBusy={isBusy}
              brainstormIdeas={brainstormIdeas}
              onChangeAction={setPlayerAction}
              onSelectLens={setActionLensId}
              onInsertAction={insertActionExample}
              onQueueAction={handleQueueAction}
              onBrainstorm={handleBrainstorm}
              onEnhanceAction={handleEnhanceAction}
              onClearBrainstorm={() => setBrainstormIdeas([])}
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
            onOpenRegionalMap={handleOpenRegionalMap}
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

      <JumpForwardResultsModal
        key={jumpResults?.jumpTurn ?? "idle"}
        isOpen={jumpResults !== null}
        events={jumpResults?.events ?? []}
        jumpTurn={jumpResults?.jumpTurn ?? gameState.turn}
        isBusy={isBusy}
        onClose={handleAcceptJumpResults}
        onRewind={handleInterveneRewindFromResults}
        onSaveCheckpoint={handleSaveCheckpointFromResults}
      />

      <RewindModal
        isOpen={isRewindOpen}
        snapshots={gameState.snapshots}
        isBusy={isBusy}
        onClose={() => setIsRewindOpen(false)}
        onRestore={handleRestoreSnapshot}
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
          onStartGroupChat={handleStartGroupChat}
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

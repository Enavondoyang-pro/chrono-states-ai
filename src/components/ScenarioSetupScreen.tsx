import { useState } from "react";
import { formatGameDate } from "../data/jumpForward";
import {
  gamePresets,
  getPlayableCountryLabel,
  type GamePresetId,
} from "../data/presets";
import type { CountryId } from "../types/game";
import "./ScenarioSetupScreen.css";

type ScenarioSetupScreenProps = {
  onStartGame: (presetId: GamePresetId, playerCountryId: CountryId) => void;
  onContinueSavedGame?: () => void;
  hasSavedGame: boolean;
};

export function ScenarioSetupScreen({
  onStartGame,
  onContinueSavedGame,
  hasSavedGame,
}: ScenarioSetupScreenProps) {
  const [selectedPresetId, setSelectedPresetId] =
    useState<GamePresetId>("modern-multipolar-2026");
  const [selectedCountryId, setSelectedCountryId] = useState<CountryId>("russia");

  const selectedPreset =
    gamePresets.find((preset) => preset.id === selectedPresetId) ??
    gamePresets[0];

  function handlePresetChange(presetId: GamePresetId) {
    setSelectedPresetId(presetId);
    const preset =
      gamePresets.find((item) => item.id === presetId) ?? gamePresets[0];
    setSelectedCountryId(preset.defaultPlayerCountryId);
  }

  return (
    <main className="scenario-setup-screen">
      <section className="scenario-setup-card">
        <header className="scenario-setup-header">
          <span>ChronoStates AI</span>
          <h1>Выбор сценария</h1>
          <p>
            Выберите preset и страну, как в Pax Historia. Затем планируйте ход
            через Actions, Chats и Jump Forward.
          </p>
        </header>

        <div className="scenario-setup-grid">
          <section className="scenario-setup-section">
            <h2>Preset</h2>

            <div className="scenario-preset-list">
              {gamePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={
                    selectedPresetId === preset.id
                      ? "scenario-preset-card scenario-preset-card-active"
                      : "scenario-preset-card"
                  }
                  onClick={() => handlePresetChange(preset.id)}
                >
                  <strong>{preset.title}</strong>
                  <span>{preset.description}</span>
                  <em>{formatGameDate(preset.startingDate)}</em>
                </button>
              ))}
            </div>
          </section>

          <section className="scenario-setup-section">
            <h2>Страна игрока</h2>

            <div className="scenario-country-list">
              {selectedPreset.playableCountries.map((countryId) => (
                <button
                  key={countryId}
                  type="button"
                  className={
                    selectedCountryId === countryId
                      ? "scenario-country-button scenario-country-button-active"
                      : "scenario-country-button"
                  }
                  onClick={() => setSelectedCountryId(countryId)}
                >
                  {getPlayableCountryLabel(countryId)}
                </button>
              ))}
            </div>

            <div className="scenario-context">
              <strong>Контекст мира</strong>
              <p>{selectedPreset.worldContext}</p>
            </div>
          </section>
        </div>

        <footer className="scenario-setup-footer">
          {hasSavedGame && onContinueSavedGame && (
            <button type="button" onClick={onContinueSavedGame}>
              Продолжить сохранение
            </button>
          )}

          <button
            type="button"
            className="primary-button"
            onClick={() => onStartGame(selectedPresetId, selectedCountryId)}
          >
            Начать игру
          </button>
        </footer>
      </section>
    </main>
  );
}

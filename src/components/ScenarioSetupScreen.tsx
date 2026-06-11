import { useMemo, useState } from "react";
import { formatGameDate } from "../data/jumpForward";
import {
  getAllPlayablePresets,
  isCustomPresetId,
  loadCustomPresets,
  type CustomGamePreset,
  type PlayablePreset,
} from "../data/customPresets";
import {
  gamePresets,
  getPlayableCountryLabel,
} from "../data/presets";
import { PresetEditorModal } from "./PresetEditorModal";
import type { CountryId, PresetRef } from "../types/game";
import "./ScenarioSetupScreen.css";

type ScenarioSetupScreenProps = {
  onStartGame: (presetId: PresetRef, playerCountryId: CountryId) => void;
  onContinueSavedGame?: () => void;
  hasSavedGame: boolean;
};

export function ScenarioSetupScreen({
  onStartGame,
  onContinueSavedGame,
  hasSavedGame,
}: ScenarioSetupScreenProps) {
  const [presetRefreshKey, setPresetRefreshKey] = useState(0);
  const [selectedPresetId, setSelectedPresetId] = useState<PresetRef>(
    "modern-multipolar-2026"
  );
  const [selectedCountryId, setSelectedCountryId] = useState<CountryId>("russia");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPreset, setEditingPreset] = useState<CustomGamePreset | null>(
    null
  );

  const allPresets = useMemo(
    () => getAllPlayablePresets(gamePresets),
    [presetRefreshKey]
  );

  const selectedPreset =
    allPresets.find((preset) => preset.id === selectedPresetId) ?? allPresets[0]!;

  function handlePresetChange(presetId: PresetRef) {
    setSelectedPresetId(presetId);
    const preset = allPresets.find((item) => item.id === presetId) ?? allPresets[0]!;

    if (!preset.playableCountries.includes(selectedCountryId)) {
      setSelectedCountryId(preset.defaultPlayerCountryId);
    }
  }

  function openCreatePresetEditor() {
    setEditingPreset(null);
    setIsEditorOpen(true);
  }

  function openEditPresetEditor(preset: PlayablePreset) {
    if (!isCustomPresetId(preset.id)) {
      return;
    }

    const customPreset = loadCustomPresets().find((item) => item.id === preset.id);

    if (!customPreset) {
      return;
    }

    setEditingPreset(customPreset);
    setIsEditorOpen(true);
  }

  function handlePresetSaved() {
    setPresetRefreshKey((currentKey) => currentKey + 1);
  }

  return (
    <main className="scenario-setup-screen">
      <section className="scenario-setup-card">
        <header className="scenario-setup-header">
          <span>ChronoStates AI</span>
          <h1>Выбор сценария</h1>
          <p>
            Выберите preset и страну, как в Pax Historia. Можно создать свой
            сценарий и играть за любую из шести core-держав.
          </p>
        </header>

        <div className="scenario-setup-grid">
          <section className="scenario-setup-section">
            <div className="scenario-section-head">
              <h2>Preset</h2>
              <button type="button" onClick={openCreatePresetEditor}>
                + Создать
              </button>
            </div>

            <div className="scenario-preset-list">
              {allPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={
                    selectedPresetId === preset.id
                      ? "scenario-preset-card scenario-preset-card-active"
                      : "scenario-preset-card"
                  }
                  onClick={() => handlePresetChange(preset.id)}
                  onDoubleClick={() => openEditPresetEditor(preset)}
                >
                  <strong>{preset.title}</strong>
                  <span>{preset.description}</span>
                  <em>{formatGameDate(preset.startingDate)}</em>
                  {isCustomPresetId(preset.id) && (
                    <b className="scenario-preset-badge">Custom</b>
                  )}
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

            {isCustomPresetId(selectedPreset.id) && (
              <button
                type="button"
                className="scenario-edit-preset"
                onClick={() => openEditPresetEditor(selectedPreset)}
              >
                Редактировать preset
              </button>
            )}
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

      <PresetEditorModal
        key={editingPreset?.id ?? "new-preset"}
        isOpen={isEditorOpen}
        editingPreset={editingPreset}
        onClose={() => setIsEditorOpen(false)}
        onSaved={handlePresetSaved}
      />
    </main>
  );
}

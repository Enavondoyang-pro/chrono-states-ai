import { useState } from "react";
import { getPlayableCountryLabel } from "../data/presets";
import {
  deleteCustomPreset,
  upsertCustomPreset,
  type CustomGamePreset,
} from "../data/customPresets";
import type { CountryId, CustomPresetId, GameDate, MapGeoId } from "../types/game";
import { PresetBorderMap } from "./PresetBorderMap";
import "./PresetEditorModal.css";

const allCountryIds: CountryId[] = [
  "russia",
  "germany",
  "france",
  "britain",
  "austria",
  "ottoman",
];

type PresetEditorModalProps = {
  isOpen: boolean;
  editingPreset: CustomGamePreset | null;
  onClose: () => void;
  onSaved: () => void;
};

export function PresetEditorModal({
  isOpen,
  editingPreset,
  onClose,
  onSaved,
}: PresetEditorModalProps) {
  const [title, setTitle] = useState(editingPreset?.title ?? "");
  const [description, setDescription] = useState(editingPreset?.description ?? "");
  const [worldContext, setWorldContext] = useState(
    editingPreset?.worldContext ?? ""
  );
  const [openingEventTitle, setOpeningEventTitle] = useState(
    editingPreset?.openingEventTitle ?? "Начало пользовательского сценария"
  );
  const [openingEventText, setOpeningEventText] = useState(
    editingPreset?.openingEventText ?? ""
  );
  const [startingDate, setStartingDate] = useState<GameDate>(
    editingPreset?.startingDate ?? { year: 2026, month: 1, day: 1 }
  );
  const [playableCountries, setPlayableCountries] = useState<CountryId[]>(
    editingPreset?.playableCountries ?? ["russia", "germany", "france"]
  );
  const [defaultPlayerCountryId, setDefaultPlayerCountryId] = useState<CountryId>(
    editingPreset?.defaultPlayerCountryId ?? "russia"
  );
  const [initialMapOwnership, setInitialMapOwnership] = useState<
    Partial<Record<MapGeoId, CountryId>>
  >(editingPreset?.initialMapOwnership ?? {});

  if (!isOpen) {
    return null;
  }

  function toggleCountry(countryId: CountryId) {
    setPlayableCountries((currentCountries) => {
      if (currentCountries.includes(countryId)) {
        const nextCountries = currentCountries.filter((id) => id !== countryId);

        if (nextCountries.length === 0) {
          return currentCountries;
        }

        if (!nextCountries.includes(defaultPlayerCountryId)) {
          setDefaultPlayerCountryId(nextCountries[0]!);
        }

        return nextCountries;
      }

      return [...currentCountries, countryId];
    });
  }

  function handleSave() {
    if (title.trim().length < 3 || worldContext.trim().length < 20) {
      alert("Заполните название и контекст мира (минимум 20 символов).");
      return;
    }

    upsertCustomPreset({
      id: editingPreset?.id,
      title: title.trim(),
      description: description.trim() || "Пользовательский сценарий.",
      worldContext: worldContext.trim(),
      startingDate,
      playableCountries,
      defaultPlayerCountryId,
      openingEventTitle: openingEventTitle.trim() || "Начало сценария",
      openingEventText:
        openingEventText.trim() ||
        "Пользовательский preset активирован. Мир ждёт ваших решений.",
      initialMapOwnership,
    });

    onSaved();
    onClose();
  }

  function handleDelete() {
    if (!editingPreset) {
      return;
    }

    deleteCustomPreset(editingPreset.id);
    onSaved();
    onClose();
  }

  return (
    <div className="preset-editor-overlay" role="dialog" aria-modal="true">
      <section className="preset-editor-modal">
        <header>
          <h2>{editingPreset ? "Редактировать preset" : "Создать preset"}</h2>
          <button type="button" onClick={onClose}>
            ✕
          </button>
        </header>

        <div className="preset-editor-form">
          <label>
            Название
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Мой сценарий 2026"
            />
          </label>

          <label>
            Описание
            <input
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Краткое описание для экрана выбора"
            />
          </label>

          <label>
            Контекст мира
            <textarea
              value={worldContext}
              onChange={(event) => setWorldContext(event.target.value)}
              rows={4}
              placeholder="Опишите стартовую геополитическую ситуацию..."
            />
          </label>

          <div className="preset-editor-row">
            <label>
              Год
              <input
                type="number"
                value={startingDate.year}
                onChange={(event) =>
                  setStartingDate((currentDate) => ({
                    ...currentDate,
                    year: Number(event.target.value),
                  }))
                }
              />
            </label>

            <label>
              Месяц
              <input
                type="number"
                min={1}
                max={12}
                value={startingDate.month}
                onChange={(event) =>
                  setStartingDate((currentDate) => ({
                    ...currentDate,
                    month: Number(event.target.value),
                  }))
                }
              />
            </label>

            <label>
              День
              <input
                type="number"
                min={1}
                max={31}
                value={startingDate.day}
                onChange={(event) =>
                  setStartingDate((currentDate) => ({
                    ...currentDate,
                    day: Number(event.target.value),
                  }))
                }
              />
            </label>
          </div>

          <fieldset>
            <legend>Доступные страны</legend>
            <div className="preset-editor-countries">
              {allCountryIds.map((countryId) => (
                <label key={countryId} className="preset-editor-country">
                  <input
                    type="checkbox"
                    checked={playableCountries.includes(countryId)}
                    onChange={() => toggleCountry(countryId)}
                  />
                  {getPlayableCountryLabel(countryId)}
                </label>
              ))}
            </div>
          </fieldset>

          <label>
            Страна по умолчанию
            <select
              value={defaultPlayerCountryId}
              onChange={(event) =>
                setDefaultPlayerCountryId(event.target.value as CountryId)
              }
            >
              {playableCountries.map((countryId) => (
                <option key={countryId} value={countryId}>
                  {getPlayableCountryLabel(countryId)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Заголовок стартового события
            <input
              value={openingEventTitle}
              onChange={(event) => setOpeningEventTitle(event.target.value)}
            />
          </label>

          <label>
            Текст стартового события
            <textarea
              value={openingEventText}
              onChange={(event) => setOpeningEventText(event.target.value)}
              rows={3}
            />
          </label>

          <PresetBorderMap
            ownership={initialMapOwnership}
            playableCountries={playableCountries}
            onChange={setInitialMapOwnership}
          />
        </div>

        <footer className="preset-editor-footer">
          {editingPreset && (
            <button type="button" className="danger-button" onClick={handleDelete}>
              Удалить
            </button>
          )}

          <button type="button" onClick={onClose}>
            Отмена
          </button>

          <button type="button" className="primary-button" onClick={handleSave}>
            Сохранить preset
          </button>
        </footer>
      </section>
    </div>
  );
}

export function isCustomPreset(
  presetId: string
): presetId is CustomPresetId {
  return presetId.startsWith("custom-");
}

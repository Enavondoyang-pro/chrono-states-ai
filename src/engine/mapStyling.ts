import type {
  CountryId,
  DiplomaticStatus,
  MapGeoId,
  MapModeId,
  WorldCountryProfile,
} from "../types/game";

export type CountryMapStyleParams = {
  mapModeId: MapModeId;
  geoId: MapGeoId;
  coreCountryId: CountryId | null;
  relationToPlayer: number;
  statusToPlayer: DiplomaticStatus;
  profile: WorldCountryProfile;
  isPlayerCountry: boolean;
  isCoreCountry: boolean;
  isSelected: boolean;
  zoom: number;
  isOccupied?: boolean;
  occupyingCountryId?: CountryId | null;
};

export type CountryMapStyle = {
  className: string;
  fill: string;
  stroke: string;
  strokeWidth: number;
  hoverFill: string;
};

export type MapLegendItem = {
  label: string;
  color: string;
  description: string;
};

const coreCountryColors: Record<CountryId, string> = {
  russia: "#86a961",
  germany: "#777873",
  france: "#557fb9",
  britain: "#b65d5b",
  austria: "#bf9557",
  ottoman: "#a95b49",
};

export function getCountryMapStyle(
  params: CountryMapStyleParams
): CountryMapStyle {
  return {
    className: getCountryClassName(params),
    fill: getCountryFill(params),
    stroke: params.isSelected ? "#ffffff" : getCountryStroke(params),
    strokeWidth: params.isSelected
      ? 1.8 / params.zoom
      : getCountryStrokeWidth(params),
    hoverFill: "#d6b15d",
  };
}

export function getMapLegendItems(mapModeId: MapModeId): MapLegendItem[] {
  if (mapModeId === "political") {
    return [
      {
        label: "Игрок",
        color: "#f1d46b",
        description: "Страна игрока и главный центр управления.",
      },
      {
        label: "Война",
        color: "#7f1d1d",
        description: "Открытый вооружённый конфликт.",
      },
      {
        label: "Оккупация",
        color: "#c45c5c",
        description: "Территория под контролем другой державы.",
      },
      {
        label: "Core",
        color: "#557fb9",
        description: "Старые игровые державы с полной локальной логикой.",
      },
      {
        label: "Мир",
        color: "#2f485f",
        description: "Активные страны карты с базовым профилем.",
      },
    ];
  }

  if (mapModeId === "diplomacy") {
    return [
      { label: "Союз", color: "#3fa35b", description: "70+ отношения." },
      { label: "Дружба", color: "#5d8f55", description: "25+ отношения." },
      { label: "Нейтрал", color: "#4b5c6f", description: "Нейтральный фон." },
      { label: "Напряжение", color: "#b88634", description: "Негативная зона." },
      { label: "Вражда", color: "#9f3d3d", description: "Высокая враждебность." },
    ];
  }

  if (mapModeId === "tension") {
    return [
      { label: "Низкая", color: "#2f6352", description: "Спокойные отношения." },
      { label: "Средняя", color: "#8f7137", description: "Нарастающее давление." },
      { label: "Высокая", color: "#9f3d3d", description: "Враждебность." },
      { label: "Война", color: "#7f1d1d", description: "Военный конфликт." },
    ];
  }

  if (mapModeId === "economy") {
    return getScaleLegend("#183827", "#69d089", "Экономика");
  }

  if (mapModeId === "industry") {
    return getScaleLegend("#26324a", "#8ea8ff", "Промышленность");
  }

  if (mapModeId === "military") {
    return getScaleLegend("#3b1e1c", "#df705c", "Армия");
  }

  if (mapModeId === "population") {
    return getScaleLegend("#2d2446", "#c49cff", "Население");
  }

  return getScaleLegend("#3b2e16", "#f1d46b", "Стабильность");
}

function getCountryFill(params: CountryMapStyleParams): string {
  if (params.isOccupied && params.occupyingCountryId) {
    const occupierColor = coreCountryColors[params.occupyingCountryId];

    return `${occupierColor}cc`;
  }

  if (params.isPlayerCountry) {
    return "#f1d46b";
  }

  if (params.statusToPlayer === "war") {
    return "#7f1d1d";
  }

  if (params.mapModeId === "diplomacy") {
    return getRelationFill(params.relationToPlayer);
  }

  if (params.mapModeId === "economy") {
    return getScoreFill(params.profile.economy, 145, 44, 18);
  }

  if (params.mapModeId === "industry") {
    return getScoreFill(params.profile.industry, 225, 52, 19);
  }

  if (params.mapModeId === "military") {
    return getScoreFill(params.profile.army, 8, 62, 18);
  }

  if (params.mapModeId === "population") {
    return getScoreFill(getPopulationScore(params.profile.population), 265, 54, 18);
  }

  if (params.mapModeId === "stability") {
    return getScoreFill(params.profile.stability, 46, 60, 18);
  }

  if (params.mapModeId === "tension") {
    return getTensionFill(params);
  }

  if (params.coreCountryId && params.isCoreCountry) {
    return coreCountryColors[params.coreCountryId];
  }

  if (params.statusToPlayer !== "neutral") {
    return getStatusFill(params.statusToPlayer);
  }

  return getNeutralCountryFill(params.geoId);
}

function getCountryStroke(params: CountryMapStyleParams): string {
  if (params.isOccupied) {
    return "#ff6b6b";
  }

  if (params.statusToPlayer === "war") {
    return "#ff4b4b";
  }

  if (params.isPlayerCountry) {
    return "#f1d46b";
  }

  if (params.statusToPlayer === "hostile") {
    return "rgba(255, 111, 111, 0.72)";
  }

  if (params.statusToPlayer === "tense") {
    return "rgba(232, 199, 121, 0.72)";
  }

  if (
    params.statusToPlayer === "ally" ||
    params.statusToPlayer === "friendly"
  ) {
    return "rgba(124, 217, 113, 0.62)";
  }

  if (params.isCoreCountry) {
    return "rgba(255, 226, 157, 0.75)";
  }

  return "rgba(92, 119, 145, 0.68)";
}

function getCountryStrokeWidth(params: CountryMapStyleParams): number {
  if (params.statusToPlayer === "war") {
    return 1.8 / params.zoom;
  }

  if (params.isCoreCountry) {
    return 0.9 / params.zoom;
  }

  return 0.5 / params.zoom;
}

function getCountryClassName(params: CountryMapStyleParams): string {
  const classNames = ["world-country"];

  if (params.isCoreCountry) {
    classNames.push("world-country-known");
  }

  if (params.isPlayerCountry) {
    classNames.push("world-country-player");
  }

  if (params.statusToPlayer === "war") {
    classNames.push("world-country-war");
  }

  if (params.isOccupied) {
    classNames.push("world-country-occupied");
  }

  if (params.isSelected) {
    classNames.push("world-country-selected");
  }

  return classNames.join(" ");
}

function getRelationFill(relation: number): string {
  if (relation >= 70) return "#3fa35b";
  if (relation >= 25) return "#5d8f55";
  if (relation > -15) return "#4b5c6f";
  if (relation > -40) return "#b88634";

  return "#9f3d3d";
}

function getTensionFill(params: CountryMapStyleParams): string {
  if (params.statusToPlayer === "war") {
    return "#7f1d1d";
  }

  const tension = getTensionScore(params);

  if (tension >= 76) return "#9f3d3d";
  if (tension >= 48) return "#b88634";
  if (tension >= 22) return "#6b7051";

  return "#2f6352";
}

function getTensionScore(params: CountryMapStyleParams): number {
  if (params.statusToPlayer === "war") return 100;
  if (params.statusToPlayer === "hostile") return 82;
  if (params.statusToPlayer === "tense") return 56;
  if (params.statusToPlayer === "friendly") return 14;
  if (params.statusToPlayer === "ally") return 4;

  return clamp(-params.relationToPlayer + 18, 0, 100);
}

function getStatusFill(status: DiplomaticStatus): string {
  if (status === "ally" || status === "friendly") return "#4f7d55";
  if (status === "tense") return "#8f7137";
  if (status === "hostile") return "#7d3f3f";
  if (status === "war") return "#7f1d1d";

  return "#425469";
}

function getScoreFill(score: number, hue: number, saturation: number, base: number): string {
  const safeScore = clamp(score, 0, 100);
  const lightness = base + safeScore * 0.36;

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

function getPopulationScore(populationInMillions: number): number {
  const safePopulation = Math.max(1, populationInMillions);

  return clamp(Math.round(Math.log10(safePopulation + 1) * 42), 5, 100);
}

function getNeutralCountryFill(geoId: MapGeoId): string {
  const numericId = Number(geoId);
  const hue = 205 + (numericId % 30);
  const lightness = 22 + (numericId % 11);

  return `hsl(${hue}, 28%, ${lightness}%)`;
}

function getScaleLegend(
  lowColor: string,
  highColor: string,
  label: string
): MapLegendItem[] {
  return [
    {
      label: `${label}: низко`,
      color: lowColor,
      description: "Слабый показатель по текущему режиму.",
    },
    {
      label: `${label}: высоко`,
      color: highColor,
      description: "Сильный показатель по текущему режиму.",
    },
  ];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

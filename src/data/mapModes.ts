import type { ActionLensId, MapModeId } from "../types/game";

export type MapModeDefinition = {
  id: MapModeId;
  title: string;
  shortTitle: string;
  description: string;
  legendTitle: string;
  layerHint: string;
};

export type ActionLensDefinition = {
  id: ActionLensId;
  title: string;
  shortTitle: string;
  description: string;
  legendTitle: string;
  layerHint: string;
  getPlaceholder: (targetName: string) => string;
  suggestedActions: (targetName: string) => string[];
};

export const mapModes: MapModeDefinition[] = [
  {
    id: "political",
    title: "Политика",
    shortTitle: "Политика",
    description: "Политический слой: игрок, война, ключевые державы и остальной активный мир.",
    legendTitle: "Политический статус",
    layerHint: "Базовый режим для выбора стран и оценки общей геополитической картины.",
  },
  {
    id: "diplomacy",
    title: "Дипломатия",
    shortTitle: "Дипломатия",
    description: "Отношение стран к игроку и текущий дипломатический статус.",
    legendTitle: "Отношения к игроку",
    layerHint: "Используй для поиска союзников, напряжённых зон и дипломатических целей.",
  },
  {
    id: "economy",
    title: "Экономика",
    shortTitle: "Экономика",
    description: "Сравнение экономического потенциала стран.",
    legendTitle: "Экономический потенциал",
    layerHint: "Подсвечивает богатые и слабые экономики для санкций, торговли и инвестиций.",
  },
  {
    id: "industry",
    title: "Промышленность",
    shortTitle: "Промышленность",
    description: "Производственная и индустриальная база стран.",
    legendTitle: "Промышленная база",
    layerHint: "Помогает оценивать военное производство, инфраструктуру и долгую мощь.",
  },
  {
    id: "military",
    title: "Армия",
    shortTitle: "Армия",
    description: "Армия, оборона и силовой потенциал.",
    legendTitle: "Военный потенциал",
    layerHint: "Подходит для планирования давления, обороны и оценки угроз.",
  },
  {
    id: "population",
    title: "Население",
    shortTitle: "Население",
    description: "Демографический вес стран.",
    legendTitle: "Демография",
    layerHint: "Показывает людской ресурс и масштаб внутреннего рынка.",
  },
  {
    id: "stability",
    title: "Стабильность",
    shortTitle: "Стабильность",
    description: "Внутренний порядок и устойчивость государства.",
    legendTitle: "Внутренняя стабильность",
    layerHint: "Нужен для поиска слабых государств, кризисов и целей внутренней политики.",
  },
  {
    id: "tension",
    title: "Напряжённость",
    shortTitle: "Напряжённость",
    description: "Враждебность, риск эскалации и состояние войны.",
    legendTitle: "Геополитические риски",
    layerHint: "Быстро показывает, где ситуация может сорваться в конфликт.",
  },
];

export const actionLenses: ActionLensDefinition[] = [
  {
    id: "general",
    title: "Общее",
    shortTitle: "Общее",
    description: "Свободная стратегическая команда.",
    legendTitle: "Общая линза",
    layerHint: "Для комплексных приказов, которые затрагивают несколько систем сразу.",
    getPlaceholder: (targetName) =>
      `Например: оценить ситуацию вокруг ${targetName} и подготовить комплексный государственный приказ...`,
    suggestedActions: (targetName) => [
      `Провести стратегическую оценку отношений с ${targetName}.`,
      "Сформировать комплексный план укрепления государства на следующий квартал.",
      "Снизить риски эскалации и укрепить дипломатические каналы.",
    ],
  },
  {
    id: "diplomatic",
    title: "Дипломатия",
    shortTitle: "Дипломатия",
    description: "Переговоры, союзы, деэскалация и дипломатическое давление.",
    legendTitle: "Дипломатическая линза",
    layerHint: "Для приказов о переговорах, отношениях, союзах и международном давлении.",
    getPlaceholder: (targetName) =>
      `Например: начать дипломатические переговоры с ${targetName} и предложить пакет деэскалации...`,
    suggestedActions: (targetName) => [
      `Начать дипломатические переговоры с ${targetName}.`,
      `Предложить ${targetName} ограниченное соглашение о снижении напряжённости.`,
      `Открыть канал консультаций с ${targetName} по региональной безопасности.`,
    ],
  },
  {
    id: "military",
    title: "Военная",
    shortTitle: "Военная",
    description: "Мобилизация, оборона, демонстрация силы и война.",
    legendTitle: "Военная линза",
    layerHint: "Для действий армии, оборонительных мер и контролируемой эскалации.",
    getPlaceholder: (targetName) =>
      `Например: усилить военное присутствие у границ ${targetName} и подготовить оборону ключевых направлений...`,
    suggestedActions: (targetName) => [
      "Провести модернизацию армии и усилить оборону ключевых направлений.",
      `Усилить военное давление на ${targetName} без немедленной эскалации.`,
      `Объявить войну ${targetName} и начать подготовку армии.`,
    ],
  },
  {
    id: "economic",
    title: "Экономика",
    shortTitle: "Экономика",
    description: "Инвестиции, санкции, торговля и промышленное развитие.",
    legendTitle: "Экономическая линза",
    layerHint: "Для приказов про бюджет, производство, санкции, торговлю и развитие.",
    getPlaceholder: (targetName) =>
      `Например: оказать экономическое давление на ${targetName} через торговые ограничения...`,
    suggestedActions: (targetName) => [
      `Оказать экономическое давление на ${targetName}.`,
      "Расширить промышленное производство и инвестировать в технологический сектор.",
      "Перенаправить бюджет в инфраструктуру и критическую промышленность.",
    ],
  },
  {
    id: "internal",
    title: "Внутренняя политика",
    shortTitle: "Внутренняя политика",
    description: "Реформы, стабильность, общественный порядок и институты.",
    legendTitle: "Внутренняя линза",
    layerHint: "Для реформ, стабильности, коррупции, институтов и общества.",
    getPlaceholder: () =>
      "Например: провести внутренние реформы для повышения стабильности и снижения коррупции...",
    suggestedActions: () => [
      "Провести внутренние реформы для повышения стабильности.",
      "Усилить антикоррупционный контроль и эффективность институтов.",
      "Инвестировать в образование, здравоохранение и общественную устойчивость.",
    ],
  },
];

export function getMapModeDefinition(id: MapModeId): MapModeDefinition {
  return mapModes.find((mode) => mode.id === id) ?? mapModes[0];
}

export function getActionLensDefinition(
  id: ActionLensId
): ActionLensDefinition {
  return actionLenses.find((lens) => lens.id === id) ?? actionLenses[0];
}

export function getActionLensPlaceholder(
  id: ActionLensId,
  targetName: string
): string {
  return getActionLensDefinition(id).getPlaceholder(targetName);
}

export function getActionLensSuggestions(
  id: ActionLensId,
  targetName: string
): string[] {
  return getActionLensDefinition(id).suggestedActions(targetName);
}

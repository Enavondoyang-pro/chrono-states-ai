import type { Country, GameEvent } from "../types/game";

export const initialCountries: Country[] = [
  {
    id: "russia",
    name: "Россия",
    shortName: "Россия",
    government: "Федеративная республика",
    leader: "Современное руководство",
    mapClassName: "map-country-russia",

    stability: 62,
    economy: 55,
    army: 78,
    diplomacy: 50,
    industry: 52,
    population: 146,

    relationToPlayer: 100,
    statusToPlayer: "player",
  },
  {
    id: "germany",
    name: "Германия",
    shortName: "Германия",
    government: "Парламентская республика",
    leader: "Современное руководство",
    mapClassName: "map-country-germany",

    stability: 78,
    economy: 88,
    army: 62,
    diplomacy: 72,
    industry: 84,
    population: 84,

    relationToPlayer: -20,
    statusToPlayer: "tense",
  },
  {
    id: "france",
    name: "Франция",
    shortName: "Франция",
    government: "Смешанная республика",
    leader: "Современное руководство",
    mapClassName: "map-country-france",

    stability: 68,
    economy: 78,
    army: 70,
    diplomacy: 76,
    industry: 70,
    population: 68,

    relationToPlayer: 20,
    statusToPlayer: "neutral",
  },
  {
    id: "britain",
    name: "Великобритания",
    shortName: "Британия",
    government: "Парламентская монархия",
    leader: "Современное руководство",
    mapClassName: "map-country-britain",

    stability: 74,
    economy: 82,
    army: 68,
    diplomacy: 82,
    industry: 72,
    population: 67,

    relationToPlayer: 5,
    statusToPlayer: "neutral",
  },
  {
    id: "austria",
    name: "Австрия",
    shortName: "Австрия",
    government: "Федеративная республика",
    leader: "Современное руководство",
    mapClassName: "map-country-austria",

    stability: 80,
    economy: 68,
    army: 34,
    diplomacy: 62,
    industry: 66,
    population: 9,

    relationToPlayer: -5,
    statusToPlayer: "neutral",
  },
  {
    id: "ottoman",
    name: "Турция",
    shortName: "Турция",
    government: "Президентская республика",
    leader: "Современное руководство",
    mapClassName: "map-country-ottoman",

    stability: 56,
    economy: 64,
    army: 76,
    diplomacy: 56,
    industry: 62,
    population: 85,

    relationToPlayer: -35,
    statusToPlayer: "hostile",
  },
];

export const initialEvents: GameEvent[] = [
  {
    id: "start-1",
    turn: 1,
    title: "Начало современного сценария",
    text: "Мир находится в состоянии сложного многополярного равновесия. Экономика, дипломатия, ресурсы и военная мощь связаны между собой.",
    tone: "neutral",
  },
  {
    id: "start-2",
    turn: 1,
    title: "Совет безопасности",
    text: "Ваше руководство ожидает первого стратегического решения.",
    tone: "good",
  },
];
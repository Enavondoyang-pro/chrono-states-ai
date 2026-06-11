import type { GamePresetId } from "../data/presets";

export type { GamePresetId };

export type CustomPresetId = `custom-${string}`;

export type PresetRef = GamePresetId | CustomPresetId;

export type CountryId =
  | "russia"
  | "germany"
  | "france"
  | "britain"
  | "austria"
  | "ottoman";

export type MapGeoId = string;

export type MapModeId =
  | "political"
  | "diplomacy"
  | "economy"
  | "industry"
  | "military"
  | "population"
  | "stability"
  | "tension";

export type ActionLensId =
  | "general"
  | "diplomatic"
  | "military"
  | "economic"
  | "internal";

export type ActionCategory =
  | "military"
  | "economy"
  | "diplomacy"
  | "internal"
  | "general";

export type EventTone = "neutral" | "good" | "warning" | "danger";

export type DiplomaticStatus =
  | "player"
  | "ally"
  | "friendly"
  | "neutral"
  | "tense"
  | "hostile"
  | "war";

export type WorldRegion =
  | "europe"
  | "asia"
  | "africa"
  | "north-america"
  | "south-america"
  | "oceania"
  | "polar"
  | "unknown";

export type WorldCountryRole =
  | "great-power"
  | "regional-power"
  | "minor-state"
  | "small-state";

export type RealWorldDataSource = "world-bank" | "generated-fallback";

export type WorldCountryMapProfile = {
  geoId: MapGeoId;
  iso3: string | null;
  displayName: string;
  normalizedName: string;
  coreCountryId: CountryId | null;
  isCoreCountry: boolean;
  region: WorldRegion;
};

export type WorldCountryProfile = {
  geoId: MapGeoId;
  name: string;
  coordinates: [number, number];
  region: WorldRegion;
  role: WorldCountryRole;

  population: number;
  economy: number;
  army: number;
  industry: number;
  stability: number;
  diplomacy: number;

  dataSource: RealWorldDataSource;
  isGeneratedProfile: boolean;

  realPopulationTotal: number | null;
  realPopulationYear: number | null;

  realGdpCurrentUsd: number | null;
  realGdpYear: number | null;

  realIndustryShareOfGdp: number | null;
  realIndustryYear: number | null;

  realMilitaryExpenditureUsd: number | null;
  realMilitaryExpenditureYear: number | null;

  realArmedForcesPersonnel: number | null;
  realArmedForcesPersonnelYear: number | null;
};

export type Country = {
  id: CountryId;
  name: string;
  shortName: string;
  government: string;
  leader: string;
  mapClassName: string;

  stability: number;
  economy: number;
  army: number;
  diplomacy: number;
  industry: number;
  population: number;

  relationToPlayer: number;
  statusToPlayer: DiplomaticStatus;
};

export type WorldCountryDynamicState = {
  geoId: MapGeoId;
  relationToPlayer: number;
  statusToPlayer: DiplomaticStatus;
  lastActionTurn: number | null;
};

export type GameEvent = {
  id: string;
  turn: number;
  title: string;
  text: string;
  tone: EventTone;
};

export type AiCommandSource = "lm-studio" | "local-rules";

export type AiWorldDirectorSource = "lm-studio" | "local-rules";

export type AiDiagnosticsEntry<TSource extends string> = {
  turn: number;
  source: TSource;
  fallbackReason: string | null;
};

export type AiDiagnostics = {
  lastCommand: AiDiagnosticsEntry<AiCommandSource> | null;
  lastWorldDirector: AiDiagnosticsEntry<AiWorldDirectorSource> | null;
};

export type TurnHistoryRelationChange = {
  targetName: string;
  delta: number;
  reason: string;
};

export type TurnHistoryEntry = {
  id: string;
  turn: number;
  year: number;
  playerAction: string;
  commandType: string;
  commandSource: AiCommandSource;
  commandFallbackReason?: string | null;
  targetName: string | null;
  worldDirectorSource: AiWorldDirectorSource;
  worldDirectorFallbackReason?: string | null;
  worldDirectorSummary: string;
  eventTitles: string[];
  relationChanges: TurnHistoryRelationChange[];
};

export type GameDate = {
  year: number;
  month: number;
  day: number;
};

export type JumpForwardDuration =
  | "1week"
  | "2weeks"
  | "1month"
  | "3months"
  | "6months"
  | "1year";

export type PendingAction = {
  id: string;
  text: string;
  lensId: ActionLensId;
  targetGeoId: MapGeoId | null;
  targetCountryId: CountryId | null;
  targetName: string | null;
  queuedAtTurn: number;
  createdAt: number;
};

export type ChatMessageRole = "player" | "nation" | "advisor";

export type ChatMessage = {
  id: string;
  role: ChatMessageRole;
  authorName: string;
  content: string;
  turn: number;
  createdAt: number;
};

export type DiplomaticChatThread = {
  id: string;
  targetGeoId: MapGeoId | null;
  targetCountryId: CountryId | null;
  targetName: string;
  participantNames: string[];
  isGroup: boolean;
  messages: ChatMessage[];
  lastActivityTurn: number;
};

export type AdvisorMessage = {
  id: string;
  role: "player" | "advisor";
  content: string;
  turn: number;
  createdAt: number;
};

export type GameSnapshot = {
  id: string;
  label: string;
  turn: number;
  date: GameDate;
  savedAt: number;
  state: Omit<GameState, "snapshots">;
};

export type GameState = {
  turn: number;
  year: number;
  date: GameDate;
  presetId: PresetRef;
  playerCountryId: CountryId;
  countries: Country[];
  worldDiplomacy: Record<MapGeoId, WorldCountryDynamicState>;
  mapOwnership: Partial<Record<MapGeoId, CountryId>>;
  pendingActions: PendingAction[];
  diplomaticChats: DiplomaticChatThread[];
  activeChatId: string | null;
  advisorMessages: AdvisorMessage[];
  aiDiagnostics: AiDiagnostics;
  turnHistory: TurnHistoryEntry[];
  events: GameEvent[];
  snapshots: GameSnapshot[];
};

export type MapCountrySelection = {
  geoId: MapGeoId;
  iso3: string | null;
  name: string;
  actionTargetName: string;
  linkedCountryId: CountryId | null;
  isCoreCountry: boolean;
  isPlayable: boolean;
  relationToPlayer: number;
  statusToPlayer: DiplomaticStatus;
  profile: WorldCountryProfile;
};

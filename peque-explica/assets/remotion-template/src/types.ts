import type { Caption } from "@remotion/captions";

export type AgeBand = "5-7" | "8-10" | "11-13";
export type SceneType = "hook" | "analogy" | "steps" | "funfact" | "outro";
export type MascotExpression = "curious" | "happy" | "pointing" | "celebrating";

export type ThemeId = "sky" | "space" | "nature" | "ocean" | "lab" | "pitch";
export type MascotId = "michigol" | "none" | (string & {});
export type MascotSide = "left" | "right";
export type NarrativeArchetype =
  | "detective"
  | "myth-buster"
  | "what-if"
  | "origin-story"
  | "how-it-works";

export type IconName =
  | "soccer-ball"
  | "star"
  | "bolt"
  | "rocket"
  | "planet"
  | "volcano"
  | "flame"
  | "leaf"
  | "water"
  | "atom"
  | "lightbulb"
  | "magnifying-glass"
  | "heart"
  | "book"
  | "gear"
  | "trophy"
  | "compass"
  | "dino"
  | "sparkles"
  | "question"
  | "check"
  | "warning";

export type WordCaption = Caption;

export interface SceneCardItem {
  title: string;
  detail?: string;
  icon?: IconName;
  badge?: string;
  accent?: string;
}

export interface SceneStepItem {
  title: string;
  detail?: string;
  badge?: string;
  icon?: IconName;
  highlight?: string;
}

export interface SceneVisualData {
  // Generic topic-agnostic visual fields
  layout?: "auto" | "cards" | "spotlight" | "steps" | "compare" | "groups";
  badge?: string;
  headline?: string;
  subline?: string;
  heroIcon?: IconName;
  icon?: IconName;
  customComponent?: string;
  cards?: SceneCardItem[];
  steps?: SceneStepItem[];
  leftTitle?: string;
  leftValue?: string;
  leftFormula?: string;
  leftDetail?: string;
  leftIcon?: IconName;
  rightTitle?: string;
  rightValue?: string;
  rightFormula?: string;
  rightDetail?: string;
  rightIcon?: IconName;
  connector?: string;
  factStat?: string;
  factDetail?: string;
  compareA?: string;
  compareB?: string;
  compareAIcon?: IconName;
  compareBIcon?: IconName;
  chips?: string[];
  takeaway?: string;
  challengePrompt?: string;
  challengeHint?: string;
  challengeFormula?: string;
  challengeOptions?: string[];
  showBallArrays?: boolean;

  // Backward-compatible math/grouping fields
  groups?: number;
  itemsPerGroup?: number;
  groupLabel?: string;
  itemLabel?: string;
  equation?: string;
  commutativeA?: string;
  commutativeB?: string;
  challengeGroups?: number;
  challengePerGroup?: number;
}

export interface SceneManifest {
  id: string;
  type: SceneType;
  title: string;
  narration: string;
  mascotExpression: MascotExpression;
  mascotSide?: MascotSide;
  layoutVariant?: number;
  audioFile: string;
  audioDurationMs: number;
  leadInFrames: number;
  startFrame: number;
  durationInFrames: number;
  visual: SceneVisualData;
  captions: WordCaption[];
}

export interface VideoManifest {
  topic: string;
  slug: string;
  ageBand: AgeBand;
  voice: string;
  rate: string;
  fps: number;
  width: number;
  height: number;
  totalDurationInFrames: number;
  totalDurationSec: number;
  seed?: number;
  theme?: ThemeId;
  mascot?: MascotId;
  archetype?: NarrativeArchetype;
  scenes: SceneManifest[];
  captions: WordCaption[];
}

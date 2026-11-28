import type { Caption } from "@remotion/captions";

export type AgeBand = "5-7" | "8-10" | "11-13";
export type SceneType = "hook" | "analogy" | "steps" | "funfact" | "outro";
export type MascotExpression = "curious" | "happy" | "pointing" | "celebrating";

export type WordCaption = Caption;

export interface SceneVisualData {
  badge?: string;
  headline?: string;
  subline?: string;
  leftTitle?: string;
  leftFormula?: string;
  leftDetail?: string;
  rightTitle?: string;
  rightFormula?: string;
  rightDetail?: string;
  groups?: number;
  itemsPerGroup?: number;
  groupLabel?: string;
  itemLabel?: string;
  equation?: string;
  commutativeA?: string;
  commutativeB?: string;
  challengeFormula?: string;
  challengePrompt?: string;
  challengeGroups?: number;
  challengePerGroup?: number;
  takeaway?: string;
}

export interface SceneManifest {
  id: string;
  type: SceneType;
  title: string;
  narration: string;
  mascotExpression: MascotExpression;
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
  scenes: SceneManifest[];
  captions: WordCaption[];
}

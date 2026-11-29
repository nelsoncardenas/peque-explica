import type { MascotSide, ThemeId, VideoManifest } from "../types";

const GENERAL_THEMES: readonly ThemeId[] = ["sky", "space", "nature", "ocean", "lab"];

/**
 * Pure FNV-1a 32-bit unsigned string hash (matches scripts/generate_audio.py).
 */
export function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

/**
 * Pure Mulberry32 deterministic PRNG returning values in [0, 1).
 */
export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickFrom<T>(items: readonly T[], rng: () => number): T {
  const idx = Math.floor(rng() * items.length) % items.length;
  return items[idx];
}

export function resolveVideoSeed(manifest: Pick<VideoManifest, "seed" | "slug">): number {
  if (typeof manifest.seed === "number" && Number.isFinite(manifest.seed)) {
    return Math.abs(Math.trunc(manifest.seed)) >>> 0;
  }
  return hashString(manifest.slug || "peque-explica");
}

export function resolveVideoTheme(
  manifest: Pick<VideoManifest, "theme" | "seed" | "slug">
): ThemeId {
  if (manifest.theme) {
    return manifest.theme;
  }
  const seed = resolveVideoSeed(manifest);
  const rng = createSeededRng(seed ^ 0x51f15e1d);
  return pickFrom(GENERAL_THEMES, rng);
}

export interface SceneVariation {
  variant: 0 | 1;
  mascotSide: MascotSide;
  accentIndex: number;
  badgeAlign: "flex-start" | "center";
  springPreset: "bouncy" | "snappy" | "gentle";
}

export function deriveSceneVariation(seed: number, sceneIndex: number): SceneVariation {
  const rng = createSeededRng((seed ^ Math.imul(sceneIndex + 1, 0x9e3779b1)) >>> 0);
  const variant: 0 | 1 = rng() < 0.5 ? 0 : 1;
  const startOnRight = ((seed >>> 0) % 2) === 0;
  const mascotSide: MascotSide =
    (sceneIndex % 2 === 0) === startOnRight ? "right" : "left";
  const accentIndex = Math.floor(rng() * 4) % 4;
  const badgeAlign: "flex-start" | "center" = rng() < 0.72 ? "flex-start" : "center";
  const springPreset = pickFrom(["bouncy", "snappy", "gentle"] as const, rng);

  return {
    variant,
    mascotSide,
    accentIndex,
    badgeAlign,
    springPreset,
  };
}

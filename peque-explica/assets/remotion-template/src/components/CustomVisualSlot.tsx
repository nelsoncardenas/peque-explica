import React from "react";
import type { ThemePalette } from "../theme";
import type { SceneManifest } from "../types";

export interface CustomVisualProps {
  scene: SceneManifest;
  palette: ThemePalette;
  seed: number;
}

/**
 * Optional escape hatch for bespoke Kurzgesagt-lite React/SVG illustrations.
 * Register a component here and reference its key in `scene.visual.customComponent`.
 */
export const CUSTOM_VISUALS: Record<string, React.FC<CustomVisualProps>> = {};

export function renderCustomVisual(
  scene: SceneManifest,
  palette: ThemePalette,
  seed: number
): React.ReactNode | null {
  const key = scene.visual.customComponent;
  if (!key) {
    return null;
  }
  const Comp = CUSTOM_VISUALS[key];
  if (!Comp) {
    return null;
  }
  return <Comp scene={scene} palette={palette} seed={seed} />;
}

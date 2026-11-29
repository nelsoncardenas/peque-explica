import React from "react";
import type { MascotExpression, MascotId, ThemeId } from "../types";
import { MichiGol } from "./MichiGol";

export interface MascotProps {
  id?: MascotId;
  expression: MascotExpression;
  scale?: number;
  flipX?: boolean;
  theme?: ThemeId;
}

/**
 * Register custom SVG mascots here so any video can swap characters in one file.
 * Example: CUSTOM_MASCOTS["astrobot"] = AstroBotComponent;
 */
export const CUSTOM_MASCOTS: Record<string, React.FC<Omit<MascotProps, "id">>> = {};

export const Mascot: React.FC<MascotProps> = ({
  id = "michigol",
  expression,
  scale = 1,
  flipX = false,
  theme = "sky",
}) => {
  if (id === "none") {
    return null;
  }

  const Custom = CUSTOM_MASCOTS[id];
  if (Custom) {
    return <Custom expression={expression} scale={scale} flipX={flipX} theme={theme} />;
  }

  return (
    <MichiGol
      expression={expression}
      scale={scale}
      flipX={flipX}
      showBall={theme === "pitch"}
    />
  );
};

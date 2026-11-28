import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MichiGol } from "../components/MichiGol";
import { SceneWrapper } from "../components/SceneWrapper";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT, SNAPPY_SPRING } from "../theme";
import type { SceneManifest } from "../types";

export const AnalogyStage: React.FC<{ scene: SceneManifest }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;

  const leftEnter = spring({ frame: Math.max(0, frame - 8), fps, config: SNAPPY_SPRING });
  const arrowEnter = spring({ frame: Math.max(0, frame - 24), fps, config: BOUNCY_SPRING });
  const rightEnter = spring({ frame: Math.max(0, frame - 32), fps, config: BOUNCY_SPRING });

  return (
    <SceneWrapper
      badge={v.badge ?? "ANALOGÍA"}
      badgeColor={COLORS.blueBadge}
      durationInFrames={scene.durationInFrames}
    >
      <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 36 }}>
        {/* Mascot on left pointing right */}
        <div style={{ width: 320, display: "flex", justifyContent: "center" }}>
          <MichiGol expression={scene.mascotExpression} scale={1.04} />
        </div>

        {/* Split comparison cards */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 54,
              color: COLORS.navy,
              textShadow: "0 3px 0 rgba(255,255,255,0.8)",
            }}
          >
            {v.headline ?? scene.title}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* Left: Long addition */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.cream,
                border: `5px solid ${COLORS.navy}`,
                borderRadius: 32,
                padding: "32px 28px",
                boxShadow: "0 12px 0 #13293D",
                transform: `scale(${leftEnter})`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 30,
                  color: COLORS.coral,
                  marginBottom: 14,
                }}
              >
                {v.leftTitle ?? "Camino largo"}
              </div>
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 64,
                  color: COLORS.navy,
                  marginBottom: 12,
                }}
              >
                {v.leftFormula ?? "3 + 3 + 3 + 3"}
              </div>
              <div
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 700,
                  fontSize: 26,
                  color: COLORS.navySoft,
                }}
              >
                {v.leftDetail ?? "Paso por paso..."}
              </div>
            </div>

            {/* Turbo Arrow */}
            <div
              style={{
                transform: `scale(${arrowEnter})`,
                fontFamily: DISPLAY_FONT,
                fontWeight: 700,
                fontSize: 68,
                color: COLORS.gold,
                WebkitTextStroke: `4px ${COLORS.navy}`,
              }}
            >
              ➜
            </div>

            {/* Right: Multiplication shortcut */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFF6D6",
                border: `6px solid ${COLORS.navy}`,
                borderRadius: 32,
                padding: "32px 28px",
                boxShadow: "0 12px 0 #13293D",
                transform: `scale(${rightEnter})`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 30,
                  color: COLORS.pitchDark,
                  marginBottom: 14,
                }}
              >
                {v.rightTitle ?? "Atajo turbo"}
              </div>
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 82,
                  color: COLORS.orange,
                  WebkitTextStroke: `2.5px ${COLORS.navy}`,
                  marginBottom: 12,
                }}
              >
                {v.rightFormula ?? "4 × 3"}
              </div>
              <div
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 800,
                  fontSize: 26,
                  color: COLORS.navy,
                }}
              >
                {v.rightDetail ?? "¡Más rápido y claro!"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

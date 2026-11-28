import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MichiGol } from "../components/MichiGol";
import { SceneWrapper } from "../components/SceneWrapper";
import { SoccerBall } from "../components/SoccerBall";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import type { SceneManifest } from "../types";

export const HookQuestion: React.FC<{ scene: SceneManifest }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;
  const groups = v.groups ?? 4;
  const itemsPerGroup = v.itemsPerGroup ?? 3;

  const cardPop = spring({ frame: Math.max(0, frame - 6), fps, config: BOUNCY_SPRING });

  return (
    <SceneWrapper
      badge={v.badge ?? "PREGUNTA CLAVE"}
      badgeColor={COLORS.orange}
      durationInFrames={scene.durationInFrames}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 44 }}>
        {/* Main question & visual preview */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.cream,
            border: `6px solid ${COLORS.navy}`,
            borderRadius: 36,
            padding: "42px 48px",
            boxShadow: "0 14px 0 #13293D",
            transform: `scale(${0.92 + cardPop * 0.08})`,
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 68,
              lineHeight: 1.08,
              color: COLORS.navy,
              marginBottom: 18,
            }}
          >
            {v.headline ?? scene.title}
          </div>
          {v.subline && (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 34,
                color: COLORS.blueBadge,
                marginBottom: 30,
              }}
            >
              {v.subline}
            </div>
          )}

          {/* Mini match badges */}
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {Array.from({ length: groups }).map((_, gIdx) => {
              const badgeScale = spring({
                frame: Math.max(0, frame - 16 - gIdx * 7),
                fps,
                config: BOUNCY_SPRING,
              });
              return (
                <div
                  key={gIdx}
                  style={{
                    backgroundColor: "#E8F6FF",
                    border: `4px solid ${COLORS.navy}`,
                    borderRadius: 22,
                    padding: "14px 20px",
                    transform: `scale(${badgeScale})`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                    minWidth: 210,
                  }}
                >
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 600,
                      fontSize: 22,
                      color: COLORS.navy,
                    }}
                  >
                    Partido {gIdx + 1}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {Array.from({ length: itemsPerGroup }).map((__, bIdx) => (
                      <SoccerBall key={bIdx} size={42} bounce phaseOffset={(gIdx * 3 + bIdx) * 8} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mascot lane */}
        <div style={{ width: 340, display: "flex", justifyContent: "center" }}>
          <MichiGol expression={scene.mascotExpression} scale={1.08} />
        </div>
      </div>
    </SceneWrapper>
  );
};

import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MichiGol } from "../components/MichiGol";
import { SceneWrapper } from "../components/SceneWrapper";
import { SoccerBall } from "../components/SoccerBall";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT, SNAPPY_SPRING } from "../theme";
import type { SceneManifest } from "../types";

export const StepDiagram: React.FC<{ scene: SceneManifest }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;

  const groups = v.groups ?? 4;
  const itemsPerGroup = v.itemsPerGroup ?? 3;
  const groupLabel = v.groupLabel ?? "Grupo";
  const eqEnter = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: BOUNCY_SPRING,
  });

  return (
    <SceneWrapper
      badge={v.badge ?? "PASO A PASO"}
      badgeColor={COLORS.pitchDark}
      durationInFrames={scene.durationInFrames}
    >
      <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 36 }}>
        {/* Visual step cards + equation banner */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 52,
              color: COLORS.navy,
              textShadow: "0 3px 0 rgba(255,255,255,0.8)",
            }}
          >
            {v.headline ?? scene.title}
          </div>

          {/* 4 pitch group cards */}
          <div style={{ display: "flex", gap: 20 }}>
            {Array.from({ length: groups }).map((_, gIdx) => {
              const cardScale = spring({
                frame: Math.max(0, frame - 10 - gIdx * 12),
                fps,
                config: SNAPPY_SPRING,
              });
              const runningTotal = (gIdx + 1) * itemsPerGroup;
              return (
                <div
                  key={gIdx}
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.cream,
                    border: `5px solid ${COLORS.navy}`,
                    borderRadius: 28,
                    padding: "20px 16px",
                    boxShadow: "0 10px 0 #13293D",
                    transform: `scale(${cardScale})`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: COLORS.skyTop,
                      color: COLORS.white,
                      border: `3px solid ${COLORS.navy}`,
                      borderRadius: 999,
                      padding: "4px 16px",
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 600,
                      fontSize: 22,
                    }}
                  >
                    {groupLabel} {gIdx + 1}
                  </div>

                  <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                    {Array.from({ length: itemsPerGroup }).map((__, bIdx) => {
                      const ballPop = spring({
                        frame: Math.max(0, frame - 18 - gIdx * 12 - bIdx * 4),
                        fps,
                        config: BOUNCY_SPRING,
                      });
                      return (
                        <div key={bIdx} style={{ transform: `scale(${ballPop})` }}>
                          <SoccerBall size={52} spin />
                        </div>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 800,
                      fontSize: 28,
                      color: COLORS.pitchDark,
                    }}
                  >
                    Total: {runningTotal}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bold final equation banner */}
          <div
            style={{
              backgroundColor: COLORS.gold,
              border: `6px solid ${COLORS.navy}`,
              borderRadius: 28,
              padding: "20px 36px",
              boxShadow: "0 10px 0 #13293D",
              transform: `scale(${0.85 + eqEnter * 0.15})`,
              opacity: eqEnter,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 700,
                fontSize: 64,
                color: COLORS.navy,
              }}
            >
              {v.equation ?? `${groups} × ${itemsPerGroup} = ${groups * itemsPerGroup}`}
            </span>
          </div>
        </div>

        {/* Mascot lane */}
        <div style={{ width: 320, display: "flex", justifyContent: "center" }}>
          <MichiGol expression={scene.mascotExpression} scale={1.04} />
        </div>
      </div>
    </SceneWrapper>
  );
};

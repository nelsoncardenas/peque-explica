import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MichiGol } from "../components/MichiGol";
import { SceneWrapper } from "../components/SceneWrapper";
import { SoccerBall } from "../components/SoccerBall";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import type { SceneManifest } from "../types";

export const OutroSpark: React.FC<{ scene: SceneManifest }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;

  const groups = v.challengeGroups ?? 5;
  const perGroup = v.challengePerGroup ?? 2;
  const challengePop = spring({ frame: Math.max(0, frame - 22), fps, config: BOUNCY_SPRING });

  return (
    <SceneWrapper
      badge={v.badge ?? "RETO RÁPIDO"}
      badgeColor={COLORS.coral}
      durationInFrames={scene.durationInFrames}
    >
      <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 40 }}>
        <div style={{ width: 330, display: "flex", justifyContent: "center" }}>
          <MichiGol expression={scene.mascotExpression} scale={1.08} />
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Takeaway banner */}
          <div
            style={{
              backgroundColor: COLORS.pitchDark,
              color: COLORS.white,
              border: `5px solid ${COLORS.navy}`,
              borderRadius: 26,
              padding: "20px 32px",
              boxShadow: "0 10px 0 #13293D",
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 42,
              textAlign: "center",
            }}
          >
            {v.takeaway ?? "Multiplicar = Suma repetida de grupos iguales"}
          </div>

          {/* Challenge card */}
          <div
            style={{
              backgroundColor: COLORS.cream,
              border: `6px solid ${COLORS.navy}`,
              borderRadius: 34,
              padding: "32px 38px",
              boxShadow: "0 14px 0 #13293D",
              transform: `scale(${0.9 + challengePop * 0.1})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 32,
                color: COLORS.navy,
              }}
            >
              {v.challengePrompt ?? "5 bolsas con 2 balones cada una"}
            </div>

            <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
              {Array.from({ length: groups }).map((_, gIdx) => (
                <div
                  key={gIdx}
                  style={{
                    backgroundColor: "#E8F6FF",
                    border: `4px solid ${COLORS.navy}`,
                    borderRadius: 20,
                    padding: "12px 16px",
                    display: "flex",
                    gap: 8,
                  }}
                >
                  {Array.from({ length: perGroup }).map((__, bIdx) => (
                    <SoccerBall key={bIdx} size={42} bounce phaseOffset={(gIdx * 2 + bIdx) * 9} />
                  ))}
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: COLORS.gold,
                border: `5px solid ${COLORS.navy}`,
                borderRadius: 24,
                padding: "12px 44px",
                fontFamily: DISPLAY_FONT,
                fontWeight: 700,
                fontSize: 64,
                color: COLORS.navy,
              }}
            >
              {v.challengeFormula ?? "5 × 2 = ?"}
            </div>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

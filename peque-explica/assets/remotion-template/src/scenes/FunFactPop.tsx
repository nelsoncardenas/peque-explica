import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MichiGol } from "../components/MichiGol";
import { SceneWrapper } from "../components/SceneWrapper";
import { SoccerBall } from "../components/SoccerBall";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import type { SceneManifest } from "../types";

export const FunFactPop: React.FC<{ scene: SceneManifest }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;

  const leftCard = spring({ frame: Math.max(0, frame - 10), fps, config: BOUNCY_SPRING });
  const rightCard = spring({ frame: Math.max(0, frame - 26), fps, config: BOUNCY_SPRING });

  return (
    <SceneWrapper
      badge={v.badge ?? "¡DATO CRACK!"}
      badgeColor={COLORS.goldDark}
      durationInFrames={scene.durationInFrames}
    >
      <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 38 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 58,
              color: COLORS.navy,
              textShadow: "0 3px 0 rgba(255,255,255,0.85)",
            }}
          >
            {v.headline ?? scene.title}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            {/* 4 x 3 Array */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.cream,
                border: `5px solid ${COLORS.navy}`,
                borderRadius: 30,
                padding: "26px 24px",
                boxShadow: "0 12px 0 #13293D",
                transform: `scale(${leftCard})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 48,
                  color: COLORS.blueBadge,
                }}
              >
                {v.commutativeA ?? "4 × 3 = 12"}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {Array.from({ length: 12 }).map((_, idx) => (
                  <SoccerBall key={idx} size={40} />
                ))}
              </div>
            </div>

            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 700,
                fontSize: 72,
                color: COLORS.gold,
                WebkitTextStroke: `4px ${COLORS.navy}`,
              }}
            >
              =
            </div>

            {/* 3 x 4 Array */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFF6D6",
                border: `5px solid ${COLORS.navy}`,
                borderRadius: 30,
                padding: "26px 24px",
                boxShadow: "0 12px 0 #13293D",
                transform: `scale(${rightCard})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 48,
                  color: COLORS.orange,
                }}
              >
                {v.commutativeB ?? "3 × 4 = 12"}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {Array.from({ length: 12 }).map((_, idx) => (
                  <SoccerBall key={idx} size={40} />
                ))}
              </div>
            </div>
          </div>

          {v.subline && (
            <div
              style={{
                alignSelf: "center",
                backgroundColor: COLORS.navy,
                color: COLORS.gold,
                borderRadius: 999,
                padding: "10px 30px",
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 28,
              }}
            >
              {v.subline}
            </div>
          )}
        </div>

        <div style={{ width: 320, display: "flex", justifyContent: "center" }}>
          <MichiGol expression={scene.mascotExpression} scale={1.08} />
        </div>
      </div>
    </SceneWrapper>
  );
};

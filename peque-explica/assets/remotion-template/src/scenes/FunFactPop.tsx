import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { renderCustomVisual } from "../components/CustomVisualSlot";
import { TopicIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { SceneWrapper } from "../components/SceneWrapper";
import { SoccerBall } from "../components/SoccerBall";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import { deriveSceneVariation } from "../utils/seed";
import type { SceneProps } from "./HookQuestion";

export const FunFactPop: React.FC<SceneProps> = ({
  scene,
  sceneIndex,
  palette,
  seed,
  mascot,
  theme,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = scene.visual;
  const variation = deriveSceneVariation(seed, sceneIndex);
  const mascotSide = scene.mascotSide ?? variation.mascotSide;
  const hasMascot = mascot !== "none";
  const custom = renderCustomVisual(scene, palette, seed);

  const leftCard = spring({ frame: Math.max(0, frame - 10), fps, config: BOUNCY_SPRING });
  const rightCard = spring({ frame: Math.max(0, frame - 24), fps, config: BOUNCY_SPRING });

  const compareA = v.compareA ?? v.commutativeA;
  const compareB = v.compareB ?? v.commutativeB;
  const isCompareMode = Boolean(compareA && compareB);
  const showBallArrays =
    v.showBallArrays === true || (Boolean(v.commutativeA) && theme === "pitch");

  return (
    <SceneWrapper
      badge={v.badge ?? "¡DATO SORPRENDENTE!"}
      badgeColor={COLORS.goldDark}
      badgeAlign={variation.badgeAlign}
      durationInFrames={scene.durationInFrames}
    >
      <div
        style={{
          display: "flex",
          flexDirection: mascotSide === "left" ? "row-reverse" : "row",
          alignItems: "center",
          width: "100%",
          gap: 38,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 54,
              color: palette.headlineColor,
              textShadow: palette.headlineShadow,
            }}
          >
            {v.headline ?? scene.title}
          </div>

          {custom ? (
            custom
          ) : isCompareMode ? (
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: palette.cardBg,
                  border: `5px solid ${palette.cardBorder}`,
                  borderRadius: 30,
                  padding: "26px 24px",
                  boxShadow: palette.cardShadow,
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
                    fontSize: compareA!.length > 16 ? 34 : 46,
                    color: palette.secondaryBadge,
                    textAlign: "center",
                  }}
                >
                  {compareA}
                </div>
                {showBallArrays ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <SoccerBall key={idx} size={40} />
                    ))}
                  </div>
                ) : v.compareAIcon ? (
                  <TopicIcon name={v.compareAIcon} size={86} animate />
                ) : null}
              </div>

              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: 66,
                  color: COLORS.gold,
                  WebkitTextStroke: `4px ${COLORS.navy}`,
                }}
              >
                {v.connector ?? "="}
              </div>

              <div
                style={{
                  flex: 1,
                  backgroundColor: palette.cardAltBg,
                  border: `5px solid ${palette.cardBorder}`,
                  borderRadius: 30,
                  padding: "26px 24px",
                  boxShadow: palette.cardShadow,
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
                    fontSize: compareB!.length > 16 ? 34 : 46,
                    color: COLORS.orange,
                    textAlign: "center",
                  }}
                >
                  {compareB}
                </div>
                {showBallArrays ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <SoccerBall key={idx} size={40} />
                    ))}
                  </div>
                ) : v.compareBIcon ? (
                  <TopicIcon name={v.compareBIcon} size={86} animate phaseOffset={12} />
                ) : null}
              </div>
            </div>
          ) : (
            /* Generic high-impact spotlight card */
            <div
              style={{
                backgroundColor: palette.cardAltBg,
                border: `6px solid ${palette.cardBorder}`,
                borderRadius: 34,
                padding: "34px 40px",
                boxShadow: palette.cardShadow,
                transform: `scale(${0.9 + leftCard * 0.1})`,
                display: "flex",
                alignItems: "center",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: palette.cardBg,
                  border: `4px solid ${palette.cardBorder}`,
                  borderRadius: 28,
                  padding: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TopicIcon name={v.heroIcon ?? v.icon ?? "sparkles"} size={110} animate />
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                {v.factStat && (
                  <div
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 700,
                      fontSize: v.factStat.length > 22 ? 46 : 62,
                      lineHeight: 1.08,
                      color: COLORS.orange,
                      WebkitTextStroke: v.factStat.length <= 16 ? `2px ${COLORS.navy}` : undefined,
                    }}
                  >
                    {v.factStat}
                  </div>
                )}
                {(v.factDetail ?? v.subline) && (
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 800,
                      fontSize: 30,
                      lineHeight: 1.28,
                      color: COLORS.navy,
                    }}
                  >
                    {v.factDetail ?? v.subline}
                  </div>
                )}
                {v.chips && v.chips.length > 0 && (
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 4 }}>
                    {v.chips.slice(0, 4).map((chip, idx) => (
                      <span
                        key={idx}
                        style={{
                          backgroundColor: COLORS.navy,
                          color: COLORS.gold,
                          borderRadius: 999,
                          padding: "8px 22px",
                          fontFamily: BODY_FONT,
                          fontWeight: 800,
                          fontSize: 22,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {isCompareMode && v.subline && (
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

        {hasMascot && (
          <div style={{ width: 320, display: "flex", justifyContent: "center" }}>
            <Mascot
              id={mascot}
              expression={scene.mascotExpression}
              scale={1.06}
              flipX={mascotSide === "right"}
              theme={theme}
            />
          </div>
        )}
      </div>
    </SceneWrapper>
  );
};

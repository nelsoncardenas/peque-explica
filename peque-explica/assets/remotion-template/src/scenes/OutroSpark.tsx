import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { renderCustomVisual } from "../components/CustomVisualSlot";
import { TopicIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { SceneWrapper } from "../components/SceneWrapper";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import { deriveSceneVariation } from "../utils/seed";
import type { SceneProps } from "./HookQuestion";

const OPTION_LABELS = ["A", "B", "C", "D"];

export const OutroSpark: React.FC<SceneProps> = ({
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

  const challengePop = spring({ frame: Math.max(0, frame - 20), fps, config: BOUNCY_SPRING });

  return (
    <SceneWrapper
      badge={v.badge ?? "RETO FINAL"}
      badgeColor={COLORS.coral}
      badgeAlign={variation.badgeAlign}
      durationInFrames={scene.durationInFrames}
    >
      <div
        style={{
          display: "flex",
          flexDirection: mascotSide === "left" ? "row" : "row-reverse",
          alignItems: "center",
          width: "100%",
          gap: 40,
        }}
      >
        {hasMascot && (
          <div style={{ width: 330, display: "flex", justifyContent: "center" }}>
            <Mascot
              id={mascot}
              expression={scene.mascotExpression}
              scale={1.06}
              flipX={mascotSide === "right"}
              theme={theme}
            />
          </div>
        )}

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Takeaway banner */}
          <div
            style={{
              backgroundColor: palette.successBannerBg,
              color: COLORS.white,
              border: `5px solid ${palette.cardBorder}`,
              borderRadius: 26,
              padding: "18px 32px",
              boxShadow: palette.cardShadow,
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 40,
              textAlign: "center",
            }}
          >
            {v.takeaway ?? v.headline ?? scene.title}
          </div>

          {custom ? (
            custom
          ) : (
            <div
              style={{
                backgroundColor: palette.cardBg,
                border: `6px solid ${palette.cardBorder}`,
                borderRadius: 34,
                padding: "28px 36px",
                boxShadow: palette.cardShadow,
                transform: `scale(${0.9 + challengePop * 0.1})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              {(v.challengePrompt ?? v.subline) && (
                <div
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 800,
                    fontSize: 32,
                    color: COLORS.navy,
                    textAlign: "center",
                  }}
                >
                  {v.challengePrompt ?? v.subline}
                </div>
              )}

              {v.challengeGroups && v.challengePerGroup ? (
                <div
                  style={{
                    display: "flex",
                    gap: 18,
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  {Array.from({ length: v.challengeGroups }).map((_, gIdx) => (
                    <div
                      key={gIdx}
                      style={{
                        backgroundColor: palette.chipBg,
                        border: `4px solid ${palette.cardBorder}`,
                        borderRadius: 20,
                        padding: "12px 16px",
                        display: "flex",
                        gap: 8,
                      }}
                    >
                      {Array.from({ length: v.challengePerGroup! }).map((__, bIdx) => (
                        <TopicIcon
                          key={bIdx}
                          name={v.icon ?? "soccer-ball"}
                          size={42}
                          animate
                          phaseOffset={(gIdx * 2 + bIdx) * 9}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              ) : v.challengeOptions && v.challengeOptions.length > 0 ? (
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    flexWrap: "wrap",
                    justifyContent: "center",
                    width: "100%",
                  }}
                >
                  {v.challengeOptions.slice(0, 4).map((opt, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: palette.chipBg,
                        border: `4px solid ${palette.cardBorder}`,
                        borderRadius: 22,
                        padding: "12px 22px",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          backgroundColor: palette.accentColors[idx % palette.accentColors.length],
                          color: COLORS.white,
                          borderRadius: 999,
                          width: 36,
                          height: 36,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 700,
                          fontSize: 22,
                        }}
                      >
                        {OPTION_LABELS[idx]}
                      </span>
                      <span
                        style={{
                          fontFamily: BODY_FONT,
                          fontWeight: 800,
                          fontSize: 26,
                          color: COLORS.navy,
                        }}
                      >
                        {opt}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <TopicIcon name={v.heroIcon ?? v.icon ?? "lightbulb"} size={82} animate />
              )}

              {(v.challengeFormula ?? v.challengeHint) && (
                <div
                  style={{
                    backgroundColor: COLORS.gold,
                    border: `5px solid ${palette.cardBorder}`,
                    borderRadius: 24,
                    padding: "10px 38px",
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 700,
                    fontSize:
                      (v.challengeFormula ?? v.challengeHint)!.length > 22 ? 36 : 56,
                    color: COLORS.navy,
                    textAlign: "center",
                  }}
                >
                  {v.challengeFormula ?? v.challengeHint}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </SceneWrapper>
  );
};

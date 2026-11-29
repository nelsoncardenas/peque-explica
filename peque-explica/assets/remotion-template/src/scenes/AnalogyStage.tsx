import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { renderCustomVisual } from "../components/CustomVisualSlot";
import { TopicIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { SceneWrapper } from "../components/SceneWrapper";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT, SNAPPY_SPRING } from "../theme";
import { deriveSceneVariation } from "../utils/seed";
import type { SceneProps } from "./HookQuestion";

const valueFontSize = (text: string, isRight: boolean) => {
  if (text.length <= 10) return isRight ? 74 : 62;
  if (text.length <= 18) return isRight ? 54 : 48;
  return 36;
};

export const AnalogyStage: React.FC<SceneProps> = ({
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

  const leftEnter = spring({ frame: Math.max(0, frame - 8), fps, config: SNAPPY_SPRING });
  const arrowEnter = spring({ frame: Math.max(0, frame - 22), fps, config: BOUNCY_SPRING });
  const rightEnter = spring({ frame: Math.max(0, frame - 30), fps, config: BOUNCY_SPRING });

  const leftVal = v.leftValue ?? v.leftFormula ?? "Idea A";
  const rightVal = v.rightValue ?? v.rightFormula ?? "Idea B";
  const connector = v.connector ?? "➜";

  return (
    <SceneWrapper
      badge={v.badge ?? "ANALOGÍA"}
      badgeColor={palette.secondaryBadge}
      badgeAlign={variation.badgeAlign}
      durationInFrames={scene.durationInFrames}
    >
      <div
        style={{
          display: "flex",
          flexDirection: mascotSide === "left" ? "row" : "row-reverse",
          alignItems: "center",
          width: "100%",
          gap: 36,
        }}
      >
        {hasMascot && (
          <div style={{ width: 320, display: "flex", justifyContent: "center" }}>
            <Mascot
              id={mascot}
              expression={scene.mascotExpression}
              scale={1.04}
              flipX={mascotSide === "right"}
              theme={theme}
            />
          </div>
        )}

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 52,
              color: palette.headlineColor,
              textShadow: palette.headlineShadow,
            }}
          >
            {v.headline ?? scene.title}
          </div>

          {custom ? (
            custom
          ) : (
            <div style={{ display: "flex", alignItems: "stretch", gap: 22 }}>
              {/* Left comparison card */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: palette.cardBg,
                  border: `5px solid ${palette.cardBorder}`,
                  borderRadius: 32,
                  padding: "28px 26px",
                  boxShadow: palette.cardShadow,
                  transform: `scale(${leftEnter})`,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                {v.leftIcon && <TopicIcon name={v.leftIcon} size={62} animate />}
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 700,
                    fontSize: 28,
                    color: COLORS.coral,
                  }}
                >
                  {v.leftTitle ?? "Antes"}
                </div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 700,
                    fontSize: valueFontSize(leftVal, false),
                    lineHeight: 1.12,
                    color: COLORS.navy,
                  }}
                >
                  {leftVal}
                </div>
                {v.leftDetail && (
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 700,
                      fontSize: 24,
                      color: COLORS.navySoft,
                    }}
                  >
                    {v.leftDetail}
                  </div>
                )}
              </div>

              {/* Connector */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${arrowEnter})`,
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: connector.length > 2 ? 44 : 64,
                  color: COLORS.gold,
                  WebkitTextStroke: `3.5px ${COLORS.navy}`,
                  flexShrink: 0,
                }}
              >
                {connector}
              </div>

              {/* Right comparison card */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: palette.cardAltBg,
                  border: `6px solid ${palette.cardBorder}`,
                  borderRadius: 32,
                  padding: "28px 26px",
                  boxShadow: palette.cardShadow,
                  transform: `scale(${rightEnter})`,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                {v.rightIcon && (
                  <TopicIcon name={v.rightIcon} size={62} animate phaseOffset={12} />
                )}
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 700,
                    fontSize: 28,
                    color: palette.successBannerBg,
                  }}
                >
                  {v.rightTitle ?? "Ahora"}
                </div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 700,
                    fontSize: valueFontSize(rightVal, true),
                    lineHeight: 1.12,
                    color: COLORS.orange,
                    WebkitTextStroke: rightVal.length <= 12 ? `2px ${COLORS.navy}` : undefined,
                  }}
                >
                  {rightVal}
                </div>
                {v.rightDetail && (
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 800,
                      fontSize: 24,
                      color: COLORS.navy,
                    }}
                  >
                    {v.rightDetail}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </SceneWrapper>
  );
};

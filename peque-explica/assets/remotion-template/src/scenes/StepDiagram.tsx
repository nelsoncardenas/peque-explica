import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { renderCustomVisual } from "../components/CustomVisualSlot";
import { TopicIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { SceneWrapper } from "../components/SceneWrapper";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT, SNAPPY_SPRING } from "../theme";
import { deriveSceneVariation } from "../utils/seed";
import type { SceneProps } from "./HookQuestion";

export const StepDiagram: React.FC<SceneProps> = ({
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
  const variant = scene.layoutVariant ?? variation.variant;
  const hasMascot = mascot !== "none";
  const custom = renderCustomVisual(scene, palette, seed);

  const bannerEnter = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: BOUNCY_SPRING,
  });

  const useGroupingMode =
    !v.steps?.length && typeof v.groups === "number" && typeof v.itemsPerGroup === "number";

  const bannerText =
    v.equation ??
    v.takeaway ??
    (useGroupingMode
      ? `${v.groups} × ${v.itemsPerGroup} = ${v.groups! * v.itemsPerGroup!}`
      : undefined);

  return (
    <SceneWrapper
      badge={v.badge ?? "PASO A PASO"}
      badgeColor={palette.successBannerBg}
      badgeAlign={variation.badgeAlign}
      durationInFrames={scene.durationInFrames}
    >
      <div
        style={{
          display: "flex",
          flexDirection: mascotSide === "left" ? "row-reverse" : "row",
          alignItems: "center",
          width: "100%",
          gap: 36,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 50,
              color: palette.headlineColor,
              textShadow: palette.headlineShadow,
            }}
          >
            {v.headline ?? scene.title}
          </div>

          {custom ? (
            custom
          ) : useGroupingMode ? (
            /* Backward-compatible grouping/accumulation mode */
            <div style={{ display: "flex", gap: 20 }}>
              {Array.from({ length: v.groups! }).map((_, gIdx) => {
                const cardScale = spring({
                  frame: Math.max(0, frame - 10 - gIdx * 12),
                  fps,
                  config: SNAPPY_SPRING,
                });
                const runningTotal = (gIdx + 1) * v.itemsPerGroup!;
                const iconName = v.icon ?? "soccer-ball";
                return (
                  <div
                    key={gIdx}
                    style={{
                      flex: 1,
                      backgroundColor: palette.cardBg,
                      border: `5px solid ${palette.cardBorder}`,
                      borderRadius: 28,
                      padding: "20px 16px",
                      boxShadow: palette.cardShadow,
                      transform: `scale(${cardScale})`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: palette.secondaryBadge,
                        color: COLORS.white,
                        border: `3px solid ${palette.cardBorder}`,
                        borderRadius: 999,
                        padding: "4px 16px",
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 600,
                        fontSize: 22,
                      }}
                    >
                      {v.groupLabel ?? "Grupo"} {gIdx + 1}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        justifyContent: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      {Array.from({ length: v.itemsPerGroup! }).map((__, bIdx) => {
                        const itemPop = spring({
                          frame: Math.max(0, frame - 18 - gIdx * 12 - bIdx * 4),
                          fps,
                          config: BOUNCY_SPRING,
                        });
                        return (
                          <div key={bIdx} style={{ transform: `scale(${itemPop})` }}>
                            <TopicIcon name={iconName} size={50} animate />
                          </div>
                        );
                      })}
                    </div>

                    <div
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 800,
                        fontSize: 28,
                        color: palette.successBannerBg,
                      }}
                    >
                      Total: {runningTotal}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Generic topic-agnostic step cards */
            <div style={{ display: "flex", alignItems: "stretch", gap: variant === 1 ? 14 : 20 }}>
              {(v.steps ?? []).slice(0, 4).map((step, idx, arr) => {
                const cardScale = spring({
                  frame: Math.max(0, frame - 10 - idx * 14),
                  fps,
                  config: SNAPPY_SPRING,
                });
                const stepAccent = palette.accentColors[idx % palette.accentColors.length];
                return (
                  <React.Fragment key={idx}>
                    <div
                      style={{
                        flex: 1,
                        backgroundColor: idx % 2 === 1 ? palette.cardAltBg : palette.cardBg,
                        border: `5px solid ${palette.cardBorder}`,
                        borderRadius: 28,
                        padding: "22px 18px",
                        boxShadow: palette.cardShadow,
                        transform: `scale(${cardScale})`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: stepAccent,
                          color: COLORS.white,
                          border: `3px solid ${palette.cardBorder}`,
                          borderRadius: 999,
                          padding: "4px 18px",
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 700,
                          fontSize: 22,
                        }}
                      >
                        {step.badge ?? `Paso ${idx + 1}`}
                      </div>

                      {step.icon && (
                        <TopicIcon name={step.icon} size={56} animate phaseOffset={idx * 10} />
                      )}

                      <div
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 700,
                          fontSize: 28,
                          lineHeight: 1.15,
                          color: COLORS.navy,
                        }}
                      >
                        {step.title}
                      </div>

                      {step.detail && (
                        <div
                          style={{
                            fontFamily: BODY_FONT,
                            fontWeight: 700,
                            fontSize: 22,
                            lineHeight: 1.25,
                            color: COLORS.navySoft,
                          }}
                        >
                          {step.detail}
                        </div>
                      )}

                      {step.highlight && (
                        <div
                          style={{
                            marginTop: "auto",
                            backgroundColor: palette.chipBg,
                            borderRadius: 999,
                            padding: "4px 16px",
                            fontFamily: BODY_FONT,
                            fontWeight: 800,
                            fontSize: 22,
                            color: palette.secondaryBadge,
                          }}
                        >
                          {step.highlight}
                        </div>
                      )}
                    </div>

                    {variant === 1 && idx < arr.length - 1 && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 700,
                          fontSize: 40,
                          color: COLORS.gold,
                          WebkitTextStroke: `2.5px ${COLORS.navy}`,
                        }}
                      >
                        ➜
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {bannerText && (
            <div
              style={{
                backgroundColor: COLORS.gold,
                border: `6px solid ${palette.cardBorder}`,
                borderRadius: 28,
                padding: "16px 32px",
                boxShadow: palette.cardShadow,
                transform: `scale(${0.86 + bannerEnter * 0.14})`,
                opacity: bannerEnter,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 700,
                  fontSize: bannerText.length > 26 ? 42 : 56,
                  color: COLORS.navy,
                  textAlign: "center",
                }}
              >
                {bannerText}
              </span>
            </div>
          )}
        </div>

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
      </div>
    </SceneWrapper>
  );
};

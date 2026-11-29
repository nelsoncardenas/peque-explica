import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { renderCustomVisual } from "../components/CustomVisualSlot";
import { TopicIcon } from "../components/Icons";
import { Mascot } from "../components/Mascot";
import { SceneWrapper } from "../components/SceneWrapper";
import { BODY_FONT, BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import type { ThemePalette } from "../theme";
import type { MascotId, SceneManifest, ThemeId } from "../types";
import { deriveSceneVariation } from "../utils/seed";

export interface SceneProps {
  scene: SceneManifest;
  sceneIndex: number;
  palette: ThemePalette;
  seed: number;
  mascot: MascotId;
  theme: ThemeId;
}

export const HookQuestion: React.FC<SceneProps> = ({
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
  const badgeColor = palette.accentColors[variation.accentIndex % palette.accentColors.length];

  const cardPop = spring({ frame: Math.max(0, frame - 6), fps, config: BOUNCY_SPRING });
  const custom = renderCustomVisual(scene, palette, seed);
  const hasMascot = mascot !== "none";

  const renderVisualBody = () => {
    if (custom) {
      return custom;
    }

    if (v.cards && v.cards.length > 0) {
      return (
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          {v.cards.slice(0, 4).map((card, idx) => {
            const itemScale = spring({
              frame: Math.max(0, frame - 16 - idx * 7),
              fps,
              config: BOUNCY_SPRING,
            });
            return (
              <div
                key={idx}
                style={{
                  flex: "1 1 200px",
                  backgroundColor: card.accent ?? palette.chipBg,
                  border: `4px solid ${palette.cardBorder}`,
                  borderRadius: 22,
                  padding: "16px 20px",
                  transform: `scale(${itemScale})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 8,
                }}
              >
                {card.icon && (
                  <TopicIcon name={card.icon} size={48} animate phaseOffset={idx * 9} />
                )}
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 700,
                    fontSize: 25,
                    color: COLORS.navy,
                  }}
                >
                  {card.title}
                </div>
                {card.detail && (
                  <div
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 700,
                      fontSize: 20,
                      color: COLORS.navySoft,
                    }}
                  >
                    {card.detail}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    if (v.groups && v.itemsPerGroup) {
      const groupLabel = v.groupLabel ?? "Grupo";
      const iconName = v.icon ?? "soccer-ball";
      return (
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {Array.from({ length: v.groups }).map((_, gIdx) => {
            const badgeScale = spring({
              frame: Math.max(0, frame - 16 - gIdx * 7),
              fps,
              config: BOUNCY_SPRING,
            });
            return (
              <div
                key={gIdx}
                style={{
                  backgroundColor: palette.chipBg,
                  border: `4px solid ${palette.cardBorder}`,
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
                  {groupLabel} {gIdx + 1}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {Array.from({ length: v.itemsPerGroup! }).map((__, bIdx) => (
                    <TopicIcon
                      key={bIdx}
                      name={iconName}
                      size={42}
                      animate
                      phaseOffset={(gIdx * 3 + bIdx) * 8}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 28,
          backgroundColor: palette.chipBg,
          border: `4px solid ${palette.cardBorder}`,
          borderRadius: 26,
          padding: "22px 28px",
        }}
      >
        <TopicIcon name={v.heroIcon ?? v.icon ?? "question"} size={96} animate />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
          {v.chips && v.chips.length > 0 ? (
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {v.chips.slice(0, 4).map((chip, idx) => (
                <span
                  key={idx}
                  style={{
                    backgroundColor: palette.cardAltBg,
                    border: `3px solid ${palette.cardBorder}`,
                    borderRadius: 999,
                    padding: "8px 20px",
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 600,
                    fontSize: 24,
                    color: COLORS.navy,
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 30,
                color: COLORS.navySoft,
              }}
            >
              ¡Vamos a descubrirlo juntos!
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <SceneWrapper
      badge={v.badge ?? "PREGUNTA CLAVE"}
      badgeColor={badgeColor}
      badgeAlign={variation.badgeAlign}
      durationInFrames={scene.durationInFrames}
    >
      <div
        style={{
          display: "flex",
          flexDirection: mascotSide === "left" ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          gap: 44,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: palette.cardBg,
            border: `6px solid ${palette.cardBorder}`,
            borderRadius: 36,
            padding: "36px 44px",
            boxShadow: palette.cardShadow,
            transform: `scale(${0.92 + cardPop * 0.08})`,
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: 62,
              lineHeight: 1.08,
              color: COLORS.navy,
              marginBottom: 16,
            }}
          >
            {v.headline ?? scene.title}
          </div>
          {v.subline && (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 32,
                color: palette.secondaryBadge,
                marginBottom: 24,
              }}
            >
              {v.subline}
            </div>
          )}

          {renderVisualBody()}
        </div>

        {hasMascot && (
          <div style={{ width: 340, display: "flex", justifyContent: "center" }}>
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

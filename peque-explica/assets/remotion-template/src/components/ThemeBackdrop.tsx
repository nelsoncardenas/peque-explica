import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, DISPLAY_FONT, getThemePalette } from "../theme";
import type { ThemeId } from "../types";
import { createSeededRng } from "../utils/seed";

export interface ThemeBackdropProps {
  theme: ThemeId;
  activeSceneIndex: number;
  totalScenes: number;
  topic: string;
  seed?: number;
}

export const ThemeBackdrop: React.FC<ThemeBackdropProps> = ({
  theme,
  activeSceneIndex,
  totalScenes,
  topic,
  seed = 101,
}) => {
  const frame = useCurrentFrame();
  const palette = getThemePalette(theme);

  const cloudDrift1 = (frame * 0.35) % 2100;
  const cloudDrift2 = (frame * 0.22 + 950) % 2100;

  const stars = useMemo(() => {
    const rng = createSeededRng((seed ^ 0x2f6e2b1) >>> 0);
    return Array.from({ length: 28 }).map((_, idx) => ({
      x: Math.round(rng() * 1880) + 20,
      y: Math.round(rng() * 760) + 20,
      r: 2 + rng() * 3.5,
      phase: idx * 7,
    }));
  }, [seed]);

  const bubbles = useMemo(() => {
    const rng = createSeededRng((seed ^ 0x7c1b3a9) >>> 0);
    return Array.from({ length: 16 }).map((_, idx) => ({
      x: Math.round(rng() * 1820) + 50,
      yStart: Math.round(rng() * 980) + 100,
      r: 8 + Math.round(rng() * 18),
      speed: 0.45 + rng() * 0.7,
      phase: idx * 11,
    }));
  }, [seed]);

  return (
    <AbsoluteFill
      style={{
        background: palette.bgGradient,
        overflow: "hidden",
      }}
    >
      {/* Theme-specific animated background motifs */}
      {(theme === "pitch" || theme === "sky" || theme === "nature") && (
        <>
          {/* Warm geometric sun */}
          <div
            style={{
              position: "absolute",
              top: -70,
              right: -60,
              width: 240,
              height: 240,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #FFE57F 0%, #FFC83D 65%, rgba(255,200,61,0) 72%)",
              opacity: 0.9,
            }}
          />

          {/* Soft geometric clouds */}
          <svg
            width="1920"
            height="400"
            viewBox="0 0 1920 400"
            style={{ position: "absolute", top: 60, left: 0, opacity: 0.45 }}
          >
            <g transform={`translate(${cloudDrift1 - 220}, 40)`}>
              <rect x="0" y="34" width="180" height="44" rx="22" fill={COLORS.white} />
              <circle cx="52" cy="36" r="32" fill={COLORS.white} />
              <circle cx="105" cy="26" r="40" fill={COLORS.white} />
              <circle cx="145" cy="42" r="24" fill={COLORS.white} />
            </g>
            <g transform={`translate(${cloudDrift2 - 220}, 115) scale(0.82)`}>
              <rect x="0" y="34" width="180" height="44" rx="22" fill={COLORS.white} />
              <circle cx="52" cy="36" r="32" fill={COLORS.white} />
              <circle cx="105" cy="26" r="40" fill={COLORS.white} />
              <circle cx="145" cy="42" r="24" fill={COLORS.white} />
            </g>
          </svg>
        </>
      )}

      {theme === "pitch" && (
        <svg
          width="1920"
          height="340"
          viewBox="0 0 1920 340"
          style={{ position: "absolute", bottom: 0, left: 0 }}
        >
          <path
            d="M 0 110 Q 480 30 960 95 T 1920 75 L 1920 340 L 0 340 Z"
            fill={COLORS.pitchGreen}
          />
          <path
            d="M 0 165 Q 540 115 1080 175 T 1920 145 L 1920 340 L 0 340 Z"
            fill={COLORS.pitchMid}
          />
          <path
            d="M 0 210 L 1920 210"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="6"
            strokeDasharray="24 18"
          />
        </svg>
      )}

      {theme === "sky" && (
        <svg
          width="1920"
          height="300"
          viewBox="0 0 1920 300"
          style={{ position: "absolute", bottom: 0, left: 0 }}
        >
          <path
            d="M 0 130 Q 460 55 980 120 T 1920 95 L 1920 300 L 0 300 Z"
            fill="#8DE0A6"
          />
          <path
            d="M 0 185 Q 580 130 1140 190 T 1920 160 L 1920 300 L 0 300 Z"
            fill="#56C987"
          />
        </svg>
      )}

      {theme === "nature" && (
        <svg
          width="1920"
          height="380"
          viewBox="0 0 1920 380"
          style={{ position: "absolute", bottom: 0, left: 0 }}
        >
          {/* Distant geometric mountains */}
          <polygon points="0,380 280,115 580,380" fill="#6AA88D" opacity="0.65" />
          <polygon points="390,380 760,90 1140,380" fill="#529478" opacity="0.7" />
          <polygon points="1040,380 1460,105 1920,380" fill="#6AA88D" opacity="0.65" />
          {/* Lush rolling hills */}
          <path
            d="M 0 220 Q 520 140 1040 215 T 1920 190 L 1920 380 L 0 380 Z"
            fill="#2E9E5B"
          />
          <path
            d="M 0 275 Q 600 225 1200 280 T 1920 250 L 1920 380 L 0 380 Z"
            fill="#1E7D45"
          />
        </svg>
      )}

      {theme === "space" && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {stars.map((s, idx) => {
            const twinkle = 0.45 + 0.55 * Math.abs(Math.sin((frame + s.phase) * 0.06));
            return (
              <circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#FFF5CC"
                opacity={twinkle}
              />
            );
          })}
          {/* Distant ringed planet */}
          <g transform={`translate(1690, ${185 + Math.sin(frame * 0.04) * 8})`}>
            <ellipse
              cx="0"
              cy="0"
              rx="105"
              ry="28"
              transform="rotate(-16)"
              fill="none"
              stroke="rgba(255, 200, 61, 0.55)"
              strokeWidth="12"
            />
            <circle cx="0" cy="0" r="56" fill="#7C4DFF" opacity="0.88" />
            <circle cx="-18" cy="-14" r="14" fill="rgba(255,255,255,0.18)" />
          </g>
          {/* Soft cosmic horizon glow */}
          <ellipse cx="960" cy="1120" rx="1150" ry="220" fill="rgba(124, 77, 255, 0.25)" />
        </svg>
      )}

      {theme === "ocean" && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Sunlit underwater rays */}
          <polygon points="320,0 520,0 740,1080 420,1080" fill="rgba(255,255,255,0.08)" />
          <polygon points="1180,0 1420,0 1660,1080 1300,1080" fill="rgba(255,255,255,0.07)" />
          {/* Rising bubbles */}
          {bubbles.map((b, idx) => {
            const y = ((b.yStart - frame * b.speed) % 1160 + 1160) % 1160 - 40;
            const x = b.x + Math.sin((frame + b.phase) * 0.06) * 14;
            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r={b.r}
                fill="rgba(255,255,255,0.22)"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="3"
              />
            );
          })}
          {/* Seabed wave */}
          <path
            d="M 0 920 Q 480 850 960 910 T 1920 890 L 1920 1080 L 0 1080 Z"
            fill="#0083B0"
            opacity="0.5"
          />
        </svg>
      )}

      {theme === "lab" && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <pattern id="lab-grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="rgba(19, 41, 61, 0.07)"
                strokeWidth="2"
              />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill="url(#lab-grid)" />
          <circle
            cx="1760"
            cy={180 + Math.sin(frame * 0.05) * 10}
            r="90"
            fill="rgba(124, 77, 255, 0.14)"
          />
          <rect
            x="110"
            y={840 + Math.cos(frame * 0.05) * 8}
            width="120"
            height="120"
            rx="28"
            transform="rotate(14 170 900)"
            fill="rgba(0, 168, 150, 0.15)"
          />
        </svg>
      )}

      {/* Minimal top bar: Brand/Topic pill + scene progress dots */}
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 64,
          right: 64,
          height: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            backgroundColor: palette.topPillBg,
            color: COLORS.white,
            padding: "8px 22px",
            borderRadius: 999,
            fontFamily: DISPLAY_FONT,
            fontWeight: 600,
            fontSize: 22,
            letterSpacing: "0.02em",
            display: "flex",
            alignItems: "center",
            gap: 10,
            border: palette.isDark ? "2px solid rgba(255,255,255,0.22)" : "none",
          }}
        >
          <span style={{ color: COLORS.gold }}>★</span>
          <span>{topic}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {Array.from({ length: totalScenes }).map((_, idx) => {
            const isActive = idx === activeSceneIndex;
            const isDone = idx < activeSceneIndex;
            return (
              <div
                key={idx}
                style={{
                  width: isActive ? 46 : 16,
                  height: 16,
                  borderRadius: 999,
                  backgroundColor: isActive
                    ? COLORS.gold
                    : isDone
                      ? COLORS.white
                      : "rgba(255, 255, 255, 0.42)",
                  border: `3px solid ${COLORS.navy}`,
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

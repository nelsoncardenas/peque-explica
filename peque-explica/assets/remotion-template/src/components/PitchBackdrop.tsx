import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, DISPLAY_FONT } from "../theme";

interface PitchBackdropProps {
  activeSceneIndex: number;
  totalScenes: number;
  topic: string;
}

export const PitchBackdrop: React.FC<PitchBackdropProps> = ({
  activeSceneIndex,
  totalScenes,
  topic,
}) => {
  const frame = useCurrentFrame();
  const cloudDrift1 = (frame * 0.35) % 2100;
  const cloudDrift2 = ((frame * 0.22) + 950) % 2100;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.skyTop} 0%, ${COLORS.skyMid} 42%, ${COLORS.skyBottom} 76%, ${COLORS.pitchGreen} 76%, ${COLORS.pitchMid} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Warm geometric sun */}
      <div
        style={{
          position: "absolute",
          top: -70,
          right: -60,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: "radial-gradient(circle, #FFE57F 0%, #FFC83D 65%, rgba(255,200,61,0) 72%)",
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

      {/* Rolling stadium pitch hills */}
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
        {/* Crisp white stadium pitch line */}
        <path
          d="M 0 210 L 1920 210"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="6"
          strokeDasharray="24 18"
        />
      </svg>

      {/* Minimal top bar: Brand pill + 5 scene progress dots */}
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
            backgroundColor: "rgba(19, 41, 61, 0.82)",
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

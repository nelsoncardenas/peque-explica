import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, DISPLAY_FONT, SAFE_ZONES, SNAPPY_SPRING } from "../theme";

interface SceneWrapperProps {
  badge?: string;
  badgeColor?: string;
  badgeAlign?: "flex-start" | "center";
  borderColor?: string;
  durationInFrames: number;
  children: React.ReactNode;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  badge,
  badgeColor = COLORS.orange,
  badgeAlign = "flex-start",
  borderColor = COLORS.navy,
  durationInFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SNAPPY_SPRING,
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        paddingTop: SAFE_ZONES.topBarHeight + 18,
        paddingBottom: SAFE_ZONES.captionBottomPadding,
        paddingLeft: SAFE_ZONES.sidePadding,
        paddingRight: SAFE_ZONES.sidePadding,
        opacity: enter * fadeOut,
        transform: `translateY(${(1 - enter) * 24}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {badge && (
        <div
          style={{
            alignSelf: badgeAlign,
            backgroundColor: badgeColor,
            color: COLORS.white,
            border: `4px solid ${borderColor}`,
            borderRadius: 999,
            padding: "8px 26px",
            fontFamily: DISPLAY_FONT,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: "0.04em",
            boxShadow: "0 6px 0 #13293D",
            marginBottom: 18,
          }}
        >
          {badge}
        </div>
      )}
      <div style={{ flex: 1, display: "flex", alignItems: "center", width: "100%" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

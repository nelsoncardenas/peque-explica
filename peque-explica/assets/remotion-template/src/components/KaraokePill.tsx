import React, { useMemo } from "react";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, COLORS } from "../theme";
import type { WordCaption } from "../types";

interface KaraokePillProps {
  captions: WordCaption[];
}

interface CaptionPage {
  startMs: number;
  endMs: number;
  tokens: Array<{ text: string; fromMs: number; toMs: number }>;
}

export const KaraokePill: React.FC<KaraokePillProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  // Use @remotion/captions to normalize tokens, then enforce uniform 4-5 word pages
  const pages = useMemo<CaptionPage[]>(() => {
    if (!captions || captions.length === 0) {
      return [];
    }
    const { pages: rawPages } = createTikTokStyleCaptions({
      captions,
      combineTokensWithinMilliseconds: 1400,
    });

    const uniformPages: CaptionPage[] = [];
    for (const rp of rawPages) {
      for (let i = 0; i < rp.tokens.length; i += 5) {
        const slice = rp.tokens.slice(i, i + 5);
        if (slice.length === 0) continue;
        uniformPages.push({
          startMs: slice[0].fromMs,
          endMs: slice[slice.length - 1].toMs,
          tokens: slice,
        });
      }
    }
    return uniformPages;
  }, [captions]);

  const activePage = pages.find(
    (p) => timeMs >= p.startMs - 80 && timeMs <= p.endMs + 220
  );

  if (!activePage) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 34,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(19, 41, 61, 0.93)",
          border: `4px solid ${COLORS.gold}`,
          borderRadius: 999,
          padding: "16px 38px",
          maxWidth: 1460,
          boxShadow: "0 12px 28px rgba(19, 41, 61, 0.32)",
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isActive = timeMs >= token.fromMs && timeMs <= token.toMs + 60;
          const isPast = timeMs > token.toMs + 60;
          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 42,
                lineHeight: 1.15,
                padding: "0 4px",
                color: isActive
                  ? COLORS.gold
                  : isPast
                    ? "rgba(255, 255, 255, 0.88)"
                    : COLORS.white,
                transform: isActive ? "scale(1.06) translateY(-2px)" : "scale(1)",
                display: "inline-block",
                whiteSpace: "pre",
              }}
            >
              {token.text.trim()}
            </span>
          );
        })}
      </div>
    </div>
  );
};

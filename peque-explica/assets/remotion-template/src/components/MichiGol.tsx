import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BOUNCY_SPRING, COLORS, DISPLAY_FONT } from "../theme";
import type { MascotExpression } from "../types";

interface MichiGolProps {
  expression: MascotExpression;
  scale?: number;
  flipX?: boolean;
  showBall?: boolean;
}

export const MichiGol: React.FC<MichiGolProps> = ({
  expression,
  scale = 1,
  flipX = false,
  showBall = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: BOUNCY_SPRING,
  });

  const bobY = Math.sin(frame * 0.1) * 5;
  const tailWag = Math.sin(frame * 0.16) * 14;
  const headTilt =
    expression === "curious"
      ? -7 + Math.sin(frame * 0.08) * 2.5
      : expression === "celebrating"
        ? Math.sin(frame * 0.22) * 5
        : Math.sin(frame * 0.07) * 2;
  const ballBounce = Math.abs(Math.sin(frame * 0.15)) * 18;
  const sparkleScale = 0.85 + Math.sin(frame * 0.2) * 0.2;

  return (
    <div
      style={{
        transform: `scale(${enter * scale}) scaleX(${flipX ? -1 : 1}) translateY(${bobY}px)`,
        transformOrigin: "center bottom",
        width: 320,
        height: 380,
        position: "relative",
        flexShrink: 0,
      }}
    >
      <svg width="320" height="380" viewBox="0 0 320 380" style={{ overflow: "visible" }}>
        {/* Ground shadow */}
        <ellipse cx="155" cy="356" rx="92" ry="15" fill="rgba(19, 41, 61, 0.20)" />

        {/* Wagging tabby tail */}
        <g transform={`rotate(${tailWag} 215 270)`}>
          <path
            d="M 208 268 C 260 258, 286 218, 272 178 C 266 162, 248 164, 248 180 C 248 205, 232 232, 200 244 Z"
            fill="#F4932A"
            stroke={COLORS.navy}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M 255 210 L 273 203" stroke="#C86416" strokeWidth="6" strokeLinecap="round" />
          <path d="M 250 189 L 269 183" stroke="#C86416" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Legs, striped soccer socks & cleats */}
        <g>
          {/* Left leg */}
          <rect x="112" y="274" width="28" height="58" rx="14" fill="#F4932A" stroke={COLORS.navy} strokeWidth="5" />
          <rect x="112" y="298" width="28" height="32" rx="8" fill={COLORS.white} stroke={COLORS.navy} strokeWidth="4" />
          <rect x="114" y="305" width="24" height="6" fill={COLORS.skyTop} />
          <rect x="114" y="315" width="24" height="5" fill={COLORS.gold} />
          <path
            d="M 102 332 C 102 320, 142 320, 144 334 L 144 345 C 144 350, 102 350, 102 344 Z"
            fill={COLORS.navy}
            stroke={COLORS.navy}
            strokeWidth="4"
          />
          <rect x="108" y="334" width="16" height="5" rx="2.5" fill={COLORS.gold} />

          {/* Right leg */}
          <rect x="172" y="274" width="28" height="58" rx="14" fill="#F4932A" stroke={COLORS.navy} strokeWidth="5" />
          <rect x="172" y="298" width="28" height="32" rx="8" fill={COLORS.white} stroke={COLORS.navy} strokeWidth="4" />
          <rect x="174" y="305" width="24" height="6" fill={COLORS.skyTop} />
          <rect x="174" y="315" width="24" height="5" fill={COLORS.gold} />
          <path
            d="M 168 332 C 168 320, 210 320, 212 334 L 212 345 C 212 350, 168 350, 168 344 Z"
            fill={COLORS.navy}
            stroke={COLORS.navy}
            strokeWidth="4"
          />
          <rect x="188" y="334" width="16" height="5" rx="2.5" fill={COLORS.gold} />
        </g>

        {/* Navy soccer shorts */}
        <path
          d="M 104 252 L 208 252 L 216 292 L 166 292 L 156 276 L 146 292 L 96 292 Z"
          fill={COLORS.navy}
          stroke={COLORS.navy}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <line x1="103" y1="262" x2="209" y2="262" stroke={COLORS.gold} strokeWidth="4" />

        {/* Sporty #10 Jersey */}
        <path
          d="M 98 188 C 98 172, 214 172, 214 188 L 212 258 L 100 258 Z"
          fill={COLORS.skyTop}
          stroke={COLORS.navy}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Jersey gold stripe & white collar */}
        <path d="M 122 180 L 138 180 L 138 255 L 122 255 Z" fill="rgba(255,255,255,0.22)" />
        <path d="M 174 180 L 190 180 L 190 255 L 174 255 Z" fill="rgba(255,255,255,0.22)" />
        <path
          d="M 134 178 Q 156 198 178 178"
          fill="none"
          stroke={COLORS.white}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <text
          x="156"
          y="236"
          textAnchor="middle"
          fontFamily={DISPLAY_FONT}
          fontWeight="700"
          fontSize="36"
          fill={COLORS.gold}
          stroke={COLORS.navy}
          strokeWidth="2.5"
          transform={flipX ? "translate(312, 0) scale(-1, 1)" : undefined}
        >
          10
        </text>

        {/* Arms based on expression */}
        {expression === "celebrating" ? (
          <g>
            {/* Left arm raised */}
            <path
              d="M 102 198 C 72 178, 60 144, 70 120"
              fill="none"
              stroke="#F4932A"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M 102 198 C 72 178, 60 144, 70 120"
              fill="none"
              stroke={COLORS.navy}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="0 999"
            />
            <circle cx="70" cy="118" r="14" fill="#FFF3DC" stroke={COLORS.navy} strokeWidth="4.5" />
            {/* Right arm raised */}
            <path
              d="M 210 198 C 240 178, 252 144, 242 120"
              fill="none"
              stroke="#F4932A"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="242" cy="118" r="14" fill="#FFF3DC" stroke={COLORS.navy} strokeWidth="4.5" />
          </g>
        ) : expression === "pointing" ? (
          <g>
            {/* Left arm on hip */}
            <path
              d="M 102 198 C 76 212, 78 238, 102 246"
              fill="none"
              stroke="#F4932A"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="96" cy="244" r="12" fill="#FFF3DC" stroke={COLORS.navy} strokeWidth="4" />
            {/* Right arm pointing out */}
            <path
              d="M 210 198 C 242 194, 266 184, 286 174"
              fill="none"
              stroke="#F4932A"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="288" cy="173" r="13" fill="#FFF3DC" stroke={COLORS.navy} strokeWidth="4.5" />
          </g>
        ) : (
          <g>
            {/* Friendly relaxed arms */}
            <path
              d="M 102 198 C 78 214, 74 238, 86 254"
              fill="none"
              stroke="#F4932A"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="87" cy="256" r="13" fill="#FFF3DC" stroke={COLORS.navy} strokeWidth="4.5" />
            <path
              d="M 210 198 C 234 214, 238 238, 226 254"
              fill="none"
              stroke="#F4932A"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="225" cy="256" r="13" fill="#FFF3DC" stroke={COLORS.navy} strokeWidth="4.5" />
          </g>
        )}

        {/* Head Group */}
        <g transform={`rotate(${headTilt} 156 122)`}>
          {/* Left ear */}
          <polygon
            points="92,98 76,34 134,64"
            fill="#F4932A"
            stroke={COLORS.navy}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon points="94,88 86,48 122,68" fill="#FF8FA3" />

          {/* Right ear */}
          <polygon
            points="220,98 236,34 178,64"
            fill="#F4932A"
            stroke={COLORS.navy}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon points="218,88 226,48 190,68" fill="#FF8FA3" />

          {/* Head circle */}
          <ellipse cx="156" cy="122" rx="74" ry="64" fill="#F8A136" stroke={COLORS.navy} strokeWidth="5" />

          {/* Tabby forehead stripes */}
          <path d="M 156 62 L 156 80" stroke="#C86416" strokeWidth="7" strokeLinecap="round" />
          <path d="M 136 66 L 141 81" stroke="#C86416" strokeWidth="6" strokeLinecap="round" />
          <path d="M 176 66 L 171 81" stroke="#C86416" strokeWidth="6" strokeLinecap="round" />

          {/* Cream muzzle */}
          <ellipse cx="156" cy="144" rx="44" ry="28" fill="#FFF3DC" />

          {/* Rosy cheeks */}
          <ellipse cx="106" cy="136" rx="11" ry="7" fill="rgba(255, 92, 119, 0.45)" />
          <ellipse cx="206" cy="136" rx="11" ry="7" fill="rgba(255, 92, 119, 0.45)" />

          {/* Eyes */}
          <ellipse cx="128" cy="116" rx="13" ry="15" fill={COLORS.navy} />
          <circle cx="123" cy="111" r="5" fill={COLORS.white} />
          <circle cx="132" cy="121" r="2.5" fill={COLORS.white} />

          <ellipse cx="184" cy="116" rx="13" ry="15" fill={COLORS.navy} />
          <circle cx="179" cy="111" r="5" fill={COLORS.white} />
          <circle cx="188" cy="121" r="2.5" fill={COLORS.white} />

          {/* Eyebrows for curious expression */}
          {expression === "curious" && (
            <>
              <path d="M 114 96 Q 128 89 140 96" fill="none" stroke={COLORS.navy} strokeWidth="4.5" strokeLinecap="round" />
              <path d="M 172 90 Q 186 80 200 88" fill="none" stroke={COLORS.navy} strokeWidth="4.5" strokeLinecap="round" />
            </>
          )}

          {/* Cute nose */}
          <polygon points="148,132 164,132 156,141" fill={COLORS.coral} stroke={COLORS.navy} strokeWidth="3" strokeLinejoin="round" />

          {/* Mouth by expression */}
          {expression === "curious" ? (
            <path d="M 149 151 Q 156 146 164 152" fill="none" stroke={COLORS.navy} strokeWidth="4.5" strokeLinecap="round" />
          ) : expression === "celebrating" ? (
            <path d="M 138 145 Q 156 168 174 145 Z" fill={COLORS.coral} stroke={COLORS.navy} strokeWidth="4" strokeLinejoin="round" />
          ) : (
            <path
              d="M 140 146 Q 148 156 156 146 Q 164 156 172 146"
              fill="none"
              stroke={COLORS.navy}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* Whiskers */}
          <line x1="74" y1="126" x2="104" y2="130" stroke={COLORS.navy} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="72" y1="140" x2="103" y2="139" stroke={COLORS.navy} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="238" y1="126" x2="208" y2="130" stroke={COLORS.navy} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="240" y1="140" x2="209" y2="139" stroke={COLORS.navy} strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Expression floating accents */}
        {expression === "curious" && (
          <text
            x="248"
            y="62"
            fontFamily={DISPLAY_FONT}
            fontWeight="700"
            fontSize="54"
            fill={COLORS.gold}
            stroke={COLORS.navy}
            strokeWidth="3"
            transform={`scale(${sparkleScale})`}
            style={{ transformOrigin: "248px 46px" }}
          >
            ?
          </text>
        )}

        {expression === "celebrating" && (
          <g>
            <polygon
              points="52,72 58,86 73,88 61,98 65,112 52,104 39,112 43,98 31,88 46,86"
              fill={COLORS.gold}
              stroke={COLORS.navy}
              strokeWidth="3"
              transform={`scale(${sparkleScale})`}
              style={{ transformOrigin: "52px 92px" }}
            />
            <polygon
              points="262,62 267,74 280,76 270,84 273,97 262,90 251,97 254,84 244,76 257,74"
              fill={COLORS.gold}
              stroke={COLORS.navy}
              strokeWidth="3"
              transform={`scale(${sparkleScale})`}
              style={{ transformOrigin: "262px 80px" }}
            />
          </g>
        )}

        {/* Bouncing geometric soccer ball at feet */}
        {showBall && (
          <g transform={`translate(226, ${292 - ballBounce})`}>
            <circle cx="30" cy="30" r="28" fill={COLORS.white} stroke={COLORS.navy} strokeWidth="4.5" />
            <polygon points="30,17 41,25 37,38 23,38 19,25" fill={COLORS.navy} />
            <line x1="30" y1="17" x2="30" y2="4" stroke={COLORS.navy} strokeWidth="3" />
            <line x1="41" y1="25" x2="55" y2="20" stroke={COLORS.navy} strokeWidth="3" />
            <line x1="37" y1="38" x2="47" y2="51" stroke={COLORS.navy} strokeWidth="3" />
            <line x1="23" y1="38" x2="13" y2="51" stroke={COLORS.navy} strokeWidth="3" />
            <line x1="19" y1="25" x2="5" y2="20" stroke={COLORS.navy} strokeWidth="3" />
          </g>
        )}
      </svg>
    </div>
  );
};

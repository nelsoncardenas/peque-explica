import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "../theme";
import type { IconName } from "../types";
import { SoccerBall } from "./SoccerBall";

export interface TopicIconProps {
  name: IconName;
  size?: number;
  color?: string;
  animate?: boolean;
  phaseOffset?: number;
}

export const TopicIcon: React.FC<TopicIconProps> = ({
  name,
  size = 64,
  color,
  animate = false,
  phaseOffset = 0,
}) => {
  const frame = useCurrentFrame();

  if (name === "soccer-ball") {
    return <SoccerBall size={size} bounce={animate} phaseOffset={phaseOffset} />;
  }

  const bobY = animate ? Math.sin((frame + phaseOffset) * 0.12) * 4 : 0;
  const rot = animate ? Math.sin((frame + phaseOffset) * 0.08) * 5 : 0;
  const stroke = COLORS.navy;

  const renderGlyph = () => {
    switch (name) {
      case "star":
        return (
          <polygon
            points="32,6 39,22 57,24 43,36 47,54 32,45 17,54 21,36 7,24 25,22"
            fill={color ?? COLORS.gold}
            stroke={stroke}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        );
      case "bolt":
        return (
          <polygon
            points="36,4 12,35 28,35 24,60 52,27 36,27"
            fill={color ?? COLORS.gold}
            stroke={stroke}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        );
      case "rocket":
        return (
          <g>
            <path
              d="M32 6 C44 14, 48 28, 46 44 L18 44 C16 28, 20 14, 32 6 Z"
              fill={color ?? COLORS.cream}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M18 34 L8 46 L18 46 Z" fill={COLORS.coral} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M46 34 L56 46 L46 46 Z" fill={COLORS.coral} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <circle cx="32" cy="25" r="7" fill={COLORS.skyTop} stroke={stroke} strokeWidth="3.5" />
            <path d="M24 46 L32 60 L40 46 Z" fill={COLORS.orange} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        );
      case "planet":
        return (
          <g>
            <ellipse
              cx="32"
              cy="34"
              rx="28"
              ry="10"
              transform="rotate(-18 32 34)"
              fill="none"
              stroke={COLORS.gold}
              strokeWidth="6"
            />
            <circle cx="32" cy="32" r="17" fill={color ?? COLORS.purple} stroke={stroke} strokeWidth="4" />
            <path d="M18 28 Q32 22 46 28" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" strokeLinecap="round" />
            <path
              d="M9 41 Q32 49 55 27"
              fill="none"
              stroke={stroke}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        );
      case "volcano":
        return (
          <g>
            <path
              d="M8 56 L24 22 L40 22 L56 56 Z"
              fill={color ?? "#795548"}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M24 22 L28 32 L32 26 L36 33 L40 22 Z"
              fill={COLORS.orange}
              stroke={stroke}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M32 20 C24 14, 22 8, 28 6 C32 4, 34 10, 38 6 C44 8, 40 16, 32 20 Z"
              fill={COLORS.coral}
              stroke={stroke}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="14" r="3.5" fill={COLORS.gold} stroke={stroke} strokeWidth="2.5" />
            <circle cx="47" cy="13" r="3.5" fill={COLORS.gold} stroke={stroke} strokeWidth="2.5" />
          </g>
        );
      case "flame":
        return (
          <g>
            <path
              d="M32 6 C46 18, 52 30, 50 42 C48 53, 41 58, 32 58 C23 58, 16 53, 14 42 C12 31, 20 22, 24 18 C24 24, 28 24, 29 18 C30 13, 31 9, 32 6 Z"
              fill={color ?? COLORS.orange}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M32 30 C39 36, 40 46, 32 52 C24 46, 25 36, 32 30 Z"
              fill={COLORS.gold}
              stroke={stroke}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
        );
      case "leaf":
        return (
          <g>
            <path
              d="M12 52 C12 24, 28 10, 54 10 C54 36, 40 52, 12 52 Z"
              fill={color ?? COLORS.pitchGreen}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M12 52 L44 20" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            <path d="M24 40 L24 28" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M33 31 L43 31" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case "water":
        return (
          <g>
            <path
              d="M32 6 C32 6, 52 28, 52 40 C52 51, 43 58, 32 58 C21 58, 12 51, 12 40 C12 28, 32 6, 32 6 Z"
              fill={color ?? COLORS.skyTop}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M23 41 C23 46, 27 50, 32 50" fill="none" stroke={COLORS.white} strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case "atom":
        return (
          <g>
            <ellipse cx="32" cy="32" rx="26" ry="11" fill="none" stroke={stroke} strokeWidth="3.5" />
            <ellipse cx="32" cy="32" rx="26" ry="11" transform="rotate(60 32 32)" fill="none" stroke={stroke} strokeWidth="3.5" />
            <ellipse cx="32" cy="32" rx="26" ry="11" transform="rotate(120 32 32)" fill="none" stroke={stroke} strokeWidth="3.5" />
            <circle cx="32" cy="32" r="8" fill={color ?? COLORS.teal} stroke={stroke} strokeWidth="3.5" />
          </g>
        );
      case "lightbulb":
        return (
          <g>
            <path
              d="M32 8 C20 8, 13 17, 13 27 C13 35, 19 40, 22 45 L42 45 C45 40, 51 35, 51 27 C51 17, 44 8, 32 8 Z"
              fill={color ?? COLORS.gold}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <rect x="23" y="46" width="18" height="6" rx="3" fill={COLORS.cream} stroke={stroke} strokeWidth="3.5" />
            <rect x="26" y="53" width="12" height="5" rx="2.5" fill={COLORS.navySoft} stroke={stroke} strokeWidth="3" />
          </g>
        );
      case "magnifying-glass":
        return (
          <g>
            <line x1="42" y1="42" x2="57" y2="57" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
            <circle cx="27" cy="27" r="19" fill={color ?? "#D6F1FF"} stroke={stroke} strokeWidth="4.5" />
            <path d="M18 22 A11 11 0 0 1 28 15" fill="none" stroke={COLORS.white} strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case "heart":
        return (
          <path
            d="M32 56 C32 56, 8 41, 8 23 C8 13, 16 8, 24 10 C28 11, 31 15, 32 18 C33 15, 36 11, 40 10 C48 8, 56 13, 56 23 C56 41, 32 56, 32 56 Z"
            fill={color ?? COLORS.coral}
            stroke={stroke}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        );
      case "book":
        return (
          <g>
            <path d="M8 14 Q20 10 32 16 L32 52 Q20 46 8 50 Z" fill={color ?? COLORS.skyMid} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <path d="M56 14 Q44 10 32 16 L32 52 Q44 46 56 50 Z" fill={COLORS.cream} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          </g>
        );
      case "gear":
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill={color ?? COLORS.gold} stroke={stroke} strokeWidth="4" strokeDasharray="8 5" />
            <circle cx="32" cy="32" r="14" fill={color ?? COLORS.gold} stroke={stroke} strokeWidth="4" />
            <circle cx="32" cy="32" r="6" fill={COLORS.cream} stroke={stroke} strokeWidth="3.5" />
          </g>
        );
      case "trophy":
        return (
          <g>
            <path d="M16 12 L48 12 L45 32 C44 40, 38 44, 32 44 C26 44, 20 40, 19 32 Z" fill={color ?? COLORS.gold} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <path d="M16 16 C8 16, 8 30, 18 30" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            <path d="M48 16 C56 16, 56 30, 46 30" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            <rect x="28" y="44" width="8" height="8" fill={COLORS.goldDark} stroke={stroke} strokeWidth="3.5" />
            <rect x="18" y="52" width="28" height="6" rx="3" fill={COLORS.navy} />
          </g>
        );
      case "compass":
        return (
          <g>
            <circle cx="32" cy="32" r="24" fill={COLORS.cream} stroke={stroke} strokeWidth="4.5" />
            <polygon points="32,14 39,32 32,36 25,32" fill={color ?? COLORS.coral} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="32,50 39,32 32,28 25,32" fill={COLORS.skyTop} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="4" fill={COLORS.gold} stroke={stroke} strokeWidth="2.5" />
          </g>
        );
      case "dino":
        return (
          <g>
            <path
              d="M14 54 L14 36 C14 26, 22 20, 32 20 L38 20 L38 12 C38 8, 52 8, 54 14 C56 20, 48 26, 42 26 L42 54 L34 54 L34 42 L24 42 L24 54 Z"
              fill={color ?? COLORS.pitchGreen}
              stroke={stroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="46" cy="15" r="2.5" fill={stroke} />
          </g>
        );
      case "sparkles":
        return (
          <g>
            <path d="M30 8 L35 25 L52 30 L35 35 L30 52 L25 35 L8 30 L25 25 Z" fill={color ?? COLORS.gold} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <path d="M49 8 L51 15 L58 17 L51 19 L49 26 L47 19 L40 17 L47 15 Z" fill={COLORS.coral} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        );
      case "question":
        return (
          <g>
            <circle cx="32" cy="32" r="24" fill={color ?? COLORS.gold} stroke={stroke} strokeWidth="4.5" />
            <path d="M24 24 C24 18, 40 18, 40 25 C40 31, 32 31, 32 37" fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
            <circle cx="32" cy="46" r="3.5" fill={stroke} />
          </g>
        );
      case "check":
        return (
          <g>
            <circle cx="32" cy="32" r="24" fill={color ?? COLORS.pitchGreen} stroke={stroke} strokeWidth="4.5" />
            <path d="M20 33 L28 41 L45 23" fill="none" stroke={COLORS.white} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case "warning":
        return (
          <g>
            <polygon points="32,8 57,54 7,54" fill={color ?? COLORS.gold} stroke={stroke} strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="32" y1="24" x2="32" y2="39" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
            <circle cx="32" cy="47" r="3.2" fill={stroke} />
          </g>
        );
    }
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${bobY}px) rotate(${rot}deg)`,
        flexShrink: 0,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" style={{ overflow: "visible" }}>
        {renderGlyph()}
      </svg>
    </div>
  );
};

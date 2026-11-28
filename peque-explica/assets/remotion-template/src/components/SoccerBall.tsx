import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

interface SoccerBallProps {
  size?: number;
  spin?: boolean;
  bounce?: boolean;
  phaseOffset?: number;
}

export const SoccerBall: React.FC<SoccerBallProps> = ({
  size = 56,
  spin = false,
  bounce = false,
  phaseOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const angle = spin ? ((frame + phaseOffset) * 3.5) % 360 : 0;
  const bounceY = bounce ? -Math.abs(Math.sin((frame + phaseOffset) * 0.14)) * 12 : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{
        transform: `translateY(${bounceY}px) rotate(${angle}deg)`,
        overflow: "visible",
        flexShrink: 0,
      }}
    >
      <circle cx="50" cy="50" r="46" fill={COLORS.white} stroke={COLORS.navy} strokeWidth="5" />
      {/* Soft crescent shadow */}
      <path
        d="M 80 20 A 44 44 0 0 1 24 85 A 46 46 0 0 0 80 20 Z"
        fill="#DCE8F2"
      />
      {/* Center pentagon */}
      <polygon
        points="50,31 68,44 61,65 39,65 32,44"
        fill={COLORS.navy}
      />
      {/* Seam lines */}
      <line x1="50" y1="31" x2="50" y2="7" stroke={COLORS.navy} strokeWidth="3.5" />
      <line x1="68" y1="44" x2="91" y2="36" stroke={COLORS.navy} strokeWidth="3.5" />
      <line x1="61" y1="65" x2="77" y2="85" stroke={COLORS.navy} strokeWidth="3.5" />
      <line x1="39" y1="65" x2="23" y2="85" stroke={COLORS.navy} strokeWidth="3.5" />
      <line x1="32" y1="44" x2="9" y2="36" stroke={COLORS.navy} strokeWidth="3.5" />
      {/* Edge patches */}
      <polygon points="41,6 59,6 50,15" fill={COLORS.navy} />
      <polygon points="88,28 95,43 83,38" fill={COLORS.navy} />
      <polygon points="12,28 5,43 17,38" fill={COLORS.navy} />
      {/* Specular highlight */}
      <ellipse cx="34" cy="24" rx="10" ry="6" transform="rotate(-25 34 24)" fill="rgba(255,255,255,0.85)" />
    </svg>
  );
};

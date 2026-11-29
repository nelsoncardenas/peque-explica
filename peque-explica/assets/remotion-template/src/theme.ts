import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import type { ThemeId } from "./types";

export const COLORS = {
  skyTop: "#1E90FF",
  skyMid: "#62BDFC",
  skyBottom: "#D6F1FF",
  pitchGreen: "#2ECC71",
  pitchMid: "#27B863",
  pitchDark: "#1C8E4B",
  gold: "#FFC83D",
  goldDark: "#E6A500",
  orange: "#FF6B35",
  orangeDark: "#DF4E1B",
  coral: "#FF5C77",
  navy: "#13293D",
  navySoft: "#224463",
  cream: "#FFFDF5",
  white: "#FFFFFF",
  blueBadge: "#1565C0",
  purple: "#7C4DFF",
  teal: "#00A896",
  mint: "#E6FAF5",
} as const;

export const DISPLAY_FONT = "'Fredoka', 'Nunito', sans-serif";
export const BODY_FONT = "'Nunito', 'Fredoka', sans-serif";

export const SAFE_ZONES = {
  topBarHeight: 84,
  captionBottomPadding: 185,
  sidePadding: 72,
} as const;

export const BOUNCY_SPRING = {
  damping: 12,
  stiffness: 140,
  mass: 0.9,
} as const;

export const SNAPPY_SPRING = {
  damping: 16,
  stiffness: 200,
  mass: 0.8,
} as const;

export const GENTLE_SPRING = {
  damping: 20,
  stiffness: 100,
  mass: 1.0,
} as const;

export interface ThemePalette {
  id: ThemeId;
  isDark: boolean;
  bgGradient: string;
  headlineColor: string;
  headlineShadow: string;
  sublineColor: string;
  cardBg: string;
  cardAltBg: string;
  cardBorder: string;
  cardShadow: string;
  chipBg: string;
  accentColors: readonly [string, string, string, string];
  primaryBadge: string;
  secondaryBadge: string;
  successBannerBg: string;
  pillBg: string;
  pillBorder: string;
  topPillBg: string;
}

export const THEMES: Record<ThemeId, ThemePalette> = {
  pitch: {
    id: "pitch",
    isDark: false,
    bgGradient: `linear-gradient(180deg, ${COLORS.skyTop} 0%, ${COLORS.skyMid} 42%, ${COLORS.skyBottom} 76%, ${COLORS.pitchGreen} 76%, ${COLORS.pitchMid} 100%)`,
    headlineColor: COLORS.navy,
    headlineShadow: "0 3px 0 rgba(255,255,255,0.85)",
    sublineColor: COLORS.blueBadge,
    cardBg: COLORS.cream,
    cardAltBg: "#FFF6D6",
    cardBorder: COLORS.navy,
    cardShadow: "0 12px 0 #13293D",
    chipBg: "#E8F6FF",
    accentColors: [COLORS.orange, COLORS.blueBadge, COLORS.pitchDark, COLORS.coral],
    primaryBadge: COLORS.orange,
    secondaryBadge: COLORS.blueBadge,
    successBannerBg: COLORS.pitchDark,
    pillBg: "rgba(19, 41, 61, 0.93)",
    pillBorder: COLORS.gold,
    topPillBg: "rgba(19, 41, 61, 0.84)",
  },
  sky: {
    id: "sky",
    isDark: false,
    bgGradient: "linear-gradient(180deg, #3498FF 0%, #7CCBFF 52%, #E5F6FF 100%)",
    headlineColor: COLORS.navy,
    headlineShadow: "0 3px 0 rgba(255,255,255,0.88)",
    sublineColor: "#1565C0",
    cardBg: COLORS.cream,
    cardAltBg: "#FFF5D6",
    cardBorder: COLORS.navy,
    cardShadow: "0 12px 0 #13293D",
    chipBg: "#E6F4FF",
    accentColors: ["#FF6B35", "#1976D2", "#00A896", "#FF5C77"],
    primaryBadge: "#FF6B35",
    secondaryBadge: "#1976D2",
    successBannerBg: "#00897B",
    pillBg: "rgba(19, 41, 61, 0.93)",
    pillBorder: COLORS.gold,
    topPillBg: "rgba(19, 41, 61, 0.84)",
  },
  space: {
    id: "space",
    isDark: true,
    bgGradient: "linear-gradient(180deg, #12123A 0%, #1F1D5B 55%, #312573 100%)",
    headlineColor: "#FFFDF5",
    headlineShadow: "0 4px 0 rgba(18, 18, 58, 0.85)",
    sublineColor: "#FFE082",
    cardBg: "#FFFDF7",
    cardAltBg: "#F3EDFF",
    cardBorder: "#13293D",
    cardShadow: "0 12px 0 #0B0B24",
    chipBg: "#EAE4FF",
    accentColors: ["#FF6B35", "#7C4DFF", "#00B8D4", "#FF5C77"],
    primaryBadge: "#FF6B35",
    secondaryBadge: "#7C4DFF",
    successBannerBg: "#5E35B1",
    pillBg: "rgba(11, 11, 36, 0.94)",
    pillBorder: COLORS.gold,
    topPillBg: "rgba(255, 255, 255, 0.14)",
  },
  nature: {
    id: "nature",
    isDark: false,
    bgGradient: "linear-gradient(180deg, #4FB6FF 0%, #A9E4FF 52%, #E9F9E5 100%)",
    headlineColor: COLORS.navy,
    headlineShadow: "0 3px 0 rgba(255,255,255,0.88)",
    sublineColor: "#1B6B46",
    cardBg: COLORS.cream,
    cardAltBg: "#FFF4D9",
    cardBorder: COLORS.navy,
    cardShadow: "0 12px 0 #13293D",
    chipBg: "#E6F7EC",
    accentColors: ["#E65100", "#1E88E5", "#2E7D32", "#D84315"],
    primaryBadge: "#E65100",
    secondaryBadge: "#2E7D32",
    successBannerBg: "#2E7D32",
    pillBg: "rgba(19, 41, 61, 0.93)",
    pillBorder: COLORS.gold,
    topPillBg: "rgba(19, 41, 61, 0.84)",
  },
  ocean: {
    id: "ocean",
    isDark: false,
    bgGradient: "linear-gradient(180deg, #00A6E8 0%, #37C6F4 48%, #B8F0FF 100%)",
    headlineColor: COLORS.navy,
    headlineShadow: "0 3px 0 rgba(255,255,255,0.82)",
    sublineColor: "#005F8C",
    cardBg: COLORS.cream,
    cardAltBg: "#E7FAFF",
    cardBorder: COLORS.navy,
    cardShadow: "0 12px 0 #13293D",
    chipBg: "#DEF7FF",
    accentColors: ["#FF6B35", "#0277BD", "#00897B", "#FF5C77"],
    primaryBadge: "#FF6B35",
    secondaryBadge: "#0277BD",
    successBannerBg: "#00796B",
    pillBg: "rgba(19, 41, 61, 0.93)",
    pillBorder: COLORS.gold,
    topPillBg: "rgba(19, 41, 61, 0.84)",
  },
  lab: {
    id: "lab",
    isDark: false,
    bgGradient: "linear-gradient(180deg, #D9F7F0 0%, #EAF9FF 55%, #F6F3FF 100%)",
    headlineColor: COLORS.navy,
    headlineShadow: "0 3px 0 rgba(255,255,255,0.9)",
    sublineColor: "#512DA8",
    cardBg: COLORS.white,
    cardAltBg: "#FFF7DB",
    cardBorder: COLORS.navy,
    cardShadow: "0 12px 0 #13293D",
    chipBg: "#EDE7FF",
    accentColors: ["#7C4DFF", "#00A896", "#FF6B35", "#1565C0"],
    primaryBadge: "#7C4DFF",
    secondaryBadge: "#00A896",
    successBannerBg: "#00897B",
    pillBg: "rgba(19, 41, 61, 0.93)",
    pillBorder: COLORS.gold,
    topPillBg: "rgba(19, 41, 61, 0.86)",
  },
};

export function getThemePalette(theme?: ThemeId): ThemePalette {
  return THEMES[theme ?? "sky"] ?? THEMES.sky;
}

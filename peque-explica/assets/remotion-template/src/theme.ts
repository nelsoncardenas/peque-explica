import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";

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

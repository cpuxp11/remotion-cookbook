// ============================================================
// LOTO Safety Education — Design Tokens & Constants
// ============================================================

// --- Colors ---
export const COLORS = {
  bg: "#F1F3F2",
  bgDark: "#1A1A1A",
  text: "#1A1A1A",
  textLight: "#FFFFFF",
  accent: "#FFEB00",
  danger: "#FF3B30",
  success: "#34C759",
  muted: "#6B7280",
  surface: "#FFFFFF",
  surfaceDark: "#2A2A2A",
  highlight: "#FFEB00",
  cardBg: "#FFFFFF",
  cardBorder: "#E5E7EB",
} as const;

// --- Typography (1920x1080 landscape) ---
export const TYPE = {
  hero: { size: 180, lineHeight: 1.0, letterSpacing: "-0.02em", weight: 900 },
  impact: { size: 88, lineHeight: 1.15, letterSpacing: "-0.02em", weight: 800 },
  title: { size: 72, lineHeight: 1.2, letterSpacing: "-0.01em", weight: 700 },
  subtitle: { size: 48, lineHeight: 1.3, letterSpacing: "0em", weight: 600 },
  body: { size: 40, lineHeight: 1.4, letterSpacing: "0.01em", weight: 500 },
  label: { size: 36, lineHeight: 1.3, letterSpacing: "0.02em", weight: 600 },
  caption: { size: 28, lineHeight: 1.3, letterSpacing: "0.02em", weight: 500 },
} as const;

// --- Layout (1920x1080) ---
export const LAYOUT = {
  width: 1920,
  height: 1080,
  padX: 160,
  padY: 80,
  centerX: 960,
  centerY: 540,
} as const;

// --- Spring Presets ---
export const SPRING = {
  smooth: { damping: 200 },
  snappy: { damping: 20, stiffness: 200 },
  bouncy: { damping: 8 },
  heavy: { damping: 15, stiffness: 80, mass: 2 },
} as const;

// --- Scene Durations (frames @ 30fps) ---
export const SCENE_FRAMES = {
  intro: 900,         // Scene 1: 30s
  titleCard: 150,     // Scene 2: 5s
  toc: 300,           // Scene 3: 10s
  legalBasis: 1200,   // Scene 4: 40s
  definition: 900,    // Scene 5: 30s
  purpose: 450,       // Scene 6: 15s
  accidents: 1200,    // Scene 7: 40s
  procedure: 1500,    // Scene 8: 50s
  application: 600,   // Scene 9: 20s
  outro: 450,         // Scene 10: 15s
} as const;

// --- Transition duration ---
export const T = 15; // transition overlap frames

// --- Total frames calculation ---
// TOTAL = sum(scenes) - (sceneCount - 1) * T
export const LOTO_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;
// = 7650 - 9*15 = 7650 - 135 = 7515 frames ≈ 250.5s ≈ 4:10

// --- Font ---
export const FONT_FAMILY = "'Pretendard Variable', Pretendard, -apple-system, sans-serif";

// --- Font face CSS (loaded in index.html or via loadFont) ---
export const PRETENDARD_CSS = "https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

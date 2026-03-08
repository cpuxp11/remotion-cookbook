// theme.ts — AiJobCheatKeyV3 design tokens
// Erik Spiekermann Typography-First redesign
// 1080×1920 Reels/Shorts vertical, 30fps

// --- Colors (5 ONLY) ---
export const COLOR = {
  ink: '#1A1A1A',       // headlines, body text
  paper: '#F2EFEA',     // background
  accent: '#2B7A4F',    // emphasis, numbers, key words (darker green)
  quiet: '#9A9590',     // secondary text, descriptions
  white: '#FFFFFF',     // terminal text, card bg (terminal only)
} as const;

// --- Typography (√2 Scale, 5 levels ONLY) ---
export const TYPE = {
  hero:     { fontSize: 120, lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 900 as const },
  title:    { fontSize: 84,  lineHeight: 1.15, letterSpacing: '-0.01em', fontWeight: 700 as const },
  subtitle: { fontSize: 60,  lineHeight: 1.25, letterSpacing: '0em',     fontWeight: 600 as const },
  body:     { fontSize: 42,  lineHeight: 1.45, letterSpacing: '0.01em',  fontWeight: 400 as const },
  caption:  { fontSize: 30,  lineHeight: 1.4,  letterSpacing: '0.02em',  fontWeight: 400 as const },
} as const;

// --- Font Families ---
export const FONT = {
  primary: "'Pretendard', 'Noto Sans KR', sans-serif",
  code: "'JetBrains Mono', 'Fira Code', monospace",
} as const;

// --- Spring (ONE config: smooth, no bounce) ---
export const SPRING = {
  smooth: { damping: 200 },
} as const;

// --- Layout Grid ---
export const LAYOUT = {
  width: 1080,
  height: 1920,
  marginX: 100,        // left & right margin
  contentWidth: 880,   // 1080 - 200
  safeTop: 250,
  safeBottom: 300,
  baselineUnit: 63,    // 42px * 1.5 lineHeight
} as const;

// --- Scene Durations (raw frames) ---
export const SCENE_FRAMES = {
  title:    120,  // Scene 1
  concerns: 240,  // Scene 2
  steps:    300,  // Scene 3
  terminal: 240,  // Scene 4
  courses:  210,  // Scene 5
  host:     120,  // Scene 6
  cta:      120,  // Scene 7
} as const;

// --- Transitions ---
// All 6 transitions: fade 15f
export const TRANSITION_FRAMES = 15;

// TOTAL_FRAMES calculation:
// Raw sum = 120+240+300+240+210+120+120 = 1350
// 6 transitions × 15f = 90
// TOTAL = 1350 - 90 = 1260
const TOTAL_SCENE_FRAMES =
  SCENE_FRAMES.title +
  SCENE_FRAMES.concerns +
  SCENE_FRAMES.steps +
  SCENE_FRAMES.terminal +
  SCENE_FRAMES.courses +
  SCENE_FRAMES.host +
  SCENE_FRAMES.cta;

export const TOTAL_FRAMES = TOTAL_SCENE_FRAMES - 6 * TRANSITION_FRAMES;
// = 1350 - 90 = 1260

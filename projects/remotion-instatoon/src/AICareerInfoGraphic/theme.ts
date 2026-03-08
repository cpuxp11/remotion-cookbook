// ── AI Career InfoGraphic — Theme & Frame Constants ──────────────────────────

export const FPS = 30;

// Scene durations (frames)
const S1 = 150; // Hook
const S2 = 150; // 자소서
const S3 = 150; // 면접
const S4 = 150; // 포트폴리오
const S5 = 150; // 강사 소개
const S6 = 120; // CTA

const T = 15; // transition frames

// TOTAL_FRAMES = sum(scenes) - (n-1) * transition
export const TOTAL_FRAMES = S1 + S2 + S3 + S4 + S5 + S6 - 5 * T;
// = 870 - 75 = 795

export const SCENE_DURATIONS = [S1, S2, S3, S4, S5, S6] as const;
export const TRANSITION_FRAMES = T;

// Design tokens
export const COLORS = {
  bg: "#FFFFFF",
  surface: "#F5F5F5",
  surfaceDeep: "#EBEBEB",
  fg: "#1A1A1A",
  muted: "#888888",
  mutedLight: "#BBBBBB",
  accent: "#FF6B35",
  accentLight: "#FFE8DF",
  white: "#FFFFFF",
} as const;

export const FONT = {
  family: '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
} as const;

// Spring presets
export const SPRING = {
  smooth:  { damping: 200 },
  snappy:  { damping: 20, stiffness: 200 },
  bouncy:  { damping: 8 },
  heavy:   { damping: 15, stiffness: 80, mass: 2 },
} as const;

// Typography scale (1080x1920 reels)
export const TYPE = {
  hero:     88,
  title:    72,
  subtitle: 52,
  body:     40,
  label:    36,
  caption:  28,
} as const;

// Safe zone
export const SAFE = {
  top: 260,
  bottom: 260,
  left: 80,
  right: 130,
} as const;

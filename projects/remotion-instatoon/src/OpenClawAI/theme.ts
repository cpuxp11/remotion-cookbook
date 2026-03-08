// ─── Fonts ─────────────────────────────────────────────
export const FONT = {
  display: 'Pretendard',
  body: 'Pretendard',
} as const;

// ─── Colors (Pink / Dark Neon Pink) ──────────────────────
export const COLOR = {
  bg: '#0F0A12',
  bgAlt: '#120D16',
  surface: 'rgba(255,255,255,0.05)',
  // Primary accent: hot pink
  accent: '#FF6B9D',
  accentGlow: 'rgba(255,107,157,0.25)',
  accentDim: 'rgba(255,107,157,0.12)',
  // Secondary: deep magenta pink (for problem/emphasis)
  orange: '#FF4D94',
  orangeGlow: 'rgba(255,77,148,0.25)',
  // Tertiary: pastel pink for special highlight
  gold: '#FFB5D4',
  goldGlow: 'rgba(255,181,212,0.25)',
  // Text hierarchy
  text: '#F5F5F5',
  textSub: '#D4B8C8',
  textMuted: '#A07090',
  // Card/surface
  card: 'rgba(255,107,157,0.07)',
  cardBorder: 'rgba(255,107,157,0.25)',
} as const;

// ─── Spring Configs ─────────────────────────────────────
export const SPR = {
  smooth:   { damping: 200 },
  snappy:   { damping: 20, stiffness: 200 },
  bouncy:   { damping: 8 },
  heavy:    { damping: 15, stiffness: 80, mass: 2 },
  slam:     { damping: 12, stiffness: 300, mass: 0.8 },
  elastic:  { damping: 6, stiffness: 250 },
} as const;

// ─── Layout ─────────────────────────────────────────────
export const LAYOUT = {
  width: 1080,
  height: 1920,
  safeTop: 250,
  safeBottom: 250,
  safeLeft: 80,
  safeRight: 130,
  padding: 80,
  titleTop: 280,
  chartTop: 480,
  sourceBottom: 280,
} as const;

// ─── TYPE Scale ─────────────────────────────────────────
export const TYPE = {
  hero:     { size: 220, lineHeight: 1.0,  letterSpacing: '-0.02em' },
  impact:   { size: 88,  lineHeight: 1.15, letterSpacing: '-0.02em' },
  title:    { size: 72,  lineHeight: 1.2,  letterSpacing: '-0.01em' },
  subtitle: { size: 48,  lineHeight: 1.3,  letterSpacing: '0em' },
  body:     { size: 40,  lineHeight: 1.4,  letterSpacing: '0.01em' },
  label:    { size: 36,  lineHeight: 1.3,  letterSpacing: '0.02em' },
  caption:  { size: 28,  lineHeight: 1.3,  letterSpacing: '0.02em' },
} as const;

// ─── Timing ─────────────────────────────────────────────
// Scene 1 Hook:     120 frames (4s)
// Scene 2 Problem:  120 frames (4s)
// Scene 3 Solution: 120 frames (4s)
// Scene 4 Demo:     120 frames (4s)
// Scene 5 Result:   120 frames (4s)
// Scene 6 CTA:      120 frames (4s)
// 5 transitions x 15 frames = 75
// Total = 6*120 - 75 = 645 frames = 21.5s

export const SCENE_FRAMES = {
  hook:     120,
  problem:  120,
  solution: 120,
  demo:     120,
  result:   120,
  cta:      120,
  transition: 15,
} as const;

export const FPS = 30;

export const TOTAL_FRAMES =
  SCENE_FRAMES.hook +
  SCENE_FRAMES.problem +
  SCENE_FRAMES.solution +
  SCENE_FRAMES.demo +
  SCENE_FRAMES.result +
  SCENE_FRAMES.cta -
  5 * SCENE_FRAMES.transition;
// = 720 - 75 = 645 frames

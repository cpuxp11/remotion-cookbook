// ─── Fonts ─────────────────────────────────────────────
export const FONT = {
  display: 'OngleipParkDahyeon',
  body: 'OngleipParkDahyeon',
} as const;

// ─── Colors (Vibe Coding / Dark Neon) ──────────────────
export const COLOR = {
  bg: '#0A0A0F',
  bgAlt: '#0D0D14',
  surface: 'rgba(255,255,255,0.05)',
  accent: '#FF6B35',      // warm orange
  accentGlow: 'rgba(255,107,53,0.25)',
  highlight: '#4ECDC4',   // teal
  highlightGlow: 'rgba(78,205,196,0.25)',
  gold: '#FFD43B',        // yellow for emphasis
  text: '#F5F5F5',
  textSub: '#B8B8B8',
  textMuted: '#888888',
} as const;

// ─── Spring Configs ────────────────────────────────────
export const SPR = {
  smooth:   { damping: 200 },
  snappy:   { damping: 20, stiffness: 200 },
  bouncy:   { damping: 8 },
  heavy:    { damping: 15, stiffness: 80, mass: 2 },
  slam:     { damping: 12, stiffness: 300, mass: 0.8 },
  elastic:  { damping: 6, stiffness: 250 },
} as const;

// ─── Layout ────────────────────────────────────────────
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

// ─── TYPE Scale ────────────────────────────────────────
export const TYPE = {
  hero:     { size: 220, lineHeight: 1.0, letterSpacing: '-0.02em' },
  impact:   { size: 88,  lineHeight: 1.15, letterSpacing: '-0.02em' },
  title:    { size: 72,  lineHeight: 1.2,  letterSpacing: '-0.01em' },
  subtitle: { size: 48,  lineHeight: 1.3,  letterSpacing: '0em' },
  body:     { size: 40,  lineHeight: 1.4,  letterSpacing: '0.01em' },
  label:    { size: 36,  lineHeight: 1.3,  letterSpacing: '0.02em' },
  caption:  { size: 28,  lineHeight: 1.3,  letterSpacing: '0.02em' },
} as const;

// ─── Timing ────────────────────────────────────────────
// Scene 1 Hook:    120 frames (4s)
// Scene 2 Contrast:120 frames (4s)
// Scene 3 Praise:  120 frames (4s)
// Scene 4 Badge:   120 frames (4s)
// Scene 5 Outro:   120 frames (4s)
// 4 transitions x 15 frames = 60
// Total = 5*120 - 60 = 540 frames = 18s

export const SCENE_FRAMES = {
  hook:     120,
  contrast: 120,
  praise:   120,
  badge:    120,
  outro:    120,
  transition: 15,
} as const;

export const FPS = 30;

export const TOTAL_FRAMES =
  SCENE_FRAMES.hook +
  SCENE_FRAMES.contrast +
  SCENE_FRAMES.praise +
  SCENE_FRAMES.badge +
  SCENE_FRAMES.outro -
  4 * SCENE_FRAMES.transition;
// = 600 - 60 = 540 frames

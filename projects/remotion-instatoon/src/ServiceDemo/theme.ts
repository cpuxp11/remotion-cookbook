import { loadFont as loadNotoSansKR } from '@remotion/google-fonts/NotoSansKR';

// ─── Fonts ─────────────────────────────────────────────
const { fontFamily: notoSansKR } = loadNotoSansKR();

export const FONT = {
  display: notoSansKR,
  body: notoSansKR,
} as const;

// ─── Colors ────────────────────────────────────────────
export const COLOR = {
  bg: '#F5F5F7',
  surface: '#FFFFFF',
  text: '#1D1D1F',
  textSub: '#6E6E73',
  accent: '#0071E3',
  accentDark: '#0055B3',
  success: '#34C759',
  warning: '#FF9F0A',
  error: '#FF3B30',
  yellow: '#FFD60A',
  darkBg: '#1D1D1F',
  darkBlue: '#0A40A0',
} as const;

// ─── Spring Configs ────────────────────────────────────
export const SPR = {
  bouncy: { damping: 10, stiffness: 180 },
  snappy: { damping: 20, stiffness: 200 },
  smooth: { damping: 200 },
  cursor: { damping: 30 },
} as const;

// ─── Type Scale ────────────────────────────────────────
export const TYPE = {
  hero:     { size: 76,  lineHeight: 1.15, letterSpacing: '-0.02em' },
  title:    { size: 72,  lineHeight: 1.2,  letterSpacing: '-0.01em' },
  subtitle: { size: 48,  lineHeight: 1.3,  letterSpacing: '0em'     },
  body:     { size: 40,  lineHeight: 1.4,  letterSpacing: '0.01em'  },
  label:    { size: 36,  lineHeight: 1.3,  letterSpacing: '0.02em'  },
  caption:  { size: 28,  lineHeight: 1.3,  letterSpacing: '0.02em'  },
} as const;

// ─── Layout ────────────────────────────────────────────
export const LAYOUT = {
  width: 1080,
  height: 1920,
  padding: 60,
} as const;

// ─── Timing (per spec) ─────────────────────────────────
// Scene 1: Hook        0-90f   (90f = 3s)
// Scene 2: Problem    90-180f  (90f = 3s)
// Scene 3: Dashboard 180-300f  (120f = 4s)
// Scene 4: Solution  300-450f  (150f = 5s)
// Scene 5: Outro     450-540f  (90f = 3s)
// Total: 540 frames = 18 seconds
// TransitionSeries uses overlapping sequences, durations here are raw scene lengths
export const FPS = 30;
export const TOTAL_FRAMES = 540;
export const TRANSITION_FRAMES = 15;

export const SCENE_DUR = {
  hook: 90,
  problem: 90,
  dashboard: 120,
  solution: 150,
  outro: 90,
} as const;

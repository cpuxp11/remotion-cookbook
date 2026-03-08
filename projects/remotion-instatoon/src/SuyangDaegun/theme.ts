import { loadFont as loadBlackHanSans } from '@remotion/google-fonts/BlackHanSans';
import { loadFont as loadNotoSansKR } from '@remotion/google-fonts/NotoSansKR';

// ─── Fonts ─────────────────────────────────────────────
const { fontFamily: blackHanSans } = loadBlackHanSans();
const { fontFamily: notoSansKR } = loadNotoSansKR();

export const FONT = {
  display: blackHanSans,
  body: notoSansKR,
} as const;

// ─── Colors (Dark Royal / Blood & Gold) ────────────────
export const COLOR = {
  bg: '#0A0A0F',
  bgDark: '#050508',
  surface: '#1A1520',
  surfaceLight: '#2A2030',
  accent: '#C41E3A',       // 조선 홍색 (crimson)
  accentDark: '#8B1528',
  gold: '#D4A843',
  goldDark: '#B8922E',
  goldLight: '#F0D080',
  text: '#F5F5F5',
  textSub: '#B8B8B8',
  textMuted: '#888888',
  gridLine: 'rgba(212, 168, 67, 0.08)',
  barHigh: '#C41E3A',
  barMid: '#D4A843',
  barLow: '#6B4E2A',
} as const;

// ─── Spring Configs ────────────────────────────────────
export const SPR = {
  smooth: { damping: 200 },
  snappy: { damping: 20, stiffness: 200 },
  bouncy: { damping: 8 },
  heavy: { damping: 15, stiffness: 80, mass: 2 },
  slam: { damping: 12, stiffness: 300, mass: 0.8 },
  dramatic: { damping: 18, stiffness: 100, mass: 1.5 },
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

// ─── Timing ────────────────────────────────────────────
export const SCENE_FRAMES = {
  kineticOpen: 120,
  counter: 150,
  barChart: 150,
  timeline: 180,
  kineticClose: 150,
  transition: 15,
} as const;

export const FPS = 30;

// Total = 120+150+150+180+150 - (4*15) = 690 frames = 23 seconds
export const TOTAL_FRAMES =
  SCENE_FRAMES.kineticOpen +
  SCENE_FRAMES.counter +
  SCENE_FRAMES.barChart +
  SCENE_FRAMES.timeline +
  SCENE_FRAMES.kineticClose -
  4 * SCENE_FRAMES.transition;

import { loadFont as loadBlackHanSans } from '@remotion/google-fonts/BlackHanSans';
import { loadFont as loadNotoSansKR } from '@remotion/google-fonts/NotoSansKR';

// ─── Fonts ─────────────────────────────────────────────
const { fontFamily: blackHanSans } = loadBlackHanSans();
const { fontFamily: notoSansKR } = loadNotoSansKR();

export const FONT = {
  display: blackHanSans,
  body: notoSansKR,
} as const;

// ─── Colors (Deep Navy / Royal Blue & Gold) ────────────
export const COLOR = {
  bg: '#080D18',
  bgDark: '#040810',
  surface: '#101828',
  surfaceLight: '#1A2840',
  accent: '#2563EB',       // 조선 청색 (royal blue)
  accentDark: '#1E40AF',
  accentLight: '#60A5FA',
  gold: '#F59E0B',
  goldDark: '#D97706',
  goldLight: '#FDE68A',
  text: '#F5F5F5',
  textSub: '#CBD5E1',
  textMuted: '#94A3B8',
  gridLine: 'rgba(245, 158, 11, 0.08)',
  barHigh: '#2563EB',
  barMid: '#F59E0B',
  barLow: '#475569',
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
  achievement: 150,
  timeline: 180,
  kineticClose: 150,
  transition: 15,
} as const;

export const FPS = 30;

// Total = 120+150+150+180+150 - (4*15) = 690 frames = 23 seconds
export const TOTAL_FRAMES =
  SCENE_FRAMES.kineticOpen +
  SCENE_FRAMES.counter +
  SCENE_FRAMES.achievement +
  SCENE_FRAMES.timeline +
  SCENE_FRAMES.kineticClose -
  4 * SCENE_FRAMES.transition;

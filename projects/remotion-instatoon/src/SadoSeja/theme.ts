import { loadFont as loadBlackHanSans } from '@remotion/google-fonts/BlackHanSans';
import { loadFont as loadNotoSansKR } from '@remotion/google-fonts/NotoSansKR';

// ─── Fonts ─────────────────────────────────────────────
const { fontFamily: blackHanSans } = loadBlackHanSans();
const { fontFamily: notoSansKR } = loadNotoSansKR();

export const FONT = {
  display: blackHanSans,
  body: notoSansKR,
} as const;

// ─── Colors (Dark Tragic / Blood & Parchment) ──────────
// 사도세자 테마: 어두운 갈색 + 붉은 피 + 왕실 금색
export const COLOR = {
  bg: '#1A0A00',
  bgDark: '#0D0500',
  surface: '#2D1500',
  surfaceLight: '#3D2008',
  accent: '#C0392B',       // 피의 붉은색
  accentDark: '#8B2320',
  gold: '#D4A017',
  goldDark: '#A87B10',
  goldLight: '#EFC050',
  text: '#E8D5B0',         // 낡은 종이색
  textSub: '#C8B090',
  textMuted: '#8B7355',
  gridLine: 'rgba(212, 160, 23, 0.08)',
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
// Scene 1 Hook:     90 frames  (3s)
// Scene 2 Profile: 120 frames  (4s)
// Scene 3 Conflict:120 frames  (4s)
// Scene 4 Tragedy: 120 frames  (4s)
// Scene 5 Legacy:  105 frames  (3.5s)
// 4 transitions × 15 frames
// Total = 90+120+120+120+105 - 4×15 = 555 - 60 = 495 frames ≈ 16.5s
// Bumping to ~570 for ~19s: adjust scene durations
// Scene 2→4: 130 each, Scene 5: 110
// 90 + 130 + 130 + 130 + 110 - 60 = 530  -> close enough, let's do:
// Hook:90 Profile:130 Conflict:130 Tragedy:130 Legacy:110  = 590 - 60 = 530
// Target ~570: Hook:90 Profile:135 Conflict:135 Tragedy:135 Legacy:120 = 615-60=555
// Let's go: Hook:90 Profile:135 Conflict:135 Tragedy:135 Legacy:120 trans:15

export const SCENE_FRAMES = {
  hook: 90,
  profile: 135,
  conflict: 135,
  tragedy: 135,
  legacy: 120,
  transition: 15,
} as const;

export const FPS = 30;

// Total = 90+135+135+135+120 - 4*15 = 615 - 60 = 555 frames = 18.5s
export const TOTAL_FRAMES =
  SCENE_FRAMES.hook +
  SCENE_FRAMES.profile +
  SCENE_FRAMES.conflict +
  SCENE_FRAMES.tragedy +
  SCENE_FRAMES.legacy -
  4 * SCENE_FRAMES.transition;

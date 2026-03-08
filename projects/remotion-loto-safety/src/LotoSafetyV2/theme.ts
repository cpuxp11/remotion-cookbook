// theme.ts — LotoSafetyV2 디자인 토큰

// ─── 씬 길이 ───────────────────────────────────────────────
export const SCENE_FRAMES = {
  intro:       360,
  definition:  480,
  danger1:     540,
  danger2:     540,
  solution:    480,
} as const;

// 전환 프레임 수
export const TRANSITION_FRAMES = {
  s1s2: 15, // slide from-right
  s2s3: 15, // wipe from-right
  s3s4: 15, // slide from-right
  s4s5: 18, // wipe from-right
} as const;

const TOTAL_TRANSITION = 15 + 15 + 15 + 18;

export const TOTAL_FRAMES =
  SCENE_FRAMES.intro +
  SCENE_FRAMES.definition +
  SCENE_FRAMES.danger1 +
  SCENE_FRAMES.danger2 +
  SCENE_FRAMES.solution -
  TOTAL_TRANSITION;
// = 360 + 480 + 540 + 540 + 480 - 63 = 2337

// ─── 색상 ──────────────────────────────────────────────────
export const COLOR = {
  // Phase A: 씬 1~2
  phaseA: {
    bg:     '#0F1623',
    accent: '#3A7BD5',
    text:   '#F0F4FA',
    textSub:'#B8C7E0',
    panel:  'rgba(58,123,213,0.08)',
    border: 'rgba(58,123,213,0.25)',
  },
  // Phase B-1: 씬 3~4 (위험)
  phaseB1: {
    bg:          '#1A0A08',
    accentDanger:'#E84040',
    accentWarn:  '#E8862A',
    text:        '#F0F4FA',
    textSub:     '#D4A0A0',
    panel:       'rgba(232,64,64,0.08)',
    border:      'rgba(232,64,64,0.25)',
  },
  // Phase B-2: 씬 5 (안전)
  phaseB2: {
    bg:         '#0A1A10',
    accentSafe: '#2ECC71',
    text:       '#F0FFF5',
    textSub:    '#A0D4B4',
    panel:      'rgba(46,204,113,0.08)',
    border:     'rgba(46,204,113,0.25)',
  },
} as const;

// ─── 폰트 ──────────────────────────────────────────────────
export const FONT = {
  kr: "'Noto Sans KR', sans-serif",
  en: "'Inter', sans-serif",
} as const;

// ─── 타이포 스케일 ─────────────────────────────────────────
export const TYPE = {
  hero:     { fontSize: 200, lineHeight: 1.0,  letterSpacing: '-0.03em', fontWeight: 700 },
  impact:   { fontSize: 88,  lineHeight: 1.15, letterSpacing: '-0.02em', fontWeight: 700 },
  title:    { fontSize: 72,  lineHeight: 1.2,  letterSpacing: '-0.01em', fontWeight: 700 },
  subtitle: { fontSize: 52,  lineHeight: 1.3,  letterSpacing: '0em',     fontWeight: 600 },
  body:     { fontSize: 42,  lineHeight: 1.45, letterSpacing: '0.01em',  fontWeight: 500 },
  label:    { fontSize: 36,  lineHeight: 1.35, letterSpacing: '0.02em',  fontWeight: 500 },
  caption:  { fontSize: 30,  lineHeight: 1.3,  letterSpacing: '0.02em',  fontWeight: 500 },
} as const;

// ─── Spring 프리셋 ─────────────────────────────────────────
export const SPRING = {
  smooth:  { damping: 200 },
  snappy:  { damping: 20, stiffness: 200 },
  bouncy:  { damping: 8 },
  impact:  { damping: 12, stiffness: 180 },
} as const;

// ─── PIP 스펙 ──────────────────────────────────────────────
export const PIP = {
  size:   250,
  x:      1622,
  y:      782,
  border: '3px solid rgba(255,255,255,0.2)',
  shadow: '0 0 20px rgba(0,0,0,0.6)',
} as const;

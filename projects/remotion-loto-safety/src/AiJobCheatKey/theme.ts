// theme.ts — AiJobCheatKey design tokens

// --- Scene durations (raw frames) ---
export const SCENE_FRAMES = {
  hook: 120,
  concerns: 240,
  geminiIntro: 120,
  terminalPrompt: 300,
  stepByStep: 360,
  resultReveal: 150,
  courseContent: 210,
  hostIntro: 150,
  cta: 150,
} as const;

// --- Transition durations ---
export const TRANSITION_FRAMES = {
  fade9: 9,
  slide15: 15,
} as const;

// Transition mapping (8 transitions between 9 scenes):
// s1->s2: fade 9f
// s2->s3: fade 9f
// s3->s4: slide 15f (from-right)
// s4->s5: slide 15f (from-right)
// s5->s6: fade 9f
// s6->s7: fade 9f
// s7->s8: fade 9f
// s8->s9: fade 9f
const TOTAL_TRANSITION = 9 + 9 + 15 + 15 + 9 + 9 + 9 + 9; // 84

export const TOTAL_FRAMES =
  SCENE_FRAMES.hook +
  SCENE_FRAMES.concerns +
  SCENE_FRAMES.geminiIntro +
  SCENE_FRAMES.terminalPrompt +
  SCENE_FRAMES.stepByStep +
  SCENE_FRAMES.resultReveal +
  SCENE_FRAMES.courseContent +
  SCENE_FRAMES.hostIntro +
  SCENE_FRAMES.cta -
  TOTAL_TRANSITION;
// = 1800 - 84 = 1716

// --- Colors ---
export const COLOR = {
  bg: '#0D1117',
  bgPanel: '#161B22',
  accent: '#2563EB',
  accentGlow: 'rgba(37,99,235,0.4)',
  accentDim: 'rgba(37,99,235,0.08)',
  text: '#F0F2F5',
  textSub: '#B0B8C4',
  textMuted: '#6B7280',
  terminal: {
    bg: '#1E1E2E',
    keyword: '#2563EB',
    string: '#4ADE80',
  },
} as const;

// --- Fonts ---
export const FONT = {
  kr: "'Noto Sans KR', sans-serif",
  code: "'JetBrains Mono', 'Fira Code', monospace",
} as const;

// --- Type Scale ---
export const TYPE = {
  hero: { fontSize: 120, lineHeight: 1.0, letterSpacing: '-0.02em', fontWeight: 800 as const },
  impact: { fontSize: 88, lineHeight: 1.15, letterSpacing: '-0.02em', fontWeight: 800 as const },
  title: { fontSize: 64, lineHeight: 1.2, letterSpacing: '-0.01em', fontWeight: 700 as const },
  subtitle: { fontSize: 44, lineHeight: 1.3, letterSpacing: '0em', fontWeight: 600 as const },
  body: { fontSize: 38, lineHeight: 1.4, letterSpacing: '0.01em', fontWeight: 600 as const },
  label: { fontSize: 34, lineHeight: 1.3, letterSpacing: '0.02em', fontWeight: 600 as const },
  caption: { fontSize: 28, lineHeight: 1.3, letterSpacing: '0.02em', fontWeight: 500 as const },
  code: { fontSize: 32, lineHeight: 1.5, letterSpacing: '0em', fontWeight: 500 as const },
} as const;

// --- Spring Presets ---
export const SPRING = {
  bouncy: { damping: 8 },
  snappy: { damping: 20, stiffness: 200 },
  smooth: { damping: 200 },
  card: { damping: 14, stiffness: 170, mass: 1.2 },
} as const;

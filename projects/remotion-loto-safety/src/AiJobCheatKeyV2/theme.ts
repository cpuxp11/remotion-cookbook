// theme.ts — AiJobCheatKeyV2 design tokens
// MINT GREEN, LIGHT BACKGROUND, 3D PERSPECTIVE CARD style

// --- Scene durations (raw frames) ---
export const SCENE_FRAMES = {
  title: 150,      // Scene 1: 타이틀 훅
  concerns: 210,   // Scene 2: 고민 3가지
  steps: 360,      // Scene 3: 스텝 프로세스 [피크1]
  terminal: 240,   // Scene 4: 프롬프트 터미널 [회복]
  courses: 240,    // Scene 5: 강의 3가지
  host: 150,       // Scene 6: 호스트 눈오지 [피크2]
  cta: 150,        // Scene 7: CTA
} as const;

// --- Transition durations ---
// Scene 1→2: blur 15f
// Scene 2→3: blur 15f
// Scene 3→4: slide from-bottom 15f
// Scene 4→5: wipe from-right 15f
// Scene 5→6: blur 15f
// Scene 6→7: slide from-bottom 15f
export const TRANSITION_FRAMES = 15;

// 7 scenes, 6 transitions
const TOTAL_SCENE_FRAMES =
  SCENE_FRAMES.title +
  SCENE_FRAMES.concerns +
  SCENE_FRAMES.steps +
  SCENE_FRAMES.terminal +
  SCENE_FRAMES.courses +
  SCENE_FRAMES.host +
  SCENE_FRAMES.cta;
// = 150 + 210 + 360 + 240 + 240 + 150 + 150 = 1500
// - 6 transitions × 15f = 90
// = 1410

export const TOTAL_FRAMES = TOTAL_SCENE_FRAMES - 6 * TRANSITION_FRAMES;
// = 1500 - 90 = 1410

// --- Colors ---
export const COLOR = {
  bg: '#E8E4DE',
  accent: '#6BAF8D',
  accentGlow: 'rgba(107, 175, 141, 0.45)',
  accentDim: 'rgba(107, 175, 141, 0.12)',
  text: '#1A1A1A',
  textSub: '#4A4A4A',
  cardBg: '#FFFFFF',
  cardShadow: 'rgba(26, 26, 26, 0.15)',
  terminalBg: '#1A1A2E',
  terminalText: '#E0E0E0',
} as const;

// --- Fonts ---
export const FONT = {
  display: "'Noto Serif KR', serif",
  body: "'Noto Sans KR', sans-serif",
  code: "monospace",
} as const;

// --- Type Scale (reels: 1080x1920) ---
export const TYPE = {
  hero:     { fontSize: 96,  lineHeight: 1.0,  letterSpacing: '-0.02em', fontWeight: 900 as const },
  impact:   { fontSize: 80,  lineHeight: 1.15, letterSpacing: '-0.02em', fontWeight: 900 as const },
  title:    { fontSize: 64,  lineHeight: 1.2,  letterSpacing: '-0.01em', fontWeight: 800 as const },
  subtitle: { fontSize: 48,  lineHeight: 1.3,  letterSpacing: '0em',     fontWeight: 700 as const },
  body:     { fontSize: 40,  lineHeight: 1.4,  letterSpacing: '0.01em',  fontWeight: 600 as const },
  label:    { fontSize: 36,  lineHeight: 1.3,  letterSpacing: '0.02em',  fontWeight: 600 as const },
  caption:  { fontSize: 30,  lineHeight: 1.3,  letterSpacing: '0.02em',  fontWeight: 500 as const },
  code:     { fontSize: 34,  lineHeight: 1.5,  letterSpacing: '0em',     fontWeight: 500 as const },
} as const;

// --- Spring Presets ---
export const SPRING = {
  bouncy:  { damping: 10,  stiffness: 170 },
  snappy:  { damping: 20,  stiffness: 200 },
  smooth:  { damping: 200 },
  card:    { damping: 14,  stiffness: 160 },
  support: { damping: 16,  stiffness: 150 },
} as const;

// --- Layout (1080x1920 reels safe zone) ---
export const LAYOUT = {
  width: 1080,
  height: 1920,
  safeTop: 280,
  safeBottom: 280,
  safeLeft: 80,
  safeRight: 130,
  padding: 80,
} as const;

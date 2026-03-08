// ── Bread Price VOX Style — Theme & Frame Constants ─────────────────────────
// VOX standard 팔레트: Yellow #FFEB00 / Light Gray #F1F3F2 / Dark Gray #4C4E4D / White #FFFFFF
// 플랫폼: Reels (1080x1920, 30fps)
// 데이터 소스: placeholder (현실적 추정값, TODO: verify)

export const FPS = 30;

// Scene durations (frames)
const S1 = 120; // Counter — 빵값 1,500원 → 3,500원 충격 숫자 (4초)
const S2 = 105; // BarChart — 2020~2025 연도별 빵값 추이 (3.5초)
const S3 = 105; // KineticText — "물가는 올라도 월급은 그대로" 마무리 (3.5초)

const T = 15; // transition overlap frames

// TOTAL = 120 + 105 + 105 - 2×15 = 300 프레임 (10초)
export const TOTAL_FRAMES = S1 + S2 + S3 - 2 * T; // 300

export const SCENE_DURATIONS = [S1, S2, S3] as const;
export const TRANSITION_FRAMES = T;

// VOX standard 4색 팔레트
export const COLORS = {
  bg: "#F1F3F2",          // Light Gray (배경)
  accent: "#FFEB00",      // Yellow (강조)
  fg: "#4C4E4D",          // Dark Gray (텍스트)
  white: "#FFFFFF",       // White (여백)
  surface: "#E8EAE9",     // surface (카드 배경)
  surfaceDeep: "#DCDEDD", // deep surface
  muted: "#8A8C8B",       // muted text (48px+ 전용)
  barColor: "#4C4E4D",    // 바 차트 기본 색
  barHighlight: "#FFEB00", // 최고값 강조
} as const;

export const FONT = {
  family: '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
} as const;

// Spring 프리셋 (VOX 비대칭 모션: 등장=bouncy, 퇴장=smooth)
export const SPRING = {
  smooth: { damping: 200 },
  snappy: { damping: 20, stiffness: 200 },
  bouncy: { damping: 8 },
  heavy:  { damping: 15, stiffness: 80, mass: 2 },
} as const;

// 타이포그래피 스케일 (1080x1920 Reels 기준)
export const TYPE = {
  hero:     96,  // VOX 대형 임팩트 숫자
  title:    72,  // 씬 제목
  subtitle: 52,  // 섹션 헤더
  body:     42,  // 본문 (한글 15% 업)
  label:    38,  // 라벨
  caption:  30,  // 최소값 (28px 미만 절대 금지)
} as const;

// Safe zone (1080x1920 Reels/Shorts)
export const SAFE = {
  top: 260,
  bottom: 260,
  left: 90,
  right: 140,
} as const;

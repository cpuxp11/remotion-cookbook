// ── LG Onboarding Cheer — Theme & Frame Constants ────────────────────────────
// VOX 다크 스타일 + LG 레드 컬러 팔레트
// 플랫폼: YouTube (1920x1080, 30fps)
// 데이터 소스: user-provided (행사 정보)

export const FPS = 30;

// Scene durations (frames)
const S1 = 120; // Hook     — "LG 교육 온보딩" slam + 날짜 배지    (4s)
const S2 = 120; // Welcome  — "새로운 시작을 축하합니다" stagger     (4s)
const S3 = 120; // Together — 키워드 pill stagger                    (4s)
const S4 = 120; // Cheer    — "여러분이 주인공!" kinetic + 파티클    (4s)
const S5 = 120; // Outro    — "파이팅!" 마무리                       (4s)

const T = 15; // transition overlap frames

// TOTAL = 5×120 - 4×15 = 540 frames (18초)
export const TOTAL_FRAMES = S1 + S2 + S3 + S4 + S5 - 4 * T; // 540

export const SCENE_DURATIONS = [S1, S2, S3, S4, S5] as const;
export const TRANSITION_FRAMES = T;

// LG 다크 + 레드 팔레트
export const COLORS = {
  bg:          "#0D0D0D",   // 배경 (다크)
  surface:     "#1A1A1A",   // 서피스 (카드 등)
  accent:      "#A50034",   // LG 레드
  accentGold:  "#FFE234",   // 골드 강조
  fg:          "#FFFFFF",   // 전경 (텍스트)
  muted:       "#888888",   // 뮤트 텍스트 (48px+ 전용)
  surfaceLine: "#2A2A2A",   // 구분선/테두리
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
  slam:   { damping: 12, stiffness: 300, mass: 0.8 },
} as const;

// 타이포그래피 스케일 (1920x1080 YouTube 기준)
export const TYPE = {
  hero:     180,  // 임팩트 대형 텍스트
  display:  96,   // 대형 강조
  title:    72,   // 씬 제목
  subtitle: 52,   // 섹션 헤더
  body:     40,   // 본문
  label:    36,   // 라벨
  caption:  28,   // 최소값 (28px 미만 절대 금지)
} as const;

// Safe zone (1920x1080 YouTube)
export const SAFE = {
  top:    80,
  bottom: 80,
  left:   120,
  right:  120,
} as const;

// ── AI Career VOX Style — Theme & Frame Constants ─────────────────────────────
// VOX 4색 팔레트: Yellow #FFEB00 / Light Gray #F1F3F2 / Dark Gray #4C4E4D / White #FFFFFF

export const FPS = 30;

// Scene durations (frames) — 각 5초
const S1 = 150; // Hook — "AI 시대, 판이 바뀌었다"
const S2 = 150; // 자소서 — AI로 자소서 3단계
const S3 = 150; // 면접 — AI 면접 준비법
const S4 = 150; // 포트폴리오 — AI 포트폴리오 전략
const S5 = 150; // 강사 소개 — 최병찬 로워서드
const S6 = 120; // CTA — 수강 신청

const T = 15; // transition overlap frames

// TOTAL = sum(scenes) - (n-1) * T
// = 870 - 75 = 795
export const TOTAL_FRAMES = S1 + S2 + S3 + S4 + S5 + S6 - 5 * T;

export const SCENE_DURATIONS = [S1, S2, S3, S4, S5, S6] as const;
export const TRANSITION_FRAMES = T;

// VOX 공식 4색 팔레트
export const COLORS = {
  bg: "#F1F3F2",          // Light Gray (배경)
  accent: "#FFEB00",      // Yellow (강조)
  fg: "#4C4E4D",          // Dark Gray (텍스트)
  white: "#FFFFFF",       // White (여백)
  surface: "#E8EAE9",     // surface (카드 배경)
  surfaceDeep: "#DCDEDD", // deep surface
  muted: "#8A8C8B",       // muted text (48px+ only)
} as const;

export const FONT = {
  family: '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
} as const;

// Spring 프리셋 (VOX 비대칭 모션 원칙: 등장=bouncy, 퇴장=smooth)
export const SPRING = {
  smooth: { damping: 200 },
  snappy: { damping: 20, stiffness: 200 },
  bouncy: { damping: 8 },
  heavy:  { damping: 15, stiffness: 80, mass: 2 },
} as const;

// 타이포그래피 스케일 (1080x1920 Reels 기준)
export const TYPE = {
  hero:     96,  // VOX 대형 임팩트
  title:    72,  // 씬 제목
  subtitle: 52,  // 섹션 헤더
  body:     42,  // 본문 (한글 15% 업)
  label:    38,  // 라벨
  caption:  30,  // 최소값 (절대 28px 미만 금지)
} as const;

// Safe zone (1080x1920 Reels/Shorts)
export const SAFE = {
  top: 260,
  bottom: 260,
  left: 90,
  right: 140,
} as const;

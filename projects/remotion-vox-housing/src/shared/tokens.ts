// ============================================================
// VOX Shared Design Tokens
// 모든 컴포넌트는 여기서 import. constants.ts 직접 참조 금지.
// ============================================================

// ─── 플랫폼 ─────────────────────────────────────────────────
export const PLATFORM = {
  youtube: {
    width: 1920,
    height: 1080,
    safeX: 160,   // 좌우 safe zone
    safeY: 80,    // 상하 safe zone
    scale: 1.0,
  },
  reels: {
    width: 1080,
    height: 1920,
    safeX: 80,
    safeY: 250,   // 플랫폼 UI 여유 (상하 더 큼)
    scale: 0.85,
  },
} as const;

export type Platform = keyof typeof PLATFORM;

// ─── 테마 3종 ─────────────────────────────────────────────────
export const THEME = {
  // 뉴스/IT/경제 → 다크 배경, 노란 강조
  dark: {
    bg:       '#0D0D0D',
    bgLight:  '#1A1A1A',
    surface:  '#242424',
    border:   '#333333',
    text:     '#FFFFFF',
    muted:    '#888888',
    sub:      '#B8B8B8',
    accent:   '#FFE234',
    danger:   '#FF4B4B',
    safe:     '#4AC97E',
    blue:     '#4A90D9',
  },
  // 역사/저널리즘/인문 → 크림 배경, 녹색 강조
  cream: {
    bg:       '#F4F1E1',
    bgLight:  '#EAE6D2',
    surface:  '#DDD9C8',
    border:   '#C8C4B0',
    text:     '#2C2F29',
    muted:    '#7A7A6A',
    sub:      '#5A5A4A',
    accent:   '#53A567',
    danger:   '#C0392B',
    safe:     '#27AE60',
    blue:     '#2980B9',
  },
  // Vox 현재 실제 UI → 밝은 회색 배경, 옐로우 강조
  standard: {
    bg:       '#F1F3F2',
    bgLight:  '#E5E8E6',
    surface:  '#D8DCD9',
    border:   '#C5C9C6',
    text:     '#4C4E4D',
    muted:    '#888888',
    sub:      '#666866',
    accent:   '#FFEB00',
    danger:   '#E74C3C',
    safe:     '#2ECC71',
    blue:     '#3498DB',
  },
} as const;

export type Theme = keyof typeof THEME;

// ─── Spring 프리셋 (전체 통일) ─────────────────────────────────
// 등장: bouncy / snappy
// 퇴장: smooth
// 강조: bouncy
// 무거운 이동: heavy
export const SPRING = {
  smooth: { damping: 200 },                        // 바운스 없음 (fade, 퇴장)
  snappy: { damping: 20,  stiffness: 200 },        // 살짝 바운스 (UI 등장)
  bouncy: { damping: 8 },                          // 통통 (강조, 첫 등장)
  heavy:  { damping: 15,  stiffness: 80, mass: 2 }, // 무거운 (하강, 삭제)
} as const;

// ─── 타이포 스케일 ────────────────────────────────────────────
// 모든 fontSize는 이 값에서 가져올 것.
// 28px 미만 절대 금지. body 이하는 500 weight 이상 필수.
export const TYPE = {
  youtube: {
    hero:     220,  // 카운터 큰 숫자
    impact:   88,   // 충격 헤드라인
    title:    72,   // H1
    subtitle: 48,   // H2
    body:     40,   // 본문
    label:    36,   // 데이터 레이블
    caption:  28,   // 출처 (절대 최소)
  },
  reels: {
    hero:     160,
    impact:   72,
    title:    64,
    subtitle: 48,
    body:     44,   // 세로형은 body 더 크게 (모바일 시청)
    label:    38,
    caption:  32,
  },
} as const;

// ─── 레이아웃 상수 ─────────────────────────────────────────────
export const LAYOUT = {
  youtube: {
    width: 1920, height: 1080,
    padX: 160, padY: 80,
    titleTop: 120,
    chartTop: 220,
    sourceBottom: 60,
    barHeight: 48,
    barGap: 20,
    staggerDelay: 6,  // 바/아이템 간 프레임 간격
  },
  reels: {
    width: 1080, height: 1920,
    padX: 80,  padY: 250,
    titleTop: 280,
    chartTop: 480,
    sourceBottom: 280,
    barHeight: 60,
    barGap: 24,
    staggerDelay: 6,
  },
} as const;

// ─── 수식 전용 타이포 스케일 ────────────────────────────────────
// display: 공식 메인 표시, inline: 설명 내 수식, small: 보조 수식
export const TYPE_MATH = {
  youtube: { display: 72, inline: 48, small: 36 },
  reels:   { display: 64, inline: 44, small: 32 },
} as const;

// ─── 폰트 ──────────────────────────────────────────────────────
export const FONT = {
  pretendard: "'Apple SD Gothic Neo', 'Pretendard Variable', Pretendard, sans-serif",
  mono:       "'Courier Prime', Courier, monospace",  // cream 테마 연도 표기용
  sans:       "'Helvetica Neue', Arial, sans-serif",
  math:       "'KaTeX_Main', 'Times New Roman', serif", // 수식 전용
} as const;

// ─── 공통 타입 ─────────────────────────────────────────────────
export interface VoxBaseProps {
  theme?: Theme;
  platform?: Platform;
  delay?: number;  // 씬 내 등장 지연 (프레임 단위)
}

// ─── 헬퍼: 테마 + 플랫폼 토큰 한번에 꺼내기 ────────────────────
export function getTokens(theme: Theme = 'dark', platform: Platform = 'youtube') {
  return {
    colors: THEME[theme],
    layout: LAYOUT[platform],
    type:   TYPE[platform],
    typeMath: TYPE_MATH[platform],
    font:   FONT,
    spring: SPRING,
  };
}

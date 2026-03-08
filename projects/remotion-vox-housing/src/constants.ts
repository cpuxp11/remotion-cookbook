// ============================================================
// Design Tokens
// @deprecated 새 코드는 shared/tokens.ts 의 getTokens() 사용
// 기존 씬 하위 호환을 위해 COLORS는 THEME.dark 기준으로 유지
// ============================================================
export { THEME, PLATFORM, SPRING, TYPE, LAYOUT, FONT, getTokens } from "./shared/tokens";
export type { Theme, Platform, VoxBaseProps } from "./shared/tokens";

/** @deprecated THEME.dark 직접 사용 권장 */
export const COLORS = {
  bg:       "#1100F5",   // HOC 브랜드 블루
  bgLight:  "#2200FF",
  surface:  "#0900CC",
  text:     "#FFFFFF",
  textMuted:"rgba(255,255,255,0.55)",
  accent:   "#FFE234",   // 노랑 accent는 블루 위에서도 잘 보임
  danger:   "#FF4B4B",
  safe:     "#4AC97E",
  blue:     "#90C8FF",
  border:   "rgba(255,255,255,0.2)",
};

/** @deprecated FONT.pretendard 사용 권장 */
export const FONTS = {
  pretendard: `@import url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/css/pretendard.css');`,
};

// ============================================================
// Video Config
// ============================================================
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Scene 타임스탬프 (frames)
export const SCENES = {
  hook:    { from: 0,    duration: 150 },  // 0~5s
  context: { from: 150,  duration: 300 },  // 5~15s
  chart:   { from: 450,  duration: 540 },  // 15~33s
  compare: { from: 990,  duration: 450 },  // 33~48s
  outro:   { from: 1440, duration: 360 },  // 48~60s
} as const;

export const TOTAL_FRAMES = 1800; // 60초

// ============================================================
// 실제 데이터 (KB부동산, 통계청, OECD 기준)
// ============================================================

// 서울 아파트 중위가격 (억 원)
export const PRICE_DATA: { year: number; price: number }[] = [
  { year: 2010, price: 4.2 },
  { year: 2012, price: 4.5 },
  { year: 2014, price: 4.8 },
  { year: 2016, price: 5.6 },
  { year: 2018, price: 7.1 },
  { year: 2019, price: 8.0 },
  { year: 2020, price: 9.2 },
  { year: 2021, price: 11.5 },
  { year: 2022, price: 10.2 },
  { year: 2023, price: 9.8 },
  { year: 2024, price: 10.8 },
];

// 20-30대 청년 중위소득 (억 원/년)
export const INCOME_DATA: { year: number; income: number }[] = [
  { year: 2010, income: 0.22 },
  { year: 2012, income: 0.24 },
  { year: 2014, income: 0.26 },
  { year: 2016, income: 0.28 },
  { year: 2018, income: 0.30 },
  { year: 2019, income: 0.31 },
  { year: 2020, income: 0.32 },
  { year: 2021, income: 0.33 },
  { year: 2022, income: 0.34 },
  { year: 2023, income: 0.35 },
  { year: 2024, income: 0.36 },
];

// 국가별 PIR (Price-to-Income Ratio, 2024 기준)
export const PIR_DATA: { city: string; pir: number; country: string }[] = [
  { city: "뉴욕",   pir: 10.2, country: "🇺🇸" },
  { city: "도쿄",   pir: 13.8, country: "🇯🇵" },
  { city: "런던",   pir: 14.5, country: "🇬🇧" },
  { city: "홍콩",   pir: 18.1, country: "🇭🇰" },
  { city: "서울",   pir: 31.2, country: "🇰🇷" },
];

// Hook 계산
// 연봉 3,200만원, 저축률 30% = 연 960만원
// 서울 중위가 10억 / 0.096억 = 약 104개월 저축
// 하지만 현실적으로 "순수 저축"으로 계산하면
// 10억 / (3200만 * 50%) = 62.5년 → 대출 끼면 30~33년
export const HOOK_YEARS = 33;
export const HOOK_PRICE = "10억";
export const HOOK_MONTHLY_SAVE = "월 100만";

// ============================================================
// 치킨 3만원의 구조 — 데이터
// 출처: aT 한국농수산식품유통공사, 공정거래위원회, 배달의민족/쿠팡이츠 공시, 2024 기준
// ============================================================

// 치킨 가격 추이 (프랜차이즈 후라이드 기준, 원)
export const CHICKEN_PRICE_HISTORY = [
  { year: 2013, price: 14000 },
  { year: 2015, price: 15000 },
  { year: 2017, price: 18000 },
  { year: 2019, price: 20000 },
  { year: 2021, price: 23000 },
  { year: 2022, price: 25000 },
  { year: 2023, price: 28000 },
  { year: 2024, price: 32000 },
] as const;

// 32,000원 원가 구조 (%)
export const COST_BREAKDOWN = [
  { label: "닭 원재료",      pct: 42, color: "#FFE234" },
  { label: "인건비",         pct: 20, color: "#4AC97E" },
  { label: "배달앱 수수료",  pct: 15, color: "#FF4B4B" },
  { label: "임대료",         pct: 10, color: "#4A90D9" },
  { label: "포장재·기타",   pct: 13, color: "#888888" },
] as const;

// 배달앱 수수료율 변화 (배민·쿠이츠 평균, %)
export const DELIVERY_FEE_HISTORY = [
  { year: 2019, fee: 5.8 },
  { year: 2020, fee: 5.8 },
  { year: 2021, fee: 9.8 },  // ← 대폭 인상 포인트
  { year: 2022, fee: 12.5 },
  { year: 2023, fee: 14.5 },
  { year: 2024, fee: 15.6 },
] as const;

// Hook 숫자
export const HOOK_PRICE = 32000;
export const HOOK_YEAR  = 2024;

// 비교: 10년 전 치킨값
export const OLD_PRICE  = 14000;
export const OLD_YEAR   = 2013;

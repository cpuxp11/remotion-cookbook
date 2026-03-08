// ============================================================
// 빵값이 왜 이렇게 올랐나 — 데이터
// 출처: 통계청 · 한국농수산식품유통공사(aT) · 관세청 (Placeholder — TODO: verify)
// ============================================================

// 빵 가격 추이 (제과점 단팥빵/식빵류 대표 기준, 원)
// TODO: verify — 통계청 소비자물가지수 (빵류) 기준으로 검증 필요
export const BREAD_PRICE_HISTORY = [
  { year: 2015, price: 1200 },
  { year: 2017, price: 1500 },
  { year: 2019, price: 1800 },
  { year: 2021, price: 2200 },
  { year: 2023, price: 2800 },
  { year: 2025, price: 3500 },
] as const;

// 3,500원 원가 구조 (%)
// TODO: verify — 한국제빵협회 / 소상공인연구원 원가 분석 기준
export const COST_BREAKDOWN = [
  { label: "밀가루·원재료",  pct: 38, color: "#FFE234" },
  { label: "인건비",         pct: 25, color: "#4AC97E" },
  { label: "임대료",         pct: 18, color: "#4A90D9" },
  { label: "포장·유통",     pct: 12, color: "#FF4B4B" },
  { label: "마진",           pct:  7, color: "#888888" },
] as const;

// 수입밀 가격 변화 (원/kg — 국내 수입 CIF 기준)
// TODO: verify — 한국농수산식품유통공사(aT) 수입밀 동향 리포트
export const WHEAT_PRICE_HISTORY = [
  { year: 2019, price: 280 },
  { year: 2020, price: 290 },
  { year: 2021, price: 350 },
  { year: 2022, price: 520 }, // ← 우크라이나 전쟁 직격탄
  { year: 2023, price: 480 },
  { year: 2024, price: 460 },
] as const;

// Hook 숫자
export const HOOK_PRICE = 3500;
export const HOOK_YEAR  = 2025;

// 비교: 10년 전 빵값
export const OLD_PRICE = 1200;
export const OLD_YEAR  = 2015;

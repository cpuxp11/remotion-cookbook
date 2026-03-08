// ============================================================
// 아메리카노 5,000원 시대 — 데이터
// 출처: 한국소비자원 커피 가격 동향 2025, 프랜차이즈 정보공개서 2024, 통계청 소비자물가지수
// ============================================================

// 커피 원가 구조 (5,000원 기준)
export const COFFEE_COST_BREAKDOWN = [
  { category: "임대료",       ratio: 0.35, color: "#FF6B35" },
  { category: "인건비",       ratio: 0.30, color: "#FFB800" },
  { category: "컵/부자재",   ratio: 0.08, color: "#888888" },
  { category: "원두",         ratio: 0.06, color: "#4ECDC4" },
  { category: "기타(마진 등)", ratio: 0.21, color: "#CCCCCC" },
] as const;

// 프랜차이즈 아메리카노 가격 추이 (원, 스타벅스 기준)
export const COFFEE_PRICE_HISTORY = [
  { year: 2015, price: 3500 },
  { year: 2018, price: 4000 },
  { year: 2020, price: 4100 },
  { year: 2022, price: 4500 },
  { year: 2025, price: 5000 },
] as const;

// 프랜차이즈 비교
export const FRANCHISE_COMPARISON = [
  { name: "스타벅스",  price: 5000, color: "#00A862", waffle: 50 },
  { name: "메가커피",  price: 2000, color: "#FFB800", waffle: 20 },
  { name: "편의점 커피", price: 1500, color: "#B8B8B8", waffle: 15 },
] as const;

// 출처
export const SOURCES = [
  "한국소비자원 커피 가격 동향 2025",
  "프랜차이즈 정보공개서 2024",
  "통계청 소비자물가지수",
] as const;

// Hook 상수
export const HOOK_PRICE = 5000;
export const HOOK_RAW_COST = 300; // 원두 원가 (원)

// 가격 상승률 계산
export const PRICE_GROWTH_RATE = Math.round(
  ((COFFEE_PRICE_HISTORY[4].price - COFFEE_PRICE_HISTORY[0].price) /
    COFFEE_PRICE_HISTORY[0].price) *
    100
); // 43%

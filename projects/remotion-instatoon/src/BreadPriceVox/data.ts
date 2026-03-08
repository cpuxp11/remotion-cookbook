// ── Bread Price VOX Style — Data Constants ─────────────────────────────────
// 데이터 소스: placeholder (현실적 추정값)
// TODO: verify 실제 통계청 소비자물가지수 기준 크림빵 가격으로 교체 필요

// Scene 1 — Counter: 빵값 변화 핵심 숫자
export const COUNTER_DATA = {
  label: "크림빵 한 개 가격",
  before: {
    year: 2020,
    value: 1500,
    display: "1,500원",
  },
  after: {
    year: 2025,
    value: 3500,
    display: "3,500원",
  },
  changeRate: "+133%", // (3500 - 1500) / 1500 * 100
  source: "* placeholder 데이터 (통계청 추정)",
} as const;

// Scene 2 — Bar Chart: 연도별 빵값 추이 (2020~2025)
// TODO: verify 실제 편의점/제과점 평균가격으로 교체 필요
export const BREAD_PRICES = [
  { year: "2020", value: 1500, label: "1,500" },
  { year: "2021", value: 1800, label: "1,800" },
  { year: "2022", value: 2000, label: "2,000" },
  { year: "2023", value: 2500, label: "2,500" },
  { year: "2024", value: 3000, label: "3,000" },
  { year: "2025", value: 3500, label: "3,500" },
] as const;

export const MAX_PRICE = 3500; // 차트 y축 최대값

// Scene 3 — Kinetic Text: 마무리 메시지
export const KINETIC_LINES = [
  "물가는",
  "계속 오르는데",
  "월급은",
  "그대로다",
] as const;

export const KINETIC_SUB = "2020년 대비 빵값 +133% 상승";

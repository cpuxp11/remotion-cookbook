// ============================================================
// 서울 vs 도쿄, 직장인 하루 — 데이터
// 출처: Numbeo 2026, Statista, 통계청, 일본 후생노동성
// ============================================================

// --- 비교 항목 ---
export interface ComparisonItem {
  key: string;
  label: string;
  seoul: { display: string; value: number; sub?: string };
  tokyo: { display: string; value: number; sub?: string };
  unit: string;
  winner: "seoul" | "tokyo" | "tie"; // 직장인에게 유리한 쪽
  note?: string;
}

export const COMPARISON_ITEMS: ComparisonItem[] = [
  {
    key: "salary",
    label: "월급 (세후)",
    seoul: { display: "370만원", value: 370, sub: "$2,603" },
    tokyo: { display: "31만엔", value: 310, sub: "$2,071" },
    unit: "만원 vs 만엔",
    winner: "seoul",
    note: "서울이 약 $530 더 높음",
  },
  {
    key: "rent",
    label: "월세 (시내 1룸)",
    seoul: { display: "124만원", value: 124, sub: "$875" },
    tokyo: { display: "13만엔", value: 130, sub: "$869" },
    unit: "만원 vs 만엔",
    winner: "tie",
    note: "USD 환산 거의 동일",
  },
  {
    key: "commute",
    label: "출퇴근 시간",
    seoul: { display: "35분", value: 35 },
    tokyo: { display: "48분", value: 48 },
    unit: "편도",
    winner: "seoul",
    note: "서울이 13분 짧음",
  },
  {
    key: "lunch",
    label: "점심값",
    seoul: { display: "9,500원", value: 9500, sub: "$6.69" },
    tokyo: { display: "1,000엔", value: 1000, sub: "$6.68" },
    unit: "1끼",
    winner: "tie",
    note: "놀라울 정도로 같음",
  },
  {
    key: "hours",
    label: "하루 근무시간",
    seoul: { display: "8.0시간", value: 8.0 },
    tokyo: { display: "7.5시간", value: 7.5 },
    unit: "시간/일",
    winner: "tokyo",
    note: "도쿄가 30분 짧음",
  },
  {
    key: "coffee",
    label: "아메리카노",
    seoul: { display: "4,700원", value: 4700, sub: "$3.31" },
    tokyo: { display: "570엔", value: 570, sub: "$3.81" },
    unit: "톨 사이즈",
    winner: "seoul",
    note: "서울이 15% 저렴",
  },
  {
    key: "transport",
    label: "교통비 (월)",
    seoul: { display: "65,000원", value: 65000, sub: "$46" },
    tokyo: { display: "12,000엔", value: 12000, sub: "$80" },
    unit: "정기권 기준",
    winner: "seoul",
    note: "기후동행카드 효과",
  },
  {
    key: "rentRatio",
    label: "월세/월급 비율",
    seoul: { display: "33.6%", value: 33.6 },
    tokyo: { display: "31.5%", value: 31.5 },
    unit: "%",
    winner: "tokyo",
    note: "둘 다 30% 이상",
  },
];

// --- 시간대별 하루 일과 (SplitScreen 씬용) ---
export interface TimeSlot {
  time: string;
  seoul: string;
  tokyo: string;
  icon: string; // 텍스트 아이콘 (이모지 대체)
}

export const DAILY_TIMELINE: TimeSlot[] = [
  { time: "07:00", seoul: "기상 + 샤워", tokyo: "기상 + 아침밥", icon: "AM" },
  { time: "08:00", seoul: "지하철 35분", tokyo: "전철 48분", icon: "GO" },
  { time: "09:00", seoul: "출근 + 커피", tokyo: "출근 + 커피", icon: "IN" },
  { time: "12:00", seoul: "점심 9,500원", tokyo: "점심 1,000엔", icon: "EAT" },
  { time: "18:00", seoul: "퇴근 (8시간)", tokyo: "퇴근 (7.5시간)", icon: "OUT" },
  { time: "19:00", seoul: "집 도착 + 저녁", tokyo: "집 도착 + 저녁", icon: "PM" },
];

// --- Bar 차트 (가성비 비교) ---
export interface BarData {
  label: string;
  seoul: number; // USD 기준
  tokyo: number;
  seoulColor: string;
  tokyoColor: string;
}

export const COST_BARS: BarData[] = [
  { label: "월급", seoul: 2603, tokyo: 2071, seoulColor: "#4ECDC4", tokyoColor: "#FF6B6B" },
  { label: "월세", seoul: 875, tokyo: 869, seoulColor: "#4ECDC4", tokyoColor: "#FF6B6B" },
  { label: "교통", seoul: 46, tokyo: 80, seoulColor: "#4ECDC4", tokyoColor: "#FF6B6B" },
  { label: "점심×22", seoul: 147, tokyo: 147, seoulColor: "#4ECDC4", tokyoColor: "#FF6B6B" },
];

// 색상 상수
export const SEOUL_COLOR = "#4ECDC4"; // 민트
export const TOKYO_COLOR = "#FF6B6B"; // 코랄

// Hook 상수
export const HOOK_SALARY_DIFF = "$532"; // 월급 차이
export const HOOK_LUNCH_EQUAL = "$6.69 vs $6.68"; // 점심값 동일

// 출처
export const SOURCES = [
  "Numbeo Cost of Living Feb 2026",
  "통계청 / Statista 2024",
  "일본 후생노동성 2025",
  "Korea Herald 2025",
] as const;

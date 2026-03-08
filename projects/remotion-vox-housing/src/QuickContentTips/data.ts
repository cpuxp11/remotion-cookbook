// ============================================================
// 날먹 콘텐츠 추천 — 시간 없을 때 빠르게 만드는 콘텐츠 포맷
// 출처: HOC 34기 슬랙 채널 (2026-03-04)
// ============================================================

// 색상 상수
export const TIP_COLORS = {
  tip1: "#FF6B6B", // 뫼비우스 계단 - 레드
  tip2: "#4ECDC4", // 리믹스 밈 - 틸
  tip3: "#FFE66D", // 3초 영상 - 옐로우
} as const;

// ─── 팁 데이터 ───────────────────────────────────────────────
export interface TipItem {
  key: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail?: string;
  color: string;
  emoji: string;
}

export const TIPS: TipItem[] = [
  {
    key: "mobius",
    number: "01",
    title: "뫼비우스의 계단",
    subtitle: "무한굴레 포맷",
    description: "내 업계/직무의 무한굴레를\n뫼비우스의 계단 영상으로 표현",
    detail: "BGM: 권진아 - 뭔가 잘못됐어",
    color: TIP_COLORS.tip1,
    emoji: "♾️",
  },
  {
    key: "remix",
    number: "02",
    title: "인스타 리믹스",
    subtitle: "밈 콘텐츠",
    description: "업계인들이 공감할 수 있는\n밈콘텐츠를 리믹스로 제작",
    detail: "편집 거의 불필요, 공감이 핵심",
    color: TIP_COLORS.tip2,
    emoji: "🎬",
  },
  {
    key: "3sec",
    number: "03",
    title: "3초 타이틀 영상",
    subtitle: "본문 인사이트",
    description: "영상은 타이틀만 3초,\n진짜 인사이트는 본문에 작성",
    detail: "영상은 미끼, 본문이 본체",
    color: TIP_COLORS.tip3,
    emoji: "⚡",
  },
];

// ─── 출처 ──────────────────────────────────────────────────────
export const SOURCES = [
  "HOC 34기 슬랙 채널",
  "32기_권모니",
  "매니저_와니",
  "34기_신윤주",
] as const;

// Hook 상수
export const HOOK_TIME = "30분";
export const HOOK_QUESTION = "시간 없는데\n콘텐츠 올려야 할 때?";

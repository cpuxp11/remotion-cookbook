// ============================================================
// NetflixVsYoutube — 넷플릭스 vs 유튜브 프리미엄 비교 데이터
// 출처: Netflix IR, Alphabet IR, 방통위, 한국경제, Variety
// 리서치: remotion-researcher (2026-02-27)
// ============================================================

// ─────────────────────────────────────────
// 브랜드 색상
// ─────────────────────────────────────────
export const NETFLIX_COLOR = "#E50914";
export const YOUTUBE_COLOR = "#4285F4"; // 구글 블루 (레드 겹침 방지)

// ─────────────────────────────────────────
// 가격 비교 (한국, 2025)
// ─────────────────────────────────────────
export interface PricePlan {
  platform: "netflix" | "youtube";
  name: string;
  priceKRW: number;
  hasAds: boolean;
  resolution: string;
  screens: number;
  note?: string;
}

export const PRICE_PLANS: PricePlan[] = [
  { platform: "netflix",  name: "광고형",     priceKRW: 7000,  hasAds: true,  resolution: "FHD",    screens: 2, note: "2025.05 인상" },
  { platform: "netflix",  name: "스탠다드",   priceKRW: 13500, hasAds: false, resolution: "FHD",    screens: 2 },
  { platform: "netflix",  name: "프리미엄",   priceKRW: 17000, hasAds: false, resolution: "4K UHD", screens: 4 },
  { platform: "youtube",  name: "라이트",     priceKRW: 8500,  hasAds: false, resolution: "FHD",    screens: 1, note: "2025 하반기 출시" },
  { platform: "youtube",  name: "프리미엄",   priceKRW: 14900, hasAds: false, resolution: "FHD",    screens: 5, note: "뮤직 포함" },
  { platform: "youtube",  name: "프리미엄(iOS)", priceKRW: 19500, hasAds: false, resolution: "FHD", screens: 5, note: "앱스토어 수수료" },
];

// ─────────────────────────────────────────
// 가격 인상 이력 (타임라인용)
// ─────────────────────────────────────────
export interface PriceEvent {
  platform: "netflix" | "youtube";
  date: string;
  event: string;
  beforeKRW?: number;
  afterKRW: number;
  changePercent?: number;
}

export const PRICE_HISTORY: PriceEvent[] = [
  { platform: "netflix",  date: "2021-11", event: "첫 인상 (스탠다드)",     beforeKRW: 12000, afterKRW: 13500, changePercent: 12.5 },
  { platform: "netflix",  date: "2021-11", event: "첫 인상 (프리미엄)",     beforeKRW: 14500, afterKRW: 17000, changePercent: 17.2 },
  { platform: "netflix",  date: "2022-11", event: "광고형 출시",                              afterKRW: 5500 },
  { platform: "netflix",  date: "2025-05", event: "광고형 인상",            beforeKRW: 5500,  afterKRW: 7000,  changePercent: 27.3 },
  { platform: "youtube",  date: "2023-12", event: "기습 대폭 인상",         beforeKRW: 10450, afterKRW: 14900, changePercent: 42.6 },
];

// ─────────────────────────────────────────
// 가입자 (글로벌, 단위: 백만명)
// ─────────────────────────────────────────
export interface SubscriberPoint {
  platform: "netflix" | "youtube";
  year: number;
  subscribersM: number;
  note?: string;
}

export const SUBSCRIBERS: SubscriberPoint[] = [
  { platform: "netflix",  year: 2023, subscribersM: 260.8 },
  { platform: "netflix",  year: 2024, subscribersM: 301.6 },
  { platform: "netflix",  year: 2025, subscribersM: 325.1 },
  { platform: "youtube",  year: 2024, subscribersM: 100,   note: "Music+Premium 합산" },
  { platform: "youtube",  year: 2025, subscribersM: 125,   note: "Music+Premium 합산" },
];

// ─────────────────────────────────────────
// 매출 (단위: 십억 달러)
// ─────────────────────────────────────────
export interface RevenuePoint {
  platform: "netflix" | "youtube";
  year: number;
  revenueUsdB: number;
  note?: string;
}

export const REVENUE: RevenuePoint[] = [
  { platform: "netflix",  year: 2024, revenueUsdB: 39.0 },
  { platform: "netflix",  year: 2025, revenueUsdB: 45.2 },
  { platform: "youtube",  year: 2024, revenueUsdB: 50.6, note: "광고+구독 합산" },
  { platform: "youtube",  year: 2025, revenueUsdB: 60.0, note: "광고+구독 합산" },
];

// ─────────────────────────────────────────
// 한국 시청시간 (분/일)
// ─────────────────────────────────────────
export const WATCH_TIME = {
  youtube: { dailyMinutes: 139, label: "2시간 19분", source: "Korea Times 2025" },
  ottAverage: { dailyMinutes: 56, label: "56분", source: "방통위 2024" },
  netflixGlobal: { dailyMinutes: 120, label: "2시간", source: "Netflix Q3 2024" },
} as const;

// ─────────────────────────────────────────
// 기능 비교 (씬용)
// ─────────────────────────────────────────
export interface FeatureRow {
  feature: string;
  netflix: string;
  youtube: string;
  winner?: "netflix" | "youtube" | "tie";
}

export const FEATURES: FeatureRow[] = [
  { feature: "오리지널 콘텐츠",  netflix: "597편/년",       youtube: "없음 (크리에이터)",  winner: "netflix" },
  { feature: "광고 제거",        netflix: "13,500원~",      youtube: "14,900원",           winner: "netflix" },
  { feature: "뮤직 스트리밍",    netflix: "없음",           youtube: "포함",               winner: "youtube" },
  { feature: "백그라운드 재생",  netflix: "없음",           youtube: "포함",               winner: "youtube" },
  { feature: "4K 지원",          netflix: "17,000원",       youtube: "크리에이터 업로드 기준", winner: "tie" },
  { feature: "동시 시청",        netflix: "최대 4대",       youtube: "최대 5대",           winner: "youtube" },
  { feature: "한국 투자",        netflix: "연 8,000억원",   youtube: "비공개",             winner: "netflix" },
];

// ─────────────────────────────────────────
// 핵심 수치 (Hook / 임팩트용)
// ─────────────────────────────────────────
export const HOOK_STAT = {
  youtubeHikePercent: 42.6,      // 유튜브 2023 인상률
  netflixSubscribersB: 3.25,     // 넷플릭스 가입자 (억)
  youtubeDailyMinutes: 139,      // 한국인 유튜브 일평균
  priceDiffKRW: 1400,            // 스탠다드 vs 프리미엄 차이 (13500 vs 14900)
  combinedMonthlyKRW: 28400,     // 둘 다 쓰면? (13500+14900)
} as const;

// ─────────────────────────────────────────
// 출처
// ─────────────────────────────────────────
export const SOURCES = [
  "Netflix Q4 2025 Shareholder Letter",
  "Alphabet Q4 2025 Earnings",
  "방통위 2024 OTT 이용행태조사",
  "한국경제 (2025-05)",
  "Variety (2025-03)",
  "Korea Times (2025-03)",
] as const;

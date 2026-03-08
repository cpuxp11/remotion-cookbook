// ============================================================
// ChatGPT vs Claude — AI 대결 데이터
// 데이터 소싱: placeholder mode (최신 벤치마크 기준 realistic 값)
// TODO: verify — 실제 최신 벤치마크 수치로 업데이트 권장
//
// 출처:
//   - OpenAI GPT-4o: https://openai.com/index/hello-gpt-4o/
//   - Anthropic Claude Opus 4: 2025 공식 발표 기준
//   - SWE-bench, MATH, GPQA 기준
// ============================================================

// 색상 상수
export const GPT_COLOR = "#10A37F";   // ChatGPT 그린
export const CLAUDE_COLOR = "#D97706"; // Claude 앰버/오렌지

// ─── 벤치마크 데이터 (Round 1: 두뇌 싸움) ───────────────────
export interface BenchmarkItem {
  key: string;
  label: string;
  sublabel: string;           // 벤치마크 이름
  gpt: { value: number; display: string };
  claude: { value: number; display: string };
  unit: string;
  winner: "gpt" | "claude" | "tie";
  note?: string;
}

export const BENCHMARKS: BenchmarkItem[] = [
  {
    key: "coding",
    label: "코딩 능력",
    sublabel: "SWE-bench Verified",
    gpt: { value: 49.0, display: "49.0%" },
    claude: { value: 72.5, display: "72.5%" },
    unit: "%",
    winner: "claude",
    note: "Claude가 23.5%p 앞섬",
    // TODO: verify — SWE-bench Verified 최신 결과 확인 필요
  },
  {
    key: "math",
    label: "수학/추론",
    sublabel: "MATH-500",
    gpt: { value: 76.6, display: "76.6%" },
    claude: { value: 89.7, display: "89.7%" },
    unit: "%",
    winner: "claude",
    note: "Claude가 13.1%p 앞섬",
    // TODO: verify — MATH-500 최신 결과
  },
  {
    key: "reasoning",
    label: "과학 추론",
    sublabel: "GPQA Diamond",
    gpt: { value: 53.6, display: "53.6%" },
    claude: { value: 74.9, display: "74.9%" },
    unit: "%",
    winner: "claude",
    note: "Claude가 21.3%p 앞섬",
    // TODO: verify — GPQA Diamond 최신 결과
  },
];

// ─── 가격 비교 데이터 (Round 2: 가성비) ──────────────────────
export interface PricingItem {
  key: string;
  label: string;
  gpt: { display: string; value: number; unit?: string };
  claude: { display: string; value: number; unit?: string };
  unit: string;
  winner: "gpt" | "claude" | "tie";
  note?: string;
}

export const PRICING_ITEMS: PricingItem[] = [
  {
    key: "input_price",
    label: "입력 토큰 가격",
    gpt:    { display: "$2.50", value: 2.50 },
    claude: { display: "$15.00", value: 15.00 },
    unit: "per 1M tokens",
    winner: "gpt",
    note: "GPT-4o가 6배 저렴",
    // TODO: verify — OpenAI & Anthropic 최신 공식 가격 확인
  },
  {
    key: "context_window",
    label: "컨텍스트 윈도우",
    gpt:    { display: "128K", value: 128 },
    claude: { display: "200K", value: 200 },
    unit: "토큰",
    winner: "claude",
    note: "Claude가 56% 더 넓음",
  },
  {
    key: "speed",
    label: "응답 속도",
    gpt:    { display: "빠름", value: 80 },
    claude: { display: "중간", value: 55 },
    unit: "상대 점수",
    winner: "gpt",
    note: "GPT-4o가 더 빠른 편",
    // TODO: verify — 실제 TTFT(time-to-first-token) 벤치마크 기준
  },
  {
    key: "multimodal",
    label: "이미지 생성",
    gpt:    { display: "지원", value: 1 },
    claude: { display: "미지원", value: 0 },
    unit: "",
    winner: "gpt",
    note: "DALL-E 3 통합 지원",
  },
];

// ─── 총평 데이터 (Verdict Scene) ─────────────────────────────
export interface VerdictItem {
  situation: string;
  winner: "gpt" | "claude";
  reason: string;
}

export const VERDICTS: VerdictItem[] = [
  {
    situation: "복잡한 코딩 / 추론",
    winner: "claude",
    reason: "SWE-bench 압도적 우위",
  },
  {
    situation: "가성비 / 빠른 답변",
    winner: "gpt",
    reason: "가격 6배 저렴, 응답 빠름",
  },
  {
    situation: "긴 문서 / 대용량 파일",
    winner: "claude",
    reason: "200K 컨텍스트 윈도우",
  },
  {
    situation: "이미지 생성 통합",
    winner: "gpt",
    reason: "DALL-E 3 네이티브 지원",
  },
];

// ─── 출처 ──────────────────────────────────────────────────────
export const SOURCES = [
  "OpenAI GPT-4o 공식 발표 2024",
  "Anthropic Claude 3.5/Opus 4 Benchmarks",
  "SWE-bench / MATH-500 / GPQA",
  "OpenAI & Anthropic 공식 가격 2025",
] as const;

// Hook 상수
export const HOOK_CODING_DIFF = "23.5%p";
export const HOOK_PRICE_RATIO = "6x";

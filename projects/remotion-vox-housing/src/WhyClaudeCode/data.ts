// ============================================
// WhyClaudeCode VOX 영상 데이터
// 출처: 2025-2026 공개 연구/공식 문서 기반
// ============================================

export const COLORS = {
  bg: "#0D1117",
  surface: "#161B22",
  accent: "#FF6B35",
  accentGlow: "rgba(255, 107, 53, 0.5)",
  accentDark: "rgba(255, 107, 53, 0.1)",
  blue: "#58A6FF",
  blueGlow: "rgba(88, 166, 255, 0.4)",
  green: "#3FB950",
  text: "#F0F6FC",
  dim: "#8B949E",
  divider: "rgba(255, 255, 255, 0.06)",
} as const;

export const HOOK_STAT = {
  number: "1등",
  description: "Anthropic 공식 해커톤에서\n비개발자(변호사)가 차지",
  context: "코딩 모른다고 못 쓰는 시대는 끝났다",
  source: "Anthropic Claude Code Hackathon",
} as const;

export const COMPARISON = {
  chatgpt: {
    label: "ChatGPT",
    tagline: "알려줍니다",
    sub: "코드를 붙여넣고, 파일을 만들고,\n오류를 해결하고… 직접 해야 합니다",
  },
  claudeCode: {
    label: "Claude Code",
    tagline: "직접 해줍니다",
    sub: "내 컴퓨터에서, 지금 바로",
  },
} as const;

export const FILE_ACTIONS = [
  { icon: "📁", label: "만들고" },
  { icon: "✏️", label: "수정하고" },
  { icon: "🗂️", label: "정리해준다" },
] as const;

export const GITHUB_FLOW = [
  { step: "검색", desc: "깃허브에서 비슷한 거 찾고" },
  { step: "가져오기", desc: "클코한테 '이거 참고해서 만들어'" },
  { step: "완성", desc: "남이 3개월 걸린 걸 하루 만에" },
] as const;

export const AGENT_EXAMPLES = [
  { before: "매일 하던 파일 정리", after: "자동" },
  { before: "매번 작성하던 보고서", after: "자동" },
] as const;

export const PRICING_HERO = {
  price: "$100~200",
  period: "/월",
  features: ["파일 만들기", "코드 작성", "자동화", "GitHub 조립"],
  punchline: "이게 직원이라면?",
} as const;

export const SOURCES = [
  "Anthropic Claude Code Hackathon",
  "GitHub Copilot Research (arxiv:2302.06590)",
  "Stack Overflow Developer Survey 2025",
  "Claude Official Pricing (claude.com/pricing)",
] as const;

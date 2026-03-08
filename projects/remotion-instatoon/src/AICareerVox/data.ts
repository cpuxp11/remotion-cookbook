// ── AI Career VOX Style — Data Constants ─────────────────────────────────────

// Scene 1 — Hook: 날아다니는 단어 앵커 (VOX 시각적 앵커)
export const FLOATING_WORDS = [
  { text: "자소서", x: 120, y: 380, delay: 0,  size: 42 },
  { text: "AI",    x: 680, y: 440, delay: 4,  size: 56 },
  { text: "면접",   x: 200, y: 620, delay: 8,  size: 38 },
  { text: "취업",   x: 720, y: 560, delay: 12, size: 44 },
  { text: "포트폴리오", x: 90, y: 800, delay: 16, size: 34 },
  { text: "합격",   x: 700, y: 720, delay: 20, size: 48 },
] as const;

// Scene 2 — 자소서 3단계
export const RESUME_TIPS = [
  {
    step: "01",
    label: "경험 정리 프롬프트",
    desc: "내 경험을 AI에게 구조화시키기",
    icon: "📋",
  },
  {
    step: "02",
    label: "역량 키워드 추출",
    desc: "직무별 핵심 키워드 자동 매핑",
    icon: "🔑",
  },
  {
    step: "03",
    label: "문장 다듬기",
    desc: "면접관이 원하는 언어로 교정",
    icon: "✍️",
  },
] as const;

// Scene 3 — 면접 Q&A 예시
export const INTERVIEW_QA = [
  {
    q: "지원 동기가 무엇인가요?",
    a: "AI가 핵심 키워드로 자동 분석 후 회사 맞춤 답변 생성",
    delay: 20,
  },
  {
    q: "강점과 약점을 말해보세요",
    a: "내 경험 데이터 기반으로 설득력 있는 스토리 구성",
    delay: 55,
  },
  {
    q: "5년 후 목표는?",
    a: "직무 로드맵 분석 후 현실적·구체적 답변 완성",
    delay: 90,
  },
] as const;

// Scene 4 — 포트폴리오 전략 카드
export const PORTFOLIO_ITEMS = [
  {
    title: "프로젝트 기획서",
    desc: "AI로 기획 → 디자인 → 발표자료 자동화",
    tag: "PLANNING",
    delay: 10,
  },
  {
    title: "GitHub 활동 정리",
    desc: "커밋 히스토리를 성과 스토리로 변환",
    tag: "DEVELOPMENT",
    delay: 40,
  },
  {
    title: "결과물 시각화",
    desc: "데이터를 차트·인포그래픽으로 자동 변환",
    tag: "DESIGN",
    delay: 70,
  },
] as const;

// Scene 5 — 강사 소개
export const INSTRUCTOR = {
  name: "최병찬",
  title: "AI 취업 전략 강사",
  tagline: "AI로 취업 준비 시간을\n90% 단축시키는 법",
  stats: [
    { label: "수강생", value: "2,000+" },
    { label: "합격률", value: "87%" },
    { label: "강의 경력", value: "5년" },
  ],
} as const;

// Scene 6 — CTA
export const CTA = {
  lines: ["지금 바로", "AI 취업 전략", "강의 시작"],
  subtext: "자소서 · 면접 · 포트폴리오\n한 번에 완성",
  instructor: "강사: 최병찬",
  cta: "무료 맛보기 강의 보기",
} as const;

// ── AI Career InfoGraphic — Data Constants ────────────────────────────────────

export const INSTRUCTOR = {
  name: "최병찬",
  title: "AI 취업 전략가",
  tagline: "AI로 취업 준비의 판을 바꾸다",
} as const;

export const RESUME_TIPS = [
  { step: "01", label: "핵심 키워드 추출", desc: "JD에서 AI로 키워드 분석" },
  { step: "02", label: "스토리 구조화", desc: "STAR 기법 자동 초안 생성" },
  { step: "03", label: "맞춤 최적화", desc: "회사별 톤앤매너 피팅" },
] as const;

export const INTERVIEW_TIPS = [
  { icon: "💬", label: "예상 질문 생성", desc: "AI가 JD 기반 질문 300개 생성" },
  { icon: "🎯", label: "약점 분석", desc: "경험 갭 파악 및 보완 전략" },
  { icon: "🔄", label: "모의 면접", desc: "AI와 실전 대화로 반복 훈련" },
] as const;

export const PORTFOLIO_TIPS = [
  { num: "1", label: "결과 수치화", desc: "성과를 숫자로 → 신뢰도 UP" },
  { num: "2", label: "AI 도구 활용 기술", desc: "차별화 경쟁력 어필" },
  { num: "3", label: "맞춤형 큐레이션", desc: "기업별 포트폴리오 자동 편집" },
] as const;

export const CTA = {
  headline: "지금 바로 시작하세요",
  subline: "AI 취업 준비 강의",
  instructor: "최병찬 강사",
  badge: "수강생 누적 1,000+명",
} as const;

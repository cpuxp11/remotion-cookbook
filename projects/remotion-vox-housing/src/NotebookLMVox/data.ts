// ============================================================
// NotebookLM Tutorial — Data & Constants
// 출처: notebooklm.google.com, Google NotebookLM Blog 2026
// ============================================================

// --- 브랜드 색상 ---
export const NLM_COLOR = "#4AC97E"; // NotebookLM 그린
export const GPT_COLOR = "#FF6B6B"; // ChatGPT 레드

// --- Hook: 파일 pills ---
export const FILE_PILLS = [
  "PDF",
  "NEWS",
  "YouTube",
  "Google Docs",
  "AUDIO",
  "MEMO",
] as const;

// --- GPT vs NLM 비교 ---
export interface CompareItem {
  label: string;
  gpt: string;
  nlm: string;
}

export const COMPARE_ITEMS: CompareItem[] = [
  { label: "지식 범위", gpt: "인터넷 전체", nlm: "내 자료만" },
  { label: "환각(거짓말)", gpt: "가끔 발생", nlm: "거의 없음" },
  { label: "출처 표시", gpt: "불분명", nlm: "정확한 번호+원문" },
  { label: "맥락 이해", gpt: "일반적", nlm: "내 문서 기반" },
];

// --- Setup Steps ---
export interface SetupStep {
  number: string;
  title: string;
  subtitle: string;
}

export const SETUP_STEPS: SetupStep[] = [
  { number: "01", title: "접속하기", subtitle: "notebooklm.google.com (Google 로그인 필수)" },
  { number: "02", title: "노트 만들기", subtitle: "'새 노트북 만들기' 클릭" },
  { number: "03", title: "소스 추가", subtitle: "PDF, 유튜브, 구글독스 등 업로드" },
];

// --- 질문 흐름 ---
export interface AskStep {
  number: string;
  title: string;
  desc: string;
}

export const ASK_FLOW: AskStep[] = [
  { number: "1", title: "질문하기", desc: '"해당 회사 인재상에 대해 설명해줘"' },
  { number: "2", title: "답변 확인", desc: "AI가 내 자료 기반으로 답변 생성" },
  { number: "3", title: "출처 확인", desc: "번호 클릭 -> 원문 위치로 이동" },
];

// --- 프롬프트 팁 ---
export const TIP_PROMPT =
  "10년차 전문가 입장에서 놓쳐서는 안 될 키워드 및 사업 내용을 뽑아주고, 그 이유와 답변까지 제시해줘";

export const TIP_RESULTS = [
  "핵심 키워드 추출",
  "사업 내용 정리",
  "답변 방향 제시",
] as const;

// --- Outro 요약 배지 ---
export interface SummaryBadge {
  title: string;
  subtitle: string;
}

export const SUMMARY_BADGES: SummaryBadge[] = [
  { title: "무료", subtitle: "구글 계정만 있으면 OK" },
  { title: "정확", subtitle: "내 자료 기반 답변" },
  { title: "출처", subtitle: "레퍼런스 자동 표시" },
];

// --- 출처 ---
export const SOURCES = [
  "notebooklm.google.com",
  "Google NotebookLM Blog 2026",
] as const;

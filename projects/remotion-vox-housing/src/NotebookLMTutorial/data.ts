// ============================================================
// NotebookLMTutorial — Data & Constants
// 출처: notebooklm.google.com
// ============================================================

// --- Brand Colors ---
export const NLM_GREEN = "#4AC97E";
export const GPT_RED = "#FF6B6B";

// --- Hook: file type pills ---
export const FILE_PILLS = [
  { label: "PDF", icon: "📄" },
  { label: "뉴스 기사", icon: "📰" },
  { label: "YouTube", icon: "▶" },
  { label: "Google Docs", icon: "📝" },
  { label: "오디오", icon: "🎧" },
  { label: "메모", icon: "📋" },
] as const;

// --- GPT vs NLM comparison ---
export interface CompareRow {
  label: string;
  gpt: string;
  nlm: string;
}

export const COMPARE_ROWS: CompareRow[] = [
  { label: "지식 범위", gpt: "인터넷 전체", nlm: "내 자료만" },
  { label: "거짓말(환각)", gpt: "가끔 발생", nlm: "거의 없음" },
  { label: "출처 표시", gpt: "불분명", nlm: "번호 + 원문" },
  { label: "맥락 이해", gpt: "일반적", nlm: "내 문서 기반" },
];

// --- Setup steps ---
export interface SetupStep {
  num: string;
  title: string;
  desc: string;
}

export const SETUP_STEPS: SetupStep[] = [
  { num: "01", title: "접속하기", desc: "notebooklm.google.com" },
  { num: "02", title: "노트 만들기", desc: "'새 노트북 만들기' 클릭" },
  { num: "03", title: "소스 추가", desc: "PDF · YouTube · Docs 업로드" },
  { num: "04", title: "질문하기", desc: "자소서에 필요한 내용 질문" },
];

// --- Ask AI flow ---
export const ASK_EXAMPLES = [
  { q: "해당 회사 인재상에 대해 설명해줘", tag: "기본 질문" },
  { q: "이 회사의 핵심 사업을 정리해줘", tag: "사업 이해" },
  { q: "자소서에 쓸 키워드를 뽑아줘", tag: "키워드 추출" },
] as const;

// --- Pro tip prompt ---
export const PRO_PROMPT =
  "10년차 전문가 입장에서 놓쳐서는 안 될 키워드 및 사업 내용을 뽑아주고, 그 이유와 답변까지 제시해줘";

export const PRO_RESULTS = [
  "핵심 키워드 자동 추출",
  "사업 내용 한눈에 정리",
  "답변 방향까지 제시",
] as const;

// --- Outro badges ---
export interface Badge {
  title: string;
  sub: string;
}

export const OUTRO_BADGES: Badge[] = [
  { title: "무료", sub: "구글 계정만 있으면 OK" },
  { title: "정확", sub: "내 자료 기반 답변" },
  { title: "출처", sub: "레퍼런스 자동 표시" },
];

// --- Sources ---
export const SOURCES = ["notebooklm.google.com"] as const;

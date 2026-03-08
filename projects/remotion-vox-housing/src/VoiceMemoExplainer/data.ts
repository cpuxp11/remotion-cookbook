// ============================================================
// Voice Memo Explainer — Data & Constants
// 음성 메모 자동화 시스템 소개 영상 데이터
// ============================================================

// --- 브랜드 색상 ---
export const VM_COLOR = "#4A90D9"; // 자동화/테크 블루
export const SUCCESS_COLOR = "#4AC97E"; // 성공/완료 그린
export const WARN_COLOR = "#FFE234"; // 경고/강조 옐로우

// --- Hook: 문제점 pills ---
export const PAIN_PILLS = [
  "녹음 다시 듣기",
  "수동 메모 정리",
  "일정 따로 등록",
  "할 일 직접 기록",
] as const;

// --- Flow: 6단계 흐름 ---
export interface FlowStep {
  number: string;
  icon: string;
  title: string;
  subtitle: string;
}

export const FLOW_STEPS: FlowStep[] = [
  { number: "01", icon: "🎙️", title: "녹음", subtitle: "Android 폰에서 녹음" },
  { number: "02", icon: "☁️", title: "업로드", subtitle: "Google Drive 자동 동기화" },
  { number: "03", icon: "⚡", title: "감지", subtitle: "Apps Script 트리거" },
  { number: "04", icon: "🤖", title: "변환", subtitle: "Gemini STT 처리" },
  { number: "05", icon: "📋", title: "추출", subtitle: "요약 + 일정 + 할 일" },
  { number: "06", icon: "📬", title: "전달", subtitle: "Calendar + Telegram" },
];

// --- Auto Actions: 자동 결과물 3가지 ---
export interface ActionResult {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
}

export const ACTION_RESULTS: ActionResult[] = [
  { icon: "📅", title: "캘린더 자동 등록", subtitle: "일정 감지 → Google Calendar", color: "#4A90D9" },
  { icon: "🔔", title: "텔레그램 알림", subtitle: "요약 + 할 일 → 즉시 알림", color: "#4AC97E" },
  { icon: "📁", title: "파일 자동 정리", subtitle: "완료 → Done 폴더 이동", color: "#FFE234" },
];

// --- Tech Challenge: 제한 & 해결 ---
export interface ChallengeRow {
  problem: string;
  limit: string;
  solution: string;
}

export const CHALLENGES: ChallengeRow[] = [
  {
    problem: "대용량 파일",
    limit: "메모리 256MB",
    solution: "청크 업로드",
  },
  {
    problem: "긴 처리 시간",
    limit: "실행 6분 제한",
    solution: "2단계 파이프라인",
  },
];

// --- Cost & Setup ---
export interface CostItem {
  service: string;
  cost: string;
  note: string;
}

export const COST_ITEMS: CostItem[] = [
  { service: "Apps Script", cost: "무료", note: "Google 계정만 필요" },
  { service: "Gemini AI", cost: "무료", note: "무료 티어 충분" },
  { service: "Telegram Bot", cost: "무료", note: "봇 생성 무료" },
];

export interface SetupStep {
  number: string;
  title: string;
  detail: string;
}

export const SETUP_STEPS: SetupStep[] = [
  { number: "1", title: "Gemini API 키", detail: "ai.google.dev에서 발급" },
  { number: "2", title: "Telegram 봇 토큰", detail: "BotFather로 생성" },
  { number: "3", title: "Apps Script 배포", detail: "트리거 설정 후 배포" },
];

// --- Outro: 요약 배지 ---
export interface SummaryBadge {
  title: string;
  subtitle: string;
}

export const SUMMARY_BADGES: SummaryBadge[] = [
  { title: "녹음 1번", subtitle: "나머지는 전부 자동" },
  { title: "월 $3 이하", subtitle: "거의 무료로 운영" },
  { title: "설정 3개", subtitle: "API 키만 넣으면 끝" },
];

// --- 출처 ---
export const SOURCES = [
  "Google Apps Script",
  "Gemini API",
  "Telegram Bot API",
] as const;

// --- 자막 나레이션 텍스트 (씬별) ---
export const SCENE_NARRATIONS = {
  hook: "회의 끝나고 녹음 파일 다시 듣고, 메모 정리하고, 일정 따로 등록하고. 이 반복 작업, 자동으로 처리할 수 있습니다. 녹음 한 번이면 요약부터 일정 등록까지, 전부 알아서 해주는 시스템을 소개합니다.",
  flow: "전체 흐름은 이렇습니다. 안드로이드 폰에서 녹음하면 자동으로 구글 드라이브에 업로드됩니다. 구글 앱스 스크립트가 새 파일을 감지하면, 제미나이 에이아이에게 음성을 텍스트로 변환해달라고 요청합니다. 변환된 텍스트에서 요약, 할 일, 일정을 자동으로 추출하고, 구글 캘린더와 텔레그램으로 결과를 보내줍니다.",
  actions: "자동으로 처리되는 결과물은 세 가지입니다. 첫째, 일정이 감지되면 구글 캘린더에 자동 등록됩니다. 둘째, 요약 결과와 할 일 목록이 텔레그램으로 알림이 옵니다. 셋째, 처리가 끝난 파일은 완료 폴더로 자동 이동됩니다.",
  tech: "구글 앱스 스크립트에는 메모리 256메가바이트, 실행 시간 6분이라는 제한이 있습니다. 긴 녹음 파일은 한 번에 처리할 수 없죠. 그래서 청크 업로드와 2단계 파이프라인을 적용했습니다. 파일을 작은 조각으로 나눠 업로드하고, 변환과 분석을 분리해서 제한 안에서 안정적으로 처리합니다.",
  cost: "비용은 월 3달러 이하입니다. 구글 앱스 스크립트는 무료, 제미나이 에이아이는 무료 티어로 충분하고, 텔레그램 봇도 무료입니다. 설정도 간단합니다. 제미나이 에이피아이 키, 텔레그램 봇 토큰, 구글 앱스 스크립트 배포. 이 세 가지면 끝입니다.",
  outro: "녹음 한 번이면, 나머지는 전부 자동. 반복 작업에서 해방되고 싶다면, 지금 바로 만들어보세요.",
} as const;

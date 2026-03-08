// VacancyBM — AI 기반 공실 수익화 및 자동 정산 플랫폼
// PDF 슬라이드 기반 영상 데이터

export const SLIDES = [
  { file: "vacancy/slide_01.png", title: "AI 기반 공실 수익화 및 자동 정산 플랫폼" },
  { file: "vacancy/slide_02.png", title: "Executive Summary: 공실의 역설을 해결하는 기술" },
  { file: "vacancy/slide_03.png", title: "Operational Bottleneck: 데이터의 파편화" },
  { file: "vacancy/slide_04.png", title: "The Asset Crisis: 공실의 슬럼화와 가치 하락" },
  { file: "vacancy/slide_05.png", title: "Solution Architecture: 중앙화된 데이터 허브" },
  { file: "vacancy/slide_06.png", title: "Zero-Touch Operations: AI 자동 매칭 및 분류" },
  { file: "vacancy/slide_07.png", title: "BM Paradigm Shift: 임대에서 운영 파트너십으로" },
  { file: "vacancy/slide_08.png", title: "Revenue Distribution Models: 수익 분배 시뮬레이션" },
  { file: "vacancy/slide_09.png", title: "Quantifying the Opportunity: 매출 시뮬레이션 로직" },
  { file: "vacancy/slide_10.png", title: "Ecosystem Value Proposition: Win-Win-Win 구조" },
  { file: "vacancy/slide_11.png", title: "Market Validation: 콘텐츠가 채우는 공간" },
  { file: "vacancy/slide_12.png", title: "Expansion Strategy 1: SaaS & AIoT Integration" },
  { file: "vacancy/slide_13.png", title: "Expansion Strategy 2: 부동산의 금융화 (STO)" },
  { file: "vacancy/slide_14.png", title: "Execution Roadmap: 상용화 단계별 전략" },
  { file: "vacancy/slide_15.png", title: "Conclusion: 공실 관리, 그 이상의 가치" },
] as const;

// 각 슬라이드별 프레임 (30fps 기준)
// 커버 + 결론은 좀 더 길게, 나머지는 5초씩
export const SCENE_FRAMES: Record<string, number> = {
  slide_01: 180, // 커버: 6초
  slide_02: 180, // Executive Summary: 6초
  slide_03: 150, // Bottleneck: 5초
  slide_04: 150, // Asset Crisis: 5초
  slide_05: 180, // Solution: 6초
  slide_06: 150, // Zero-Touch: 5초
  slide_07: 150, // BM Paradigm: 5초
  slide_08: 180, // Revenue: 6초
  slide_09: 180, // Quantifying: 6초
  slide_10: 150, // Ecosystem: 5초
  slide_11: 150, // Market: 5초
  slide_12: 150, // Expansion 1: 5초
  slide_13: 150, // Expansion 2: 5초
  slide_14: 150, // Roadmap: 5초
  slide_15: 180, // Conclusion: 6초
};

export const BG_TEXTURE = "assets/noonoji-portfolio/bg-texture.mp4";

// 슬라이드별 자막 (핵심 요약 1~2문장)
export const CAPTIONS: string[] = [
  "AI 기반 공실 수익화 및 자동 정산 플랫폼\n수기 데이터 입력에서 자산 가치 극대화 솔루션으로의 전환",
  "공실의 역설 해결 · 정산 프로세스 완전 자동화 · 운영의 확장성 확보\n수익 공유형(Revenue Share) 모델로 패러다임 전환",
  "운영자는 영업과 기획이 아닌, 영수증 엑셀 입력에 업무 시간의 80%를 소비\n7개 사업장 · 다양한 결제 단말 · 항목별 데이터 없음",
  "높은 고정 임대료 → 장기 공실 → 건물 슬럼화 → 자산 가치 평가 절하\n서울 오피스 공실률 2.6% vs 중대형 상가 공실률 13.5%",
  "API · AI 스크래핑 · CSV 업로드 → Single Source of Truth(DB)\n엑셀은 'DB'가 아닌 'Viewer'로 전환, 데이터의 무결성과 실시간성 확보",
  "AI Matching Logic으로 결제 데이터를 자동 분류 및 매칭\n운영자는 '입력'하지 않고 '확인'만 함으로써 매출 증대 활동에 집중",
  "Fixed Rent(고정 임대) → Revenue Share(수익 공유)로 전환\n임차인의 성공이 곧 건물주의 수익이 되는 Positive-Sum 구조",
  "Case A: 총매출 기준 (Operator 75~80%, Platform 5~10%, Landlord 10~15%)\nCase B: 순수익 기준 — 운영 비용 공제 후 배분, 플랫폼의 데이터 투명성이 필수",
  "월 매출 = 유동인구 × 전환율 × 객단가 × 30\n성수동 20평 공실 → 월 매출 6억 원 달성 시 임대인 수익 6,000만 원 (고정 월세 대비 4배)",
  "Landlord: 자산 가치 방어 · 투명한 정산 · 공실 리스크 해소\nOperator: 운영 효율성 극대화 · 관리 사이트 폭발적 확장",
  "팝업스토어 2024→2025년 80% 성장(3,077개)\n전국 중대형 상가 공실률 13.5% — 콘텐츠와 시스템이 필요한 시점",
  "Internal Tool → B2B SaaS → AIoT Integration\nMVP & DB 표준화 → 요양원·병원 등 유사 산업 확장 → 물리적 관리 자동화",
  "부동산의 금융화(Financialization - STO)\n안정된 운영 수익(Cash Flow)은 그 자체로 거래 가능한 금융 상품",
  "Step 1: 데이터 표준화 & 대시보드 MVP → Step 2: 수익 공유 모델 적용\nStep 3: 오픈 플랫폼(SaaS) 런칭 → Step 4: AIoT 연동 & 금융 상품 연계",
  "우리는 단순히 빈 공간을 채우는 것이 아닙니다.\n기술을 통해 지속 가능한 수익(Revenue)을 엔지니어링합니다.",
];

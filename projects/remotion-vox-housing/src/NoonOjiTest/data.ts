// NoonOjiTest — 에셋 경로 & 자막 데이터
export const ASSETS = {
  bg: "assets/noonoji-test/bg-texture.mp4",
  noonoji: "assets/noonoji-test/noonoji.jpg",
  slideDeepResearch: "assets/noonoji-test/slide-deepresearch.png",
  slideNotebookLM: "assets/noonoji-test/slide-notebooklm.png",
  slideMatching: "assets/noonoji-test/slide-matching.png",
};

export interface SubtitleEntry {
  text: string;
  startFrame: number;
  endFrame: number;
}

// 씬별 자막 (30fps 기준, 총 1800프레임 = 60초)
export const SUBTITLES: SubtitleEntry[] = [
  // Hook (0~210)
  { text: "AI로 취업 준비하는 시대", startFrame: 15, endFrame: 90 },
  { text: "단 10분이면 충분합니다", startFrame: 100, endFrame: 195 },

  // Scene 1: 딥리서치 (210~630)
  { text: "STEP 1. 딥리서치로 회사 분석", startFrame: 240, endFrame: 360 },
  { text: "삼성전자 DX부문 마케팅 전략부터", startFrame: 370, endFrame: 470 },
  { text: "채용 트렌드까지 한 번에 파악!", startFrame: 480, endFrame: 600 },

  // Scene 2: 노트북LM (630~1050)
  { text: "STEP 2. 노트북LM으로 보고서 요약", startFrame: 660, endFrame: 780 },
  { text: "100페이지 사업보고서도", startFrame: 790, endFrame: 880 },
  { text: "핵심만 쏙쏙 뽑아줍니다", startFrame: 890, endFrame: 1020 },

  // Scene 3: 인재상 매칭 (1050~1470)
  { text: "STEP 3. AI로 인재상 매칭", startFrame: 1080, endFrame: 1200 },
  { text: "내 경험을 회사 인재상에 맞게", startFrame: 1210, endFrame: 1320 },
  { text: "자동으로 연결해줍니다", startFrame: 1330, endFrame: 1440 },

  // Outro (1470~1800)
  { text: "AI는 도구일 뿐,", startFrame: 1500, endFrame: 1600 },
  { text: "결국 당신의 이야기가 합격을 만듭니다", startFrame: 1610, endFrame: 1770 },
];

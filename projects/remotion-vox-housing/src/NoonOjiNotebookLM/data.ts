// NoonOjiNotebookLM — 에셋 경로 & 자막 데이터
export const ASSETS = {
  bg: "assets/noonoji-test/bg-texture-03.mp4",
  noonoji: "assets/noonoji-test/noonoji.jpg",
  slideNotebookLM: "assets/noonoji-test/slide-notebooklm.png",
};

export interface SubtitleEntry {
  text: string;
  startFrame: number;
  endFrame: number;
}

// 씬별 자막 (30fps 기준)
// Hook(0~180) Intro(180~420) Compare(420~690) HowTo(690~990) Tips(990~1230) Deep(1230~1410) Outro(1410~1500)
// (전환 오버랩 -15f씩 있지만 자막은 대략적 타이밍)
export const SUBTITLES: SubtitleEntry[] = [
  // Hook (0~180)
  { text: "자소서 쓰려고 자료 찾다가 파일 난장판 된 적 있지 않나요?", startFrame: 15, endFrame: 100 },
  { text: "PDF, 뉴스, 유튜브... 정리가 안 되죠", startFrame: 110, endFrame: 170 },

  // Intro (180~420)
  { text: "NotebookLM을 소개합니다!", startFrame: 200, endFrame: 290 },
  { text: "내가 올린 자료 안에서만 답변하는 AI", startFrame: 300, endFrame: 410 },

  // Compare (420~690)
  { text: "왜 NotebookLM인가?", startFrame: 440, endFrame: 520 },
  { text: "ChatGPT보다 정확하고, 출처도 명확!", startFrame: 540, endFrame: 680 },

  // HowTo (690~990)
  { text: "사용법은 간단합니다", startFrame: 710, endFrame: 790 },
  { text: "구글 로그인 → 소스 추가 → 질문하기", startFrame: 800, endFrame: 910 },
  { text: "PDF, 유튜브, 구글독스 전부 넣을 수 있어요", startFrame: 920, endFrame: 980 },

  // Tips (990~1230)
  { text: "자소서에 뭘 써야 할지 모르겠다면?", startFrame: 1010, endFrame: 1100 },
  { text: "AI에게 역으로 질문하세요!", startFrame: 1110, endFrame: 1220 },

  // DeepResearch (1230~1410)
  { text: "소스 찾기 귀찮다면? Deep Research 기능!", startFrame: 1250, endFrame: 1350 },
  { text: "심층 보고서를 자동으로 검색해줍니다", startFrame: 1360, endFrame: 1400 },

  // Outro (1410~1500)
  { text: "NotebookLM으로 자소서 준비 시간을 절반으로!", startFrame: 1420, endFrame: 1490 },
];

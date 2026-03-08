// NoonOjiPortfolio — 에셋 경로 & 자막 데이터
// "AI로 1일만에 포트폴리오 작성해서 취뽀하기" 영상 (약 6분)

export const ASSETS = {
  bg: "assets/noonoji-portfolio/bg-texture.mp4",
  noonoji: "assets/noonoji-portfolio/noonoji.jpg",
  claudeAnalysis: "assets/noonoji-portfolio/claude-analysis.png",
  perplexitySearch: "assets/noonoji-portfolio/perplexity-search.png",
  portfolioCover: "assets/noonoji-portfolio/portfolio-cover.png",
  portfolioProject: "assets/noonoji-portfolio/portfolio-project.png",
  portfolioPage1: "assets/noonoji-portfolio/portfolio-page1.png",
};

export interface SubtitleEntry {
  text: string;
  startFrame: number;
  endFrame: number;
}

// ─── 프레임 계산 ──────────────────────────────────────────
// 총 약 6분 = ~10,800 프레임 (30fps)
// 전환 오버랩: 19 transitions × 15f = 285f
// 따라서 rawTotal = ~11,085
export const SCENE_FRAMES = {
  // Part 0: 오프닝 (0:00 ~ 0:36, 36초 = 1080f raw)
  hook: 300,      // 씬1: Hook (10초)
  intro: 360,     // 씬2: Intro (12초)
  tools: 420,     // 씬3: 도구 소개 (14초)

  // Part 1: 회사 인재상 파악 (0:36 ~ 1:24, 48초 = 1440f raw)
  step1Title: 300,    // 씬4: Step1 제목 (10초)
  whyFirst: 360,      // 씬5: 왜 인재상이 먼저인가 (12초)
  claudeDemo: 420,    // 씬6: Claude 분석 데모 (14초)
  promptTip: 360,     // 씬7: 프롬프트 팁 (12초)

  // Part 2: 내 경험 정리 (1:24 ~ 2:02, 38초 = 1140f raw)
  step2Title: 360,    // 씬8: Step2 제목 (12초)
  aiPick: 420,        // 씬9: Claude로 경험 추려내기 (14초)
  pickResult: 360,    // 씬10: 추천 결과 (12초)

  // Part 3: 포트폴리오 형식 (2:02 ~ 2:38, 36초 = 1080f raw)
  step3Title: 300,    // 씬11: Step3 제목 (10초)
  perplexityDemo: 390, // 씬12: Perplexity 데모 (13초)
  canvaDemo: 390,     // 씬13: 첫 장 디자인 (13초)

  // Part 4: 포트폴리오 제작 (2:38 ~ 3:30, 52초 = 1560f raw)
  step4Title: 360,    // 씬14: Step4 제목 (12초)
  projectExample: 420, // 씬15: 프로젝트 예시 (14초)
  realCase: 360,      // 씬16: 실제 사례 (12초)
  finalResult: 420,   // 씬17: 완성본 (14초)

  // Part 5: 결과 & 마무리 (3:30 ~ 4:08, 38초 = 1140f raw)
  result: 420,        // 씬18: 결과 (14초)
  lesson: 420,        // 씬19: 교훈 (14초)
  outro: 300,         // 씬20: Outro (10초)
} as const;

// ─── 자막 데이터 ──────────────────────────────────────────
// 누적 프레임 = 각 씬 시작점 (전환 오버랩 -15f 감안)
// 씬1: 0~300
// 씬2: ~285~645
// 씬3: ~630~1050
// ... 이후 ~15f 오버랩씩

export const SUBTITLES: SubtitleEntry[] = [
  // 씬1: Hook (0~300)
  { text: "포트폴리오 때문에 밤새본 적 있지 않나요?", startFrame: 20, endFrame: 110 },
  { text: "뭘 써야 할지 모르겠고, 디자인은 더 막막하고...", startFrame: 120, endFrame: 200 },
  { text: "근데 이걸 AI로 하루 만에 끝낼 수 있다면?", startFrame: 210, endFrame: 290 },

  // 씬2: Intro (~285~645)
  { text: "이건 실제로 합격한 사람의 후기입니다", startFrame: 310, endFrame: 440 },
  { text: "AI 도구 3개만 있으면 하루 만에 가능해요", startFrame: 460, endFrame: 620 },

  // 씬3: 도구 소개 (~630~1050)
  { text: "Claude는 분석과 글 작성, Perplexity는 리서치", startFrame: 660, endFrame: 780 },
  { text: "Canva는 디자인 담당이에요", startFrame: 790, endFrame: 880 },
  { text: "전부 무료입니다!", startFrame: 900, endFrame: 1020 },

  // 씬4: Step1 제목 (~1035~1335)
  { text: "첫 번째 단계는 회사가 뭘 원하는지 파악하는 겁니다", startFrame: 1060, endFrame: 1180 },
  { text: "공고문, 유튜브, 블로그 자료를 모아서 AI에게 맡기세요", startFrame: 1190, endFrame: 1320 },

  // 씬5: 왜 인재상이 먼저인가 (~1320~1680)
  { text: "콧수염 화가 이야기 아세요?", startFrame: 1345, endFrame: 1440 },
  { text: "회사가 원하는 걸 모르면 아무리 열심히 써도 소용없어요", startFrame: 1450, endFrame: 1580 },
  { text: "그래서 인재상 파악이 1순위입니다", startFrame: 1590, endFrame: 1665 },

  // 씬6: Claude 분석 데모 (~1665~2085)
  { text: "회사 자료를 Claude에 넣고 이렇게 물어보세요", startFrame: 1690, endFrame: 1810 },
  { text: "'이 자료를 기반으로 핵심 내용이 뭐라고 생각하니?'", startFrame: 1820, endFrame: 1950 },
  { text: "AI가 회사의 인재상을 체계적으로 정리해줍니다", startFrame: 1960, endFrame: 2070 },

  // 씬7: 프롬프트 팁 (~2070~2430)
  { text: "프롬프트에 직무를 구체적으로 넣으면 더 정확해져요", startFrame: 2095, endFrame: 2230 },
  { text: "자료가 많을수록 분석 품질이 올라갑니다", startFrame: 2240, endFrame: 2400 },

  // 씬8: Step2 제목 (~2415~2775)
  { text: "경험을 그냥 나열하면 안 됩니다", startFrame: 2440, endFrame: 2550 },
  { text: "배경, 문제, 해결, 성과 4단계로 정리하세요", startFrame: 2560, endFrame: 2680 },
  { text: "이게 면접관이 보고 싶어하는 구조예요", startFrame: 2690, endFrame: 2760 },

  // 씬9: AI 경험 추려내기 (~2760~3180)
  { text: "분석한 인재상과 내 경험을 같이 넣고 물어보세요", startFrame: 2785, endFrame: 2920 },
  { text: "AI가 내 경험에서 강조할 포인트를 골라줍니다", startFrame: 2930, endFrame: 3060 },
  { text: "생각지 못한 연결고리를 발견할 수 있어요", startFrame: 3070, endFrame: 3165 },

  // 씬10: 추천 결과 (~3165~3525)
  { text: "실제로 뉴스레터 경험이 1순위로 추천되었습니다", startFrame: 3190, endFrame: 3340 },
  { text: "AI 활용과 커뮤니티 리더십이 그 다음이었죠", startFrame: 3350, endFrame: 3510 },

  // 씬11: Step3 제목 (~3510~3810)
  { text: "이제 형식을 잡아야 해요", startFrame: 3535, endFrame: 3640 },
  { text: "Perplexity로 성공 사례를 먼저 찾아보세요", startFrame: 3650, endFrame: 3795 },

  // 씬12: Perplexity 데모 (~3795~4185)
  { text: "Perplexity에 '성공적인 포트폴리오 사례'를 검색하세요", startFrame: 3820, endFrame: 3960 },
  { text: "글뿐만 아니라 영상 레퍼런스도 추천해줍니다", startFrame: 3970, endFrame: 4080 },
  { text: "이 형식들을 참고해서 내 것을 만들면 됩니다", startFrame: 4090, endFrame: 4170 },

  // 씬13: 첫 장 디자인 (~4170~4560)
  { text: "Canva에서 포트폴리오 템플릿을 골라주세요", startFrame: 4195, endFrame: 4320 },
  { text: "미리캔버스도 괜찮아요", startFrame: 4330, endFrame: 4410 },
  { text: "첫 장은 이렇게 핵심 역량 3가지를 요약합니다", startFrame: 4420, endFrame: 4545 },

  // 씬14: Step4 제목 (~4545~4905)
  { text: "이제 본격적으로 만들어볼게요", startFrame: 4570, endFrame: 4670 },
  { text: "첫 장에는 핵심 역량을 3문장으로 요약하세요", startFrame: 4680, endFrame: 4800 },
  { text: "프로젝트는 목표, 문제, 해결, 성과 4단계로요", startFrame: 4810, endFrame: 4890 },

  // 씬15: 프로젝트 예시 (~4890~5310)
  { text: "이렇게 프로젝트 하나를 4단계로 풀어냅니다", startFrame: 4915, endFrame: 5060 },
  { text: "목표가 뭐였고, 어떤 문제가 있었고", startFrame: 5070, endFrame: 5180 },
  { text: "어떻게 해결했고, 결과가 어땠는지", startFrame: 5190, endFrame: 5295 },

  // 씬16: 실제 사례 (~5295~5655)
  { text: "실제 사례를 하나 보여드릴게요", startFrame: 5320, endFrame: 5430 },
  { text: "AI가 질문을 만들고, 사람이 최종 선별합니다", startFrame: 5440, endFrame: 5560 },
  { text: "이런 구체적인 사례가 면접관에게 먹힙니다", startFrame: 5570, endFrame: 5640 },

  // 씬17: 완성본 (~5640~6060)
  { text: "이렇게 완성된 페이지를 보시면", startFrame: 5665, endFrame: 5790 },
  { text: "목표와 문제점이 위에, 해결방안과 결과가 아래에", startFrame: 5800, endFrame: 5940 },
  { text: "깔끔하게 정리되어 있죠", startFrame: 5950, endFrame: 6045 },

  // 씬18: 결과 (~6045~6465)
  { text: "결과적으로 원하는 기업에 합격했습니다", startFrame: 6070, endFrame: 6200 },
  { text: "AI 도구에 하루만 투자하면 됩니다", startFrame: 6210, endFrame: 6340 },
  { text: "물론 가장 중요한 건 진짜 경험이에요", startFrame: 6350, endFrame: 6450 },

  // 씬19: 교훈 (~6450~6870)
  { text: "AI가 글은 써줄 수 있어요", startFrame: 6475, endFrame: 6560 },
  { text: "하지만 경험은 만들어주지 못합니다", startFrame: 6570, endFrame: 6680 },
  { text: "밖으로 나가서 사람을 만나세요", startFrame: 6690, endFrame: 6780 },
  { text: "그게 진짜 경쟁력입니다", startFrame: 6790, endFrame: 6855 },

  // 씬20: Outro (~6855~7155)
  { text: "AI + 경험 = 최강 포트폴리오!", startFrame: 6880, endFrame: 6990 },
  { text: "구독과 좋아요 부탁드립니다", startFrame: 7000, endFrame: 7120 },
];

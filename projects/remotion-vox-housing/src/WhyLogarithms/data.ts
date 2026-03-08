export const WHY_LOG = {
  // Scene 1: Hook
  hookQuake1: "5.0",
  hookQuake2: "6.0",
  hookMultiplier: 32,
  hookPunch: "2배? 아닙니다.",

  // Scene 4: Formula
  formula: "\\log_{10} x",
  formulaMeaning: "10을 몇 번 곱해야 x가 되는가?",

  // Scene 5: Paper fold
  foldSteps: [
    { folds: 1, layers: 2 },
    { folds: 2, layers: 4 },
    { folds: 10, layers: 1024 },
    { folds: 42, layers: null, label: "달까지 닿는 두께" },
  ] as const,
  foldFormula: "\\log_2(1024) = 10",

  // Scene 6: With vs Without log
  soundRaw: [
    { label: "속삭임", value: "0.000001 W/m²", db: "20dB" },
    { label: "대화", value: "0.001 W/m²", db: "60dB" },
    { label: "록콘서트", value: "1 W/m²", db: "120dB" },
    { label: "제트엔진", value: "100 W/m²", db: "140dB" },
  ] as const,

  // Scene 7: Real world cards
  cards: [
    {
      emoji: "🌍",
      title: "리히터 규모",
      desc: "규모 1 올라갈 때마다",
      highlight: "에너지 32배",
      detail: "5.0 → 7.0 = 32 × 32 ≈ 1,000배",
    },
    {
      emoji: "🧪",
      title: "pH 산성도",
      desc: "pH 1 내려갈 때마다",
      highlight: "H⁺ 농도 10배",
      detail: "레몬(pH2)은 물(pH7)보다 10만 배 산성",
    },
    {
      emoji: "💰",
      title: "복리 수익",
      desc: "자산 2배 되는 기간?",
      highlight: "72의 법칙",
      detail: "연 7% → 72÷7 ≈ 10년",
    },
  ] as const,

  // Scene 8: Graph
  graphFormula: "y = \\log_{10} x",
  graphXRange: [-1, 1200] as [number, number],
  graphYRange: [-1, 4] as [number, number],
  graphMarkers: [
    { x: 1, label: "log(1)=0" },
    { x: 10, label: "log(10)=1" },
    { x: 100, label: "log(100)=2" },
    { x: 1000, label: "log(1000)=3" },
  ],

  // Scene 9: Summary
  summaryLine1: "인간이 감당할 수 없는 스케일을",
  summaryLine2: "인간이 이해할 수 있는 숫자로",

  // Scene 10: Outro
  source: "출처: USGS, ISO 226, Rule of 72",
} as const;

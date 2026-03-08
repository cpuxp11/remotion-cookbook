export const LOG_DATA = {
  title: "로그함수의 성질",
  hookStat: "10", // log scale — 지진 규모 1 차이 = 에너지 10배
  hookUnit: "배",
  hookSubtitle: "지진 규모 1 차이 = 에너지 차이",
  hookHeadline: "세상을 측정하는 수학의 도구",

  formula: "\\log_a b = c \\iff a^c = b",
  formulaLabel: "로그의 정의",

  derivationSteps: [
    { formula: "\\log_a (MN) = \\log_a M + \\log_a N", label: "곱셈 법칙" },
    { formula: "\\log_a \\frac{M}{N} = \\log_a M - \\log_a N", label: "나눗셈 법칙" },
    { formula: "\\log_a M^k = k \\log_a M", label: "거듭제곱 법칙" },
    { formula: "\\log_a b = \\frac{\\log_c b}{\\log_c a}", label: "밑 변환 공식" },
  ],

  // Example: log_2(8) = 3
  exampleSteps: [
    { formula: "\\log_2 8 = x", label: "문제" },
    { formula: "2^x = 8", label: "정의 적용" },
    { formula: "2^x = 2^3", label: "8 = 2³" },
    { formula: "x = 3", label: "답" },
  ],

  // Graph: y = log_2(x)
  graphFn: "Math.log2(x)",
  graphLabel: "y = log₂(x)",
  graphXRange: [-1, 8] as [number, number],
  graphYRange: [-3, 4] as [number, number],
  graphAnnotations: [
    { x: 1, label: "log₂(1)=0" },
    { x: 2, label: "log₂(2)=1" },
    { x: 4, label: "log₂(4)=2" },
    { x: 8, label: "log₂(8)=3" },
  ],

  source: "로그 — 존 네이피어, 1614년 발표",
} as const;

export const QUADRATIC_DATA = {
  hookStat: "100%",
  hookLabel: "고등학생이 반드시 외우는 공식",
  formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
  general: "ax^2 + bx + c = 0",
  example: { a: 1, b: -5, c: 6 }, // x² - 5x + 6 = 0 → x=2, x=3
  derivationSteps: [
    { formula: "ax^2 + bx + c = 0", label: "일반형" },
    { formula: "x^2 + \\frac{b}{a}x + \\frac{c}{a} = 0", label: "양변을 a로 나누기", highlight: ["a"] },
    { formula: "x^2 + \\frac{b}{a}x = -\\frac{c}{a}", label: "상수항 이항" },
    { formula: "(x + \\frac{b}{2a})^2 = \\frac{b^2 - 4ac}{4a^2}", label: "완전제곱식", highlight: ["b", "a", "c"] },
    { formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", label: "양변에 루트 → 근의 공식" },
  ],
  exampleSteps: [
    { formula: "x^2 - 5x + 6 = 0", label: "예제: a=1, b=-5, c=6" },
    { formula: "x = \\frac{5 \\pm \\sqrt{25 - 24}}{2}", label: "공식에 대입" },
    { formula: "x = \\frac{5 \\pm 1}{2}", label: "판별식 계산" },
    { formula: "x = 3 \\text{ 또는 } x = 2", label: "두 근", highlight: ["3", "2"] },
  ],
  source: "Al-Khwarizmi, 820 AD",
} as const;

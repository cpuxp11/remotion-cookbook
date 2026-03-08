export const PYTHAGORAS_DATA = {
  hookStat: "2500년",
  hookLabel: "피타고라스 정리가 사용된 역사",
  formula: "a^{2} + b^{2} = c^{2}",
  example: { a: 3, b: 4, c: 5 },
  steps: [
    { formula: "a^{2} + b^{2} = c^{2}", label: "피타고라스 정리" },
    { formula: "3^{2} + 4^{2} = c^{2}", label: "a=3, b=4 대입", highlight: ["3", "4"] },
    { formula: "9 + 16 = c^{2}", label: "제곱 계산" },
    { formula: "25 = c^{2}", label: "좌변 합산" },
    { formula: "c = 5", label: "양변에 루트", highlight: ["5"] },
  ],
  source: "Euclid's Elements, Book I, Prop. 47",
} as const;

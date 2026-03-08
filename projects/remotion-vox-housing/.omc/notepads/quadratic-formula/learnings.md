# QuadraticFormula — Learnings

## KaTeX CSS is required for \frac and \sqrt
- Without `import "katex/dist/katex.min.css"` in MathFormula.tsx and FormulaSteps.tsx,
  fractions (\frac), square roots (\sqrt), and superscripts render as invisible/zero-height.
- Simple formulas like `a^2 + b^2 = c^2` appear (as plain `a2 + b2 = c2`) but \frac is invisible.
- Fix: add the CSS import directly in the component file — Vite handles it.
- Added to both MathFormula.tsx AND FormulaSteps.tsx.

## TypeScript: `as const` tuples need spread to cast to string[]
- `QUADRATIC_DATA.derivationSteps` uses `as const` so `highlight` is `readonly ["a"]`
- Cast: `[...s.highlight] as string[]` — spread first, then cast. Direct `as string[]` fails.

## FormulaSteps alignEquals splits at first "=" in formula string
- Complex LaTeX like `(x + \frac{b}{2a})^2 = \frac{b^2 - 4ac}{4a^2}` splits correctly.
- But the left/right halves can look fragmented without KaTeX CSS — always import CSS.

## TransitionSeries reuse pattern
- Storing `fadeTransition` as a const JSX element works correctly in TransitionSeries.

## staggerFrames: 75 for complex derivation steps
- 5 complex LaTeX steps × 75f = 375f stagger, scene is 420f — enough reading time.
- For simple formulas (no \frac), 60f default is fine.

## Graph scene frame timing
- At frame 750 (into 210f GraphScene starting at 765 = 150+180+420+15+15+15-15 ≈ 750),
  curve was still mid-draw at 50f draw speed. Frame 870 showed complete graph with markers.
- curveDrawFrames: 50 for parabola is sufficient.

## DerivationScene font overflow fix
- Used `typeMath.inline` (48px) instead of `typeMath.display` (72px) for 5 steps.
- With display size, 5 steps overflow the 1080px height container.

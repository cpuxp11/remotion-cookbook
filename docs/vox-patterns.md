# VOX Style Remotion Patterns

## SVG Animation: 3 Bug Patterns

### 1. strokeDasharray early leak

**Symptom**: path가 애니메이션 시작 전에 부분적으로 보임
**Cause**: `strokeDasharray` 값이 실제 경로 길이보다 짧으면 dash 패턴이 반복 → 숨겨야 할 구간 노출

**Fix**:
```typescript
// 두 점 거리의 1.5배를 항상 dasharray로 사용
const SAFE_PATH_LEN = Math.sqrt(
  Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
) * 1.5;
// bezier는 chord보다 길기 때문에 1.5배 마진 필수
```

```tsx
<path
  strokeDasharray={SAFE_PATH_LEN}
  strokeDashoffset={SAFE_PATH_LEN * (1 - progress)}
/>
```

### 2. Dashed line reveal - strokeDashoffset breaks pattern

**Symptom**: strokeDashoffset으로 dashed line을 reveal하면 dash 간격이 뭉개짐
**Cause**: dashoffset 애니메이션이 기존 dasharray 패턴을 파괴

**Fix (clipPath)**:
```tsx
<defs>
  <clipPath id="lineReveal">
    <rect x={X - 8} y={0} width={16} height={totalHeight * progress} />
  </clipPath>
</defs>
<line
  strokeDasharray="15 15"
  clipPath="url(#lineReveal)"
/>
```

### 3. Spring negative value flickering

**Symptom**: spring 시작 직후 요소가 음수 scale로 뒤집히거나 깜빡임
**Cause**: spring() 반환값이 초기에 살짝 음수가 될 수 있음

**Fix**: 항상 클램프
```typescript
const scale = Math.max(0, spring({ frame: frame - delay, fps, config: { damping: 8 } }));
```

---

## Anchor → Absolute Position Conversion

```
TIMELINE_X = composition.width / 2      // 세로 타임라인 중심 x
NODE_Y     = height / 2 + offsetY       // 예: 540 + (-100) = 440

nodeRight  → CSS left  = TIMELINE_X + node.radius + offsetX
nodeLeft   → CSS right = (width - TIMELINE_X) + abs(offsetX)
                         // 반드시 CSS right 속성으로! translateX 아님

titleBottom → underline y = TITLE_TOP + lineHeight * lineCount + offsetY
arrowEnd   → image top-left 기준점으로 사용
```

### CSS right Example

```typescript
const TIMELINE_X = 960;
const TITLE_RIGHT = TIMELINE_X - 30;

// ❌ 틀림: left: TITLE_RIGHT - TITLE_WIDTH
// ✅ 맞음: right: width - TITLE_RIGHT
<div style={{
  right: 1920 - TITLE_RIGHT,
  width: TITLE_WIDTH,
  textAlign: "right",
}}>
```

---

## Animation Timing (VOX Style)

```
총 등장 구간: 0~90 frames (3초 @ 30fps)
hold 구간:   90~150 frames (2초 정지)

딜레이 배분:
  배경/구조물 (라인)  → delay: 0,  duration: 30
  앵커 (노드 circle) → delay: 15, spring bouncy
  년도/숫자 텍스트   → delay: 20, duration: 20
  타이틀 텍스트      → delay: 25, duration: 30
  장식 (언더라인)    → delay: 35, duration: 35
  화살표 (path)      → delay: 45, duration: 40
  이미지             → delay: 55, duration: 35

핵심: 텍스트는 내레이션보다 0.5초(15 frames) 먼저 등장
```

---

## QA Still Frame Routine

```bash
npx remotion still {CompId} /tmp/f0.png  --frame=0   # 라인 시작
npx remotion still {CompId} /tmp/f45.png --frame=45  # 중간 상태
npx remotion still {CompId} /tmp/f90.png --frame=90  # 완성 상태
```

Checklist:
- [ ] frame 0에서 화살표/path가 보이지 않는가 (dasharray 버그 없음)
- [ ] frame 45에서 타이틀은 있고 이미지는 아직 없는가 (타이밍 맞음)
- [ ] frame 90에서 모든 요소 완전히 등장했는가

---

## Scene Layout: 3 Traps

### Trap 1: Korean title + absolute positioning overlap

한글 타이틀이 있는 씬은 **콘텐츠 시작 top ≥ 230px** 확보
- caption(28px) + title(72px) + gap(12px) + 여유(40px) = 232px
- Pretendard 900 weight 한글은 영문 대비 ascender 10~15% 더 큼

### Trap 2: springTiming() without durationInFrames → white screen at end

```tsx
// ❌ 위험: spring이 자동으로 duration 계산
springTiming({ config: { damping: 200 } })

// ✅ 안전: 항상 durationInFrames 명시
springTiming({ config: { damping: 200 }, durationInFrames: T })
```

### Trap 3: count-up animation mid-capture → false bug report

카운터 씬은 **애니메이션 완료 시점 + 30프레임** 이후에 QA 캡처

---

## VOX Composition Standard Structure

```
src/{CompositionName}/
  ├── data.ts       ← 색상 상수, 데이터 배열, SOURCES
  ├── index.tsx     ← TransitionSeries + TOTAL_FRAMES export
  └── scenes/       ← 개별 씬 컴포넌트
```

**TransitionSeries formula**: `TOTAL_FRAMES = sum(scenes) - (scenesCount - 1) * T` (T=15)

### Scene Combinations by Type

| 유형 | 키워드 | 핵심 컴포넌트 |
|------|--------|--------------|
| 비교형 | vs, 비교 | SplitScreen, 양방향 바차트, 카드 비교 |
| 추이형 | 추이, 왜 | evolvePath 라인차트, 파이차트, Trail 카운터 |
| 랭킹형 | 순위, TOP | 바차트, WaffleChart, fitText |
| 구조형 | 구조, 원가 | 파이차트, AnnotationCallout, 브레이크다운 |

### BeforeAfter Component Limitation

- 이미지 비교 → OK
- 중앙 정렬 텍스트 비교 → NG (겹침 발생)
- 해결: 텍스트 비교는 **카드 레이아웃** (side-by-side 카드 + VS 디바이더) 사용

---

## Design Assets

**Pretendard Font CDN**:
- ❌ `cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/...` → 404
- ✅ `cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2`
- 반드시 `npm/` 경로 사용, `gh/` 경로는 죽음

**Achromatic Design System**: bg #FFF, surface #F5F5F5, fg #1A1A1A, muted #888, accent #FF6B35

**Open Peeps**: CC0 라이선스, SVG를 `public/assets/`에 넣고 `staticFile()` 사용

---

## Subtitle (SubtitleOverlay) Pattern

### Rules
1. 문장 경계 엄수: `.?!` 기준 분리
2. 색상 하이라이트 X: 흰색 텍스트만
3. 단어 움직임 X: 개별 단어 애니메이션 금지
4. 배경 박스 X: `text-shadow`만 사용
5. 페이지 전환: 부드러운 fade-in만 (damping: 200)

### Implementation

```typescript
// 문장 분리 → 문장 내 N단어 페이지 → 균등 프레임 배분
const sentences = text.split(/(?<=[.?!])\s+/);
// 각 문장 내에서만 wordsPerPage(4)씩 묶기
```

Style: Pretendard 48px, weight 900, `#FFFFFF`, text-shadow 2겹
Position: `bottomOffset: 100px`, `padding: 0 120px`

---

## KaTeX in Remotion

### MathML Mode Required
- `output: "mathml"` 사용 → Chrome 네이티브 MathML 렌더링
- HTML 모드는 KaTeX 폰트 로드 실패 → `\sqrt` 폭 계산 오류

### clipPath + MathML √ Bug
```tsx
// ❌ 수식 div에 직접 clipPath → sqrt 내부 잘림
<div style={{ clipPath: `inset(0 ${clipRight} 0 0)` }}
  dangerouslySetInnerHTML={{ __html: katexHtml }} />

// ✅ 외부 wrapper에 clipPath → 정상 렌더
<div style={{ clipPath: `inset(0 ${clipRight} 0 0)` }}>
  <div dangerouslySetInnerHTML={{ __html: katexHtml }} />
</div>
```

### FormulaSteps Alignment
- `flexShrink: 0` + `whiteSpace: "nowrap"` 필수 (minWidth 사용 금지)
- 등호(=) 기준 좌우 분리하여 baseline 정렬

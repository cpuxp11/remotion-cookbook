# VOX Video Skill

주제 하나만 주면 VOX 스타일 인포그래픽 영상을 자동으로 만드는 스킬.

## Trigger Keywords

- "영상 만들어", "vox video", "인포그래픽 영상"
- "/vox-video"

## Prerequisites

- Remotion 프로젝트: `projects/remotion-vox-housing`
- 공유 컴포넌트: `src/shared/components/` (SplitScreen, BeforeAfter, WaffleChart, ChapterCard, MathFormula, FormulaSteps, GraphPlot 등)
- VOX 가이드: `.claude/agents/references/vox-style-infographic-guide.md`

## 사용법

```
/vox-video "서울 vs 도쿄, 직장인 하루"
/vox-video "치킨값 왜 이렇게 올랐나" --format reels
/vox-video "ChatGPT vs Claude" --format reels
```

### 옵션

| 옵션 | 기본값 | 설명 |
|------|--------|------|
| `--format` | `youtube` | `youtube` (1920x1080) 또는 `reels` (1080x1920) |

## 파이프라인 (5단계)

### 1단계: Scaffold (자동)

주제에서 PascalCase 폴더명을 생성하고 보일러플레이트를 만든다.

생성되는 파일:
```
src/{CompositionName}/
  ├── data.ts            ← 빈 템플릿 (리서치 후 채움)
  ├── scenes/            ← 빈 폴더 (씬 코드 생성됨)
  └── index.tsx          ← TransitionSeries 껍데기
```

Root.tsx에 Composition 자동 등록.

### 2단계: Research (에이전트)

`researcher` 에이전트를 호출하여 주제 관련 데이터를 수집한다.
수집된 데이터로 `data.ts`를 채운다.

### 3단계: Scene Design (에이전트)

주제 유형에 따라 씬 구성을 자동 결정:

| 주제 유형 | 판별 키워드 | 씬 조합 |
|-----------|-----------|---------|
| **비교형** | "vs", "비교", "차이" | SplitScreen + 양방향 바차트 + 카드 비교 |
| **추이형** | "추이", "변화", "역사", "왜" | 라인차트(evolvePath) + 파이차트 + Trail 카운터 |
| **랭킹형** | "순위", "TOP", "best" | 바차트 + WaffleChart + fitText |
| **구조형** | "구조", "원가", "구성" | 파이차트 + AnnotationCallout + 브레이크다운 |
| **수학/공식형** | "공식", "formula", "수학", "math", "정리", "theorem", "f(x)" | FormulaReveal(MathFormula) + GraphPlot + MathConcept(FormulaSteps) |

모든 유형 공통:
- 씬1: HookScene (SplitTextReveal + 충격적 숫자)
- 씬2: ChapterCard ("CHAPTER 01: ...")
- 씬N-1: ChapterCard ("CHAPTER 02: ...")
- 씬N: OutroScene (요약 카드 + 출처)

### 4단계: QA (자동)

```bash
# 씬 전환점 5~8장 스틸 캡처
npx remotion still {CompId} /tmp/qa_f0.png --frame=0
npx remotion still {CompId} /tmp/qa_f90.png --frame=90
npx remotion still {CompId} /tmp/qa_f300.png --frame=300
# ... (씬 수에 따라 동적)
```

체크리스트:
- [ ] 텍스트 겹침/잘림 없음
- [ ] 차트 레이블이 화면 안에 있음
- [ ] Trail 래퍼에 width/height 명시됨
- [ ] AnnotationCallout 좌표가 pixel 좌표계임

### 5단계: Render (자동)

```bash
npx remotion render {CompId} out/{filename}.mp4 --codec h264
```

최종 출력: `out/{filename}.mp4`

## 기존 작업물 레퍼런스

| 영상 | 유형 | 포맷 | 핵심 컴포넌트 |
|------|------|------|-------------|
| CoffeePrice | 추이+구조형 | youtube | Trail, 파이차트, evolvePath, WaffleChart |
| SeoulVsTokyo | 비교형 | youtube | SplitScreen, 양방향 바차트, 카드 비교 |
| ChatGPTvsClaude | 비교형 | reels | 양방향 바차트, SplitTextReveal, 카드 비교 |

### 수학/공식형 씬 구성 패턴

수학 주제 감지 시 (theme: dark 자동 적용):
```
씬1: HookScene (SplitTextReveal + 충격적 통계/질문)
씬2: FormulaReveal (MathFormula — 핵심 공식, animation: "fadeIn")
씬3: FormulaSteps (단계별 풀이, staggerFrames: 60~90)
씬4: GraphPlot (함수 시각화 + markers로 특이점)
씬5: OutroScene (결론 공식 + 출처)
```
컴포넌트: `MathFormula`, `FormulaSteps`, `GraphPlot` (모두 `src/shared/components/`)

## 알려진 함정 (필독)

1. **Trail 0-dimension**: `@remotion/motion-blur` Trail은 flex에서 0x0px 렌더됨 → 래퍼에 `width`/`height` 명시 필수
2. **SVG viewBox ≠ pixel**: AnnotationCallout는 pixel 좌표계 사용. viewBox 좌표 그대로 넣으면 화살표 엉뚱한 곳 가리킴
3. **getSafeX()**: 차트 레이블에 반드시 적용 → 오른쪽 잘림 방지
4. **Pretendard 폰트 CDN**: `cdn.jsdelivr.net/npm/pretendard@1.3.9/...` (npm/ 경로만 작동, gh/ 경로 404)
5. **파이 애니메이션**: 세그먼트별 stagger spring 대신 single sweep spring이 매끄러움
6. **BeforeAfter 텍스트 겹침**: 중앙 정렬 텍스트끼리 와이퍼 경계에서 겹침 → 텍스트 비교에는 카드 레이아웃 사용

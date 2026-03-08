# VOX 스타일 인포그래픽 & 모션그래픽 제작 가이드 (에이전트 참조용)

**문서 목적**: VOX 스타일 영상/인포그래픽을 제작하는 에이전트가 이 문서만으로 실행 가능한 수준의 지식 제공
**원본 크기**: ~2,900 토큰 | **문서 타입**: How-to + Concept

---

## 핵심 용어 정리

| 용어 | 정의 | 이 문서에서의 맥락 |
|------|------|-------------------|
| 스터터 효과 (Stutter Effect) | 고fps 타임라인에 저fps 렌더링 결과를 삽입해 끊기는 질감을 만드는 기법 | VOX 영상의 핵심 시각 질감 |
| 시각적 앵커 (Visual Anchor) | 영상 전체에 반복 등장하는 단 하나의 고유 모티프 | VOX 영상의 기억 가능성을 높이는 장치 |
| 로워서드 (Lower Third) | 화면 하단에 등장하는 정보 자막 레이어 | 손으로 쓴 듯한 VOX 특유의 텍스처 자막 |
| 색수차 (Chromatic Aberration) | 렌즈 가장자리에서 RGB 채널이 미세하게 분리되는 광학 효과 | 2D 그래픽에 실사 질감 부여 |
| PAS 구조 | Problem-Agitate-Solution. 문제 제기 → 심화 → 해결책 제시 순서 | VOX 스크립트의 표준 서사 구조 |
| GES | Google Earth Studio. 3D 지구 맵 애니메이션을 브라우저에서 제작하는 무료 도구 | VOX 지도 애니메이션 파이프라인 진입점 |
| 비주얼 퍼스트 | 글보다 이미지 아이디어를 먼저 결정하고 나레이션을 그에 맞추는 작업 순서 | VOX 방법론의 핵심 역순 워크플로우 |

---

## 핵심 메시지 (TL;DR)

1. VOX 스타일의 본질은 **비주얼 퍼스트 + 시각적 앵커 + 12fps 스터터** 세 가지다. 이 셋이 조합되어 다른 채널과 구별되는 질감이 만들어진다.
2. 스크립트는 PAS 구조(문제→심화→해결)를 따르고, 텍스트가 나레이션보다 **0.5~1초 먼저** 등장하도록 타이밍을 설계한다.
3. 도구 스택은 After Effects(핵심) + Google Earth Studio(지도, 무료) + Flourish(데이터) 조합으로 시작하면 되며, Remotion으로 코드 기반 자동화도 가능하다.

---

## 1. 비주얼 설계 원칙

### 1-1. 시각적 앵커 결정 (제작 시작 전 필수)

모든 VOX 영상은 **단 하나**의 고유 반복 모티프를 영상 전체에 유지한다.

실제 사례:
- "미국 vs 세계 교육" → 공예 종이(construction paper) 핸드크래프트 텍스처
- "AI 주제" → 날아다니는 텍스트/단어들을 반복 모티프로 사용
- "역사적 저항 운동" → 시위 포스터 스타일을 애니메이션으로 변환
- "지도 기반 영상" → 카메라가 줌아웃/이동하는 3D 지구 영상

실행 방법:
1. 주제 결정 후 "이 주제를 대표하는 물성/시각 언어는 무엇인가?"를 먼저 질문한다
2. 후보 3개를 도출하고 그 중 가장 독특한 것 1개만 선택한다
3. 선택한 앵커가 영상 오프닝/중반부/엔딩에 모두 등장하도록 스크립트와 동시에 설계한다

### 1-2. 색상 팔레트

**VOX 공식 4색 팔레트**:
```
Yellow (강조):    #FFEB00
Light Gray (배경): #F1F3F2
Dark Gray (텍스트): #4C4E4D
White (여백):     #FFFFFF
```

운용 원칙: 강조색은 Yellow 단색만 사용한다. 추가 색상을 넣으면 VOX 특유의 절제감이 사라진다.

**Kurzgesagt 팔레트** (플랫 애니메이션 스타일):
- 채도 높은 오렌지/노랑/청록 그라데이션 배경
- 캐릭터: 단순 윤곽선 + 밝은 단색 내부
- 배경-오브젝트 색상 대비를 최대화

### 1-3. 타이포그래피

- 산세리프 계열 폰트만 사용
- 텍스트 애니메이션 4가지 필수 속성: `Position`, `Scale`, `Rotation`, `Opacity`
- 키프레임 이징: Easy Ease 적용 (기계적 직선 이동 금지)

---

## 2. 모션그래픽 기법 5가지 (After Effects 기준)

### 기법 1: 12fps 스터터 효과 (VOX 질감의 핵심)

**목적**: 디지털 완벽함에 아날로그 텍스처 추가

구현 단계:
1. 그래픽 서브컴포지션을 **12fps**로 설정하여 렌더링
2. 메인 타임라인은 **24fps** 유지
3. 12fps 서브컴포를 24fps 타임라인에 삽입

Remotion 구현 코드:
```typescript
const StutterEffect = () => {
  const frame = useCurrentFrame();
  const stutterFrame = Math.floor(frame / 2) * 2; // 12fps 효과
  // stutterFrame을 사용하여 애니메이션 계산
};
```

### 기법 2: 트래킹 트랜지션

**목적**: 씬 전환이 유기적으로 연결되는 느낌

구현:
- 3D 카메라가 뒤로 이동하는 트래킹 적용
- 전환 절정 지점에 모션블러 적용

### 기법 3: 단계별 로워서드 (정보 자막)

**목적**: 손으로 쓴 듯한 자막 텍스처

구현:
- 거친 텍스처 마스크를 프레임별로 불규칙하게 전진
- 텍스트 레이어는 마스크보다 살짝 지연 등장

### 기법 4: 모션 텍스처 배경

**목적**: 정적 배경의 단조로움 제거

구현:
- 5~6개 텍스처 레이어를 초당 2~3개씩 순환 배치
- 투명도 15~30% Overlay 레이어로 적용

### 기법 5: 색수차 (렌즈 효과)

**목적**: 2D 이미지에 실사 렌즈 질감 부여

구현:
- 플러그인: Quick Chromatic Aberration (PlugInEverything, 무료)
- 설정: Gaussian Blur 3.5 + 원형 마스크 페더 50px
- 적용 범위: 외곽부 5% 이내로 제한

---

## 3. After Effects 세팅 수치 (복사 가능)

```
메인 컴포지션: 1920x1080, 24fps
그래픽 서브컴포: 12fps (스터터 효과용)
이징 커브: Speed Graph → "빠른 이륙/느린 착지" 커브
텍스처 레이어: 5~6개, 투명도 15~30%, Overlay 블렌드 모드
색수차 범위: 외곽부 5% 페더로 제한
Gaussian Blur: 3.5
원형 마스크 페더: 50px
```

---

## 4. 지도 애니메이션 워크플로우 (Johnny Harris 방식)

**VOX Borders 시리즈 파이프라인**:

```
1단계: Google Earth Studio (브라우저 기반, 무료)
   - 카메라 경로 + 트래킹 포인트 설정
   - JPEG 시퀀스로 내보내기

2단계: After Effects 임포트
   - GES 익스포트 스크립트 실행
   - 자동으로 카메라 + Null 레이어 생성

3단계: 지명/텍스트 레이어 추가
   - 각 Null 레이어에 텍스트 연결
   - 화살표/경로 라인 애니메이션 추가

대안 도구: GEOlayers 3 플러그인 (AE 내에서 직접 맵 디자인)
```

주의사항: 민감한 지역 지도의 경우 정확도 + 문화적 존중을 이중으로 검토한다.

---

## 5. 스토리텔링 구조

### 5-1. PAS 스크립트 구조 (표준)

```
P (Problem)   - 시청자가 이미 느끼는 불편함/궁금증으로 시작
A (Agitate)   - 그 문제가 왜 생각보다 심각한지 심화
S (Solution)  - 데이터/시각화로 명확한 해답 제시
CTA           - 열린 질문 또는 행동 유발
```

### 5-2. 비주얼 퍼스트 작업 순서

```
일반 방식: 글 작성 → 나중에 비주얼 결정
VOX 방식:  비주얼 아이디어 먼저 결정 → 그것을 지지하는 나레이션 작성
```

실행:
1. 주제 선정 후 시각적 앵커 먼저 결정 (섹션 1-1 참조)
2. 앵커를 활용한 장면 목록 스케치
3. 장면 목록에 맞춰 나레이션 스크립트 작성

### 5-3. 크리에이터별 오프닝 전략 비교

| 스타일 | 오프닝 방식 | 적합한 주제 |
|--------|------------|------------|
| VOX 표준 | 강한 질문 + 시각적 앵커 즉시 제시 | 사회/정치/과학 설명 |
| Johnny Harris | 현장 영상 + 감각적 후킹 | 지리/국제 이슈 |
| Kurzgesagt | 우주적/거시적 시각으로 시작 | 과학/철학 |
| CGP Grey | 반직관적 팩트로 시작 | 역사/제도/시스템 |

---

## 6. 편집 리듬 & 페이싱 수치

| 항목 | 수치 | 이유 |
|------|------|------|
| 평균 클립 길이 | 3~5초 | 시각적 단조로움 방지 |
| 텍스트 등장 타이밍 | 나레이션보다 0.5~1초 먼저 | 인지 예비 적재 (시청자가 텍스트를 먼저 읽고 음성을 기다림) |
| 데이터 애니메이션 속도 | 나레이션 속도와 동기화 | 차트가 자라나는 속도 = 내레이션 속도 |
| 음악 전환점 | 비트에 맞춤 | 시청자가 의식하지 못하는 리듬감 형성 |
| 평균 시청 유지율 목표 | 4분 | YouTube 저널리즘 채널 최고 수준 기준 |

---

## 7. 도구 스택 (실행 가능한 선택 기준 포함)

### 모션그래픽

| 도구 | 용도 | 선택 조건 | 링크/접근 |
|------|------|----------|----------|
| Adobe After Effects | 모션그래픽 핵심 | VOX 스타일의 기본 도구 | 구독형 |
| Adobe Illustrator | 벡터 일러스트 제작 | Kurzgesagt 스타일 플랫 애니메이션 | 구독형 |
| Google Earth Studio | 3D 지구 맵 애니메이션 | 지도 기반 영상, 무료 | https://www.google.com/intl/en/earth/studio/ |
| GEOlayers 3 | AE 내 맵 디자인 | GES보다 정교한 지도 커스터마이징 | AE 플러그인 |
| Python Manim | 수학 애니메이션 | 수식/그래프 기반 시각화 | https://github.com/3b1b/manim |
| Remotion (React) | 코드 기반 영상 제작 | 데이터 자동화, 반복 생산 | https://remotion.dev/ |

### 데이터 시각화

| 도구 | 특징 | 선택 조건 |
|------|------|----------|
| Flourish | 노코드, 저널리스트 표준 | 빠른 차트/인터랙티브 맵/레이스 차트 |
| Datawrapper | 뉴스룸 표준 | 빠른 뉴스 차트 |
| D3.js | 완전 커스터마이징 | 복잡한 인터랙티브 시각화, 코딩 가능 시 |

선택 기준: Flourish 먼저 시도 → 커스터마이징이 부족하면 D3.js로 전환

### After Effects 핵심 플러그인

- Quick Chromatic Aberration (PlugInEverything) - 렌즈 효과, 무료
- GEOlayers 3 - 맵 애니메이션
- Motion Bro - 프리셋 관리
- Speed Graph Editor - 이징 커브 편집

---

## 8. Remotion 구현 코드 (복사 가능)

VOX 스타일 핵심 2가지 Remotion 구현:

```typescript
// 1. 텍스트 등장 애니메이션 (VOX 표준)
const TextReveal = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const translateY = interpolate(frame, [0, 20], [20, 0]);

  return (
    <div style={{
      opacity,
      transform: `translateY(${translateY}px)`
    }}>
      핵심 데이터 텍스트
    </div>
  );
};

// 2. 12fps 스터터 효과
const StutterEffect = () => {
  const frame = useCurrentFrame();
  const stutterFrame = Math.floor(frame / 2) * 2; // 2프레임마다 고정 = 12fps
  // stutterFrame 기준으로 애니메이션 값 계산
};
```

Remotion 활용 이점:
- 데이터 시각화 코드 완전 자동화
- git 버전 컨트롤 가능
- API 연동으로 동적 데이터 주입
- VOX 스타일 컴포넌트를 라이브러리로 재사용

---

## 8-1. Remotion 추가 패키지 활용 가이드 (필수 참조)

> **왜 이 패키지들을 쓰는가?**
> 기본 `spring()` + `interpolate()` + div 스타일링만으로도 동작하지만,
> Remotion 공식 패키지를 쓰면 (1) 코드량 감소 (2) 수학 계산 버그 방지 (3) 더 풍부한 표현이 가능하다.
> **상황에 맞춰 필요한 것만 선택적으로 사용한다.** 전부 쓸 필요 없음.

### 설치된 패키지 목록 (remotion-vox-housing)

```
@remotion/transitions   — 씬 전환 (fade, slide, wipe 등)
@remotion/paths         — SVG 경로 애니메이션 (evolvePath)
@remotion/shapes        — 도형 컴포넌트 (Pie, Circle, Star 등)
@remotion/motion-blur   — 모션 블러 / 잔상 효과
@remotion/noise         — 프로시저럴 노이즈 (손그림 떨림)
@remotion/layout-utils  — 텍스트 자동 피팅 (fitText)
```

---

### 패키지 1: `@remotion/transitions` — 씬 전환

**언제 쓰나**: 씬과 씬 사이에 자연스러운 전환이 필요할 때
**왜 쓰나**: 수동으로 각 씬에 fade-in/out 로직을 넣는 건 반복 코드 + 타이밍 실수 유발

```typescript
// ── 기본 패턴 ──────────────────────────────────────────
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";

// 다큐멘터리/인포그래픽 = fade (가장 무난)
// 데이터 공개 순간 = wipe (극적 효과)
// UI 데모 = slide (방향성 있는 전환)

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={180}>
    <HookScene />
  </TransitionSeries.Sequence>

  {/* wipe: 왼쪽에서 닦아내듯 전환 — 챕터 전환에 적합 */}
  <TransitionSeries.Transition
    presentation={wipe({ direction: "from-left" })}
    timing={springTiming({ config: { damping: 200 } })}
    // ↑ damping:200 = 바운스 없는 부드러운 전환 (VOX 톤에 맞음)
  />

  <TransitionSeries.Sequence durationInFrames={180}>
    <ChapterCard />
  </TransitionSeries.Sequence>
</TransitionSeries>
```

**주의**: 전환 구간에서 양쪽 씬이 겹친다. 전환 15프레임이면 총 길이가 15프레임 줄어듦.

**씬 유형별 추천 전환**:

| 전환 전 → 후 | 추천 효과 | 이유 |
|---|---|---|
| Hook → ChapterCard | `fade()` | 감정 전환, 부드럽게 |
| ChapterCard → 데이터씬 | `wipe({ direction: "from-left" })` | 새 정보 공개 느낌 |
| 데이터씬 → 데이터씬 | `slide({ direction: "from-right" })` | 연속된 정보 흐름 |
| 마지막 데이터 → Outro | `fade()` | 마무리 톤 다운 |

---

### 패키지 2: `@remotion/paths` — SVG 경로 애니메이션

**언제 쓰나**: 라인 차트 그리기, 화살표 경로 그리기, AnnotationCallout
**왜 쓰나**: 수동 `strokeDasharray`/`strokeDashoffset` 계산은 꺾인 경로·곡선에서 길이가 틀릴 수 있음. `evolvePath()`는 실제 SVG 패스 길이를 정확하게 계산

```typescript
import { evolvePath, getPointAtLength, getTangentAtLength } from "@remotion/paths";

// ── 1) 선이 그려지는 애니메이션 ──────────────────────────
// 기존: const bentLength = (Math.abs(dx) + Math.abs(dy)) * 1.5; ← 근사값, 곡선이면 틀림
// 개선: evolvePath가 정확한 길이 계산
const pathD = `M ${fromX} ${fromY} L ${midX} ${midY} L ${toX} ${toY}`;
const progress = spring({ frame, fps, config: { damping: 200 } });
const { strokeDasharray, strokeDashoffset } = evolvePath(progress, pathD);
// ↑ 이 두 값을 <path> 에 그대로 넣으면 끝

// ── 2) 선 끝에 따라가는 점 (라인 차트 핵심 패턴) ──────────
// 왜: 선만 그려지면 밋밋함. 점이 따라가면 시선이 유도됨
const totalLength = getLength(pathD);
const point = getPointAtLength(pathD, progress * totalLength);
<circle cx={point.x} cy={point.y} r={6} fill={colors.accent} />

// ── 3) 형태 모핑 (바 → 파이 등) ─────────────────────────
// 왜: 같은 데이터를 다른 시각화로 전환할 때 극적 효과
import { interpolatePath } from "@remotion/paths";
const morphed = interpolatePath(progress, barShapePath, pieShapePath);
<path d={morphed} fill={colors.accent} />
```

---

### 패키지 3: `@remotion/shapes` — 도형 컴포넌트

**언제 쓰나**: 파이 차트, 비율 표시, 아이콘 강조
**왜 쓰나**: div borderRadius로 만드는 원/사각형은 한계가 있음. Pie·Star 같은 복잡 도형은 SVG를 직접 그려야 하는데 이 패키지가 대신 해줌

```typescript
import { Pie, makePie } from "@remotion/shapes";

// ── 파이 차트 (비율 시각화) ──────────────────────────────
// 왜: WaffleChart는 100개 셀 기반이라 큰 비율(70%+)은 파이가 더 직관적
const pieProgress = spring({ frame: frame - delay, fps, config: SPRING.snappy });
<Pie
  radius={120}
  progress={0.32 * pieProgress}  // 32% 를 애니메이션으로 채움
  fill={colors.accent}
  stroke={colors.muted}
  strokeWidth={2}
/>

// ── 다중 세그먼트 파이 (여러 조각) ─────────────────────────
// 각 조각의 시작 각도를 누적 계산 + stagger spring
const segments = [
  { ratio: 0.45, color: "#FF6B35", label: "원재료" },
  { ratio: 0.30, color: "#FFB800", label: "인건비" },
  { ratio: 0.15, color: "#888",    label: "배달비" },
  { ratio: 0.10, color: "#CCC",    label: "기타" },
];
// ↑ 각 segment마다 delay를 5프레임씩 stagger → 순차적으로 채워지는 효과

// ── 강조 아이콘 ─────────────────────────────────────────
import { Star, Triangle } from "@remotion/shapes";
// 왜: 중요 데이터 포인트 옆에 시선을 끄는 장식 아이콘
<Star points={5} innerRadius={15} outerRadius={30} fill="#FFEB00" />
```

---

### 패키지 4: `@remotion/motion-blur` — 모션 블러

**언제 쓰나**: 빠르게 움직이는 요소(카운터 숫자, 슬라이드 진입)에 잔상 효과
**왜 쓰나**: 숫자가 0→32,000으로 빠르게 올라갈 때 잔상이 없으면 뚝뚝 끊겨 보임

```typescript
import { Trail } from "@remotion/motion-blur";

// ⚠️ 핵심 주의사항: useCurrentFrame()을 Trail 바깥에서 부르면 안 됨!
// Trail은 같은 컴포넌트를 여러 번 렌더링해서 잔상을 만드는데,
// 바깥에서 frame을 받으면 모든 복사본이 같은 위치에 렌더링됨 (잔상 안 생김)
// → 반드시 Inner 컴포넌트로 분리해서 안에서 useCurrentFrame() 호출

// ❌ 이렇게 하면 잔상 안 생김
const frame = useCurrentFrame();
<Trail layers={8} lagInFrames={0.3}>
  <div style={{ transform: `translateX(${frame * 5}px)` }} />
</Trail>

// ✅ 이렇게 해야 됨 — Inner 컴포넌트 분리
const CounterInner: React.FC = () => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [0, 60], [0, 32000], { extrapolateRight: "clamp" });
  return <span>{Math.floor(value).toLocaleString()}원</span>;
};

// 사용처
<Trail layers={8} lagInFrames={0.3}>
  {/* layers=8: 잔상 8개 (많을수록 부드럽지만 렌더 느림) */}
  {/* lagInFrames=0.3: 각 잔상 간 0.3프레임 간격 */}
  <CounterInner />
</Trail>
```

**⚠️ 성능 주의**: `layers={8}`이면 해당 요소를 8번 렌더링. **전체 씬에 감싸지 말 것**. 카운터·로켓 등 작은 요소에만 적용.

---

### 패키지 5: `@remotion/noise` — 프로시저럴 노이즈

**언제 쓰나**: 손으로 그린 듯한 미세 떨림, 유기적 움직임
**왜 쓰나**: FilmGrain(SVG feTurbulence)은 배경 전체 텍스처용. noise는 **개별 요소의 위치/크기/각도**를 미세하게 떨 수 있음. VOX 특유의 "완벽하지 않은" 느낌.

```typescript
import { noise2D, noise3D } from "@remotion/noise";

// ── 텍스트 미세 떨림 (hand-drawn 느낌) ──────────────────
// 왜: 완벽하게 고정된 텍스트는 기계적. 1~3px 떨림이 아날로그 질감을 줌
const wobbleX = noise2D("wobble-x", frame * 0.05, 0) * 2;
const wobbleY = noise2D("wobble-y", 0, frame * 0.05) * 2;
// ↑ 시드 문자열이 다르면 독립적 노이즈 = X, Y가 따로 움직임
// ↑ 0.05 = 속도. 작을수록 느리게 흔들림. 0.01~0.1 사이 추천

<div style={{ transform: `translate(${wobbleX}px, ${wobbleY}px)` }}>
  {title}
</div>

// ── 그리드 요소 유기적 배치 ─────────────────────────────
// 왜: WaffleChart 셀들이 완벽한 격자가 아니라 살짝씩 어긋나면 더 자연스러움
{cells.map((cell, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const offsetX = noise3D("cell-x", col / COLS, row / ROWS, frame * 0.01) * 2;
  const offsetY = noise3D("cell-y", col / COLS, row / ROWS, frame * 0.01) * 2;
  // ↑ 3D: col/row로 공간적 연속성 유지, frame으로 시간축 흔들림
  return <div style={{ transform: `translate(${offsetX}px, ${offsetY}px)` }} />;
})}
```

---

### 패키지 6: `@remotion/layout-utils` — 텍스트 자동 피팅

**언제 쓰나**: 데이터 기반 영상에서 텍스트 길이가 매번 다를 때
**왜 쓰나**: "치킨 32,000원"은 짧지만 "2025년 서울시 1인 가구 평균 배달비 지출액"은 길다. 하드코딩 fontSize로는 넘침/공백 생김

```typescript
import { fitText } from "@remotion/layout-utils";

// ⚠️ 폰트가 로드된 후에만 호출 가능 (Sequence premountFor={30}과 같이 사용)
const { fontSize } = fitText({
  text: dynamicTitle,          // 데이터에서 오는 동적 텍스트
  withinWidth: 800,            // 이 너비 안에 맞춰야 함
  fontFamily: "Pretendard",
  fontWeight: "900",
});

<div style={{
  fontSize,                    // 자동 계산된 크기
  fontFamily: "Pretendard",
  fontWeight: 900,
  display: "inline-block",     // ← 필수! block이면 계산 안 맞음
  whiteSpace: "pre",           // ← 필수! 줄바꿈 방지
}}>
  {dynamicTitle}
</div>
```

---

### 씬 유형별 패키지 조합 레시피 (복사해서 쓰기)

| 씬 유형 | 조합 | 이유 |
|---|---|---|
| **라인 차트** | `paths(evolvePath + getPointAtLength)` + `noise(떨림)` + `motion-blur(따라가는 점)` | 선이 그려지며 점이 따라가고, 손그림 떨림으로 VOX 질감 |
| **비율 비교** | `shapes(Pie)` + `transitions(clockWipe)` | 파이가 시계방향으로 열리며 등장 |
| **챕터 전환** | `transitions(fade/wipe)` + `layout-utils(fitText)` | 제목 길이 자동 조절 + 부드러운 전환 |
| **카운터** | `motion-blur(Trail)` + `noise(미세 흔들림)` | 빠른 숫자 + 잔상 + 아날로그 질감 |
| **코스트 브레이크다운** | `shapes(Pie 다중 세그먼트)` + `paths(화살표)` + `noise(셀 떨림)` | 비용 구성 시각화 |
| **타임라인** | `paths(evolvePath)` + `transitions(slide)` | 시간축 선 그리기 + 씬 전환 |

---

## 8-2. 레이아웃 규칙 (필수 준수)

> **왜 이 규칙이 필요한가**: 에이전트가 좌표를 하드코딩하면 텍스트 폭을 예측할 수 없어 겹침/잘림 버그가 발생한다. 아래 규칙을 지키면 90% 이상의 레이아웃 버그를 예방할 수 있다.

### 핵심 원칙: "컨테이너=absolute, 내부=relative(Flexbox)"

```
AbsoluteFill (전체 화면)
  └─ div (padding으로 safe zone 확보)
       └─ Flexbox 레이아웃 (내부 요소는 절대 좌표 금지)
            ├─ 타이틀 영역 (flex-direction: column)
            ├─ 차트 영역 (position: relative → SVG만 absolute)
            └─ 출처/배지 영역
```

### HTML 영역 규칙 (텍스트, 범례, 타이틀)

| 규칙 | 설명 |
|------|------|
| **Flexbox 필수** | 텍스트 요소에 `position: absolute` + 좌표 하드코딩 금지. `display: flex` + `gap` + `margin` 사용 |
| **gap으로 간격 제어** | `marginLeft: 16` 같은 마법 숫자 대신 부모에 `gap: 32` 설정 |
| **Trail 0-dimension 문제** | Trail은 내부 absolute positioning → flex에서 **0×0px** 렌더. 래퍼 div에 `width`/`height` 명시 필수 (예: `width: 760, height: 240`). 단위 텍스트("원")는 Trail 내부 컴포넌트에 포함시킬 것 |
| **범례는 flex-column** | 범례 리스트는 `display: flex, flexDirection: column, gap: 28` 패턴 |

### SVG 영역 규칙 (차트, 파이, 라인)

| 규칙 | 설명 |
|------|------|
| **getSafeX() 필수** | 차트 레이블의 x좌표에 반드시 `getSafeX()` 적용 → 오른쪽/왼쪽 잘림 방지 |
| **CHART_RIGHT 여유분** | `CHART_RIGHT = LAYOUT.width - padX - 100` (레이블 폭 100px 여유) |
| **좌표계 통일** | AnnotationCallout는 **부모 div의 pixel 좌표계** 사용. SVG viewBox 좌표와 혼동 금지 |
| **viewBox→pixel 변환** | `pixelX = viewBoxX - viewBoxOriginX`, `pixelY = viewBoxY - viewBoxOriginY` |
| **getAnnotationCoords()** | 파이/원형 차트 강조 화살표는 `getAnnotationCoords(cx, cy, r, angleDeg)` 사용 |

### layoutHelpers.ts 유틸리티 (import 경로: `../../shared/layoutHelpers`)

```typescript
import { getSafeX, getSafeY, estimateTextWidth, getAnnotationCoords } from "../../shared/layoutHelpers";

// 1. 차트 레이블 잘림 방지
const safeX = getSafeX(dataX, "5,000원", 36, CHART_RIGHT, 20);

// 2. AnnotationCallout 좌표 자동 계산 (파이 차트)
const coords = getAnnotationCoords(cx, cy, radius, midAngleDeg, 0.8, 80);
// → { fromX, fromY, toX, toY } 반환 — 그대로 AnnotationCallout props로 전달
// ⚠️ 반환값이 viewBox 좌표면 pixel로 변환 후 사용!

// 3. 텍스트 폭 추정 (한글/영문 자동 판별)
const width = estimateTextWidth("커피값의 진실", 48); // → ~274px
```

### 자주 발생하는 버그와 해결법

| 버그 | 원인 | 해결 |
|------|------|------|
| 카운터 숫자와 단위("원") 겹침 | Trail ghost 레이어 + 작은 margin | marginLeft 40px 이상 + position: relative |
| AnnotationCallout 화살표가 범례와 겹침 | SVG viewBox 좌표를 pixel 좌표에 그대로 사용 | viewBox→pixel 변환 적용 |
| 라인 차트 마지막 레이블 잘림 | textAnchor="middle"인데 x가 컨테이너 끝에 있음 | getSafeX()로 x좌표 보정 |
| 파이 차트 세그먼트에서 화살표가 엉뚱한 곳 가리킴 | 세그먼트 각도 직접 계산 실수 | getAnnotationCoords()로 자동 계산 |

---

## 9. 제작 워크플로우 전체 타임라인

```
전체 소요: 2~3주 / 영상 1편 기준

1. 컨셉 피칭 (주제 + 각도 결정)
2. 리서치 + 스크립트 작성
   └ 이 단계에서 아트 디렉터가 동시에 비주얼 구상
3. 시각적 앵커 확정 (단 1개 선택)
4. After Effects 프리프로덕션 (레이아웃 스케치)
5. 내레이션 녹음
6. 풀 애니메이션 제작
7. 검수
   └ 지도: 경계선 정확도 확인
   └ 민감 주제: 정확성 + 문화적 존중 이중 검토
8. YouTube 업로드
```

---

## 10. 흔한 실수 & 주의사항

| 실수 | 왜 문제인가 | 이렇게 하세요 |
|------|------------|--------------|
| 시각적 앵커 없이 시작 | 영상이 일반 설명 영상처럼 보임, 기억 가능성 저하 | 제작 전 앵커 1개 확정 후 스크립트 작성 |
| 텍스트 타이밍을 나레이션과 동시에 맞춤 | 시청자가 읽기와 듣기를 동시에 처리해야 해서 인지 부담 증가 | 텍스트를 0.5~1초 먼저 등장시킴 |
| VOX 팔레트에 색상 추가 | 브랜드 정체성 희석 | #FFEB00 + 회색 + 흰색 3색만 사용 |
| 12fps 효과 전체 적용 | 텍스트 자막까지 끊겨 보여 가독성 저하 | 그래픽 서브컴포에만 적용, 텍스트는 24fps 유지 |
| 비주얼보다 스크립트 먼저 완성 | 나레이션에 맞는 비주얼을 찾다가 앵커 개념이 흐려짐 | 비주얼 아이디어 먼저, 나레이션은 그 이후 |
| 지도 경계선 검수 생략 | 민감한 지역 오류로 신뢰도 손상 | 항상 지도 정확도 단독 검수 단계 유지 |

---

## 11. 참고 자료 (에이전트 심화 학습용)

| 유형 | 제목 | URL |
|------|------|-----|
| 코스 | Visual Storytelling (Johnny Harris + Nathaniel Drew) | https://www.brighttrip.com/courses/visual-storytelling |
| 코스 | Motion Graphics with Kurzgesagt (Skillshare 3부작) | https://www.skillshare.com/en/classes/motion-graphics-with-kurzgesagt-part-1/631970755 |
| 코스 | Cinematic Map Animation with GES + AE | https://www.skillshare.com/en/classes/how-to-create-a-cinematic-map-animation-with-google-earth-studio-and-adobe-after-effects/281783239 |
| 기사 | VOX 애니메이션 해부 (Storybench) | https://www.storybench.org/how-vox-uses-animation-to-make-complicated-topics-digestible-for-everyone/ |
| 기사 | VOX Borders 제작 뒷이야기 | https://www.storybench.org/behind-the-scenes-of-the-vox-web-series-borders/ |
| 기사 | VOX 모션그래픽 재현 5가지 기법 | https://www.premiumbeat.com/blog/replicating-vox-motion-graphic/ |
| 기사 | AE에서 VOX 스타일 지도 만들기 | https://nofilmschool.com/how-create-vox-style-map-animations-after-effects |
| GitHub | Manim (3Blue1Brown 수학 애니메이션 엔진) | https://github.com/3b1b/manim |
| 도구 | Remotion (React 기반 영상 제작) | https://remotion.dev/ |

---

**품질 검증**:
- Coverage: 원본 10개 섹션 전체 포함
- MECE: 비주얼 설계 / 기술 구현 / 스토리텔링 / 도구 / 워크플로우 / QA로 중복 없이 분리
- 실행 가능성: 모든 수치 copy-paste 가능, 코드 스니펫 포함, 단계별 순서 명시

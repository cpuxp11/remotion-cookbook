# VOX 인포그래픽 디자인 시스템

## 개요

이 문서는 remotion-vox-housing 프로젝트의 완전한 디자인 시스템입니다. 모든 Remotion 컴포넌트, 토큰, 데이터 구조가 포함되어 있습니다.

**핵심 원칙:**
- `src/shared/tokens.ts` 는 모든 디자인 값의 출처입니다. 직접 import하세요.
- `src/shared/schema.ts` 는 컴포지션 JSON의 "계약서"입니다. 에이전트와 렌더러 모두 이를 기준으로 합니다.
- 모든 공유 컴포넌트는 `src/shared/components/` 에서 import합니다.

---

## 1. 색상 팔레트 (THEME)

### Dark Theme (뉴스/IT/경제)
다크 배경 + 노란 강조. 기술 뉴스, 금융 데이터에 적합.

```typescript
const dark = {
  bg:       '#0D0D0D',      // 배경 (거의 검정)
  bgLight:  '#1A1A1A',      // 밝은 배경 (패널, 섹션 구분)
  surface:  '#242424',      // 표면 (버튼, 카드 배경)
  border:   '#333333',      // 테두리
  text:     '#FFFFFF',      // 주 텍스트
  muted:    '#888888',      // 보조 텍스트 (캡션, 설명)
  sub:      '#B8B8B8',      // 부 텍스트 (서브헤드)
  accent:   '#FFE234',      // 강조색 (황금색)
  danger:   '#FF4B4B',      // 주의/부정 (빨강)
  safe:     '#4AC97E',      // 긍정 (초록)
  blue:     '#4A90D9',      // 보조 강조 (파랑)
};
```

**사용 사례:**
- CoffeePrice: Dark Theme
- ChatGPTvsClaude: Dark Theme
- 경제, 기술 주제 기본값

---

### Cream Theme (역사/저널리즘/인문)
크림 배경 + 녹색 강조. 역사, 인문학, 저널리즘 콘텐츠.

```typescript
const cream = {
  bg:       '#F4F1E1',      // 백그라운드 (크림색)
  bgLight:  '#EAE6D2',      // 밝은 배경
  surface:  '#DDD9C8',      // 표면
  border:   '#C8C4B0',      // 테두리
  text:     '#2C2F29',      // 주 텍스트 (다크 갈색)
  muted:    '#7A7A6A',      // 보조 텍스트
  sub:      '#5A5A4A',      // 부 텍스트
  accent:   '#53A567',      // 강조색 (진초록)
  danger:   '#C0392B',      // 주의 (어두운 빨강)
  safe:     '#27AE60',      // 긍정 (밝은 초록)
  blue:     '#2980B9',      // 보조 강조 (진파랑)
};
```

---

### Standard Theme (VOX 현재 UI)
밝은 회색 배경 + 노란 강조. VOX 공식 브랜드 컬러.

```typescript
const standard = {
  bg:       '#F1F3F2',      // 배경 (밝은 회색)
  bgLight:  '#E5E8E6',      // 밝은 배경
  surface:  '#D8DCD9',      // 표면
  border:   '#C5C9C6',      // 테두리
  text:     '#4C4E4D',      // 주 텍스트 (다크 그레이)
  muted:    '#888888',      // 보조 텍스트
  sub:      '#666866',      // 부 텍스트
  accent:   '#FFEB00',      // 강조색 (VOX 옐로우)
  danger:   '#E74C3C',      // 주의 (주황빨강)
  safe:     '#2ECC71',      // 긍정 (밝은 초록)
  blue:     '#3498DB',      // 보조 강조 (밝은 파랑)
};
```

---

## 2. 타이포그래피 스케일 (TYPE)

### YouTube 16:9 (1920×1080)

```typescript
const youtube = {
  hero:     220,  // 큰 숫자 (카운터, 핵심 수치)
  impact:   88,   // 충격 헤드라인 (H0)
  title:    72,   // 주 제목 (H1)
  subtitle: 48,   // 부제 (H2)
  body:     40,   // 본문 (일반 텍스트, 매끄러움)
  label:    36,   // 데이터 레이블 (그래프 라벨, 주석)
  caption:  28,   // 출처/소문자 텍스트 (절대 최소)
};
```

**특징:**
- `caption` 28px이 절대 최소값 (변경 금지)
- 모든 텍스트는 위 값 중 하나를 사용할 것

---

### Reels 9:16 (1080×1920, 세로 모바일)

```typescript
const reels = {
  hero:     160,  // 모바일에서도 임팩트 있게
  impact:   72,   // YouTube보다 작음 (화면 좁음)
  title:    64,   // H1 (약간 더 작음)
  subtitle: 48,   // H2
  body:     44,   // 본문 (더 크게 — 모바일 시청)
  label:    38,   // 레이블
  caption:  32,   // 출처 (최소 32px)
};
```

**세로 모바일 특징:**
- body가 44px로 더 크다 (가독성)
- caption이 32px (YouTube의 28px보다 큼)
- hero/impact는 작음 (공간 부족)

---

### 폰트 패밀리 (FONT)

```typescript
const FONT = {
  pretendard: "'Apple SD Gothic Neo', 'Pretendard Variable', Pretendard, sans-serif",
  mono:       "'Courier Prime', Courier, monospace",      // cream 테마 연도용
  sans:       "'Helvetica Neue', Arial, sans-serif",      // 백업
};
```

**사용 규칙:**
- 한글/한문: Pretendard (기본값)
- 연도 또는 모노스페이스 필요: FONT.mono
- 영어 헤드라인: Pretendard (최적화됨)

---

## 3. 플랫폼 설정 (PLATFORM)

### YouTube (16:9)

```typescript
youtube: {
  width:  1920,
  height: 1080,
  safeX:  160,   // 좌우 안전 영역 (160px)
  safeY:  80,    // 상하 안전 영역 (80px)
  scale:  1.0,   // UI 스케일
}
```

**안전 영역:**
- YouTube 자막, 컨트롤이 좌우 160px, 상하 80px 침범할 수 있음
- 중요 콘텐츠는 이 영역 내에 배치

---

### Reels (9:16, 세로)

```typescript
reels: {
  width:  1080,
  height: 1920,
  safeX:  80,    // 좌우는 좁게 (80px)
  safeY:  250,   // 상하는 넉넉하게 (플랫폼 UI 여유)
  scale:  0.85,  // 약간 축소 (모바일 화면 맞춤)
}
```

**세로 특징:**
- 상하 safe zone이 크다 (상단 헤더, 하단 반응 버튼)
- scale 0.85로 모바일 화면에 맞춤

---

## 4. 레이아웃 상수 (LAYOUT)

### YouTube

```typescript
youtube: {
  width:           1920,
  height:          1080,
  padX:            160,   // 좌우 패딩
  padY:            80,    // 상하 패딩
  titleTop:        120,   // 화면 상단에서 제목까지 거리
  chartTop:        220,   // 차트 등장 위치
  sourceBottom:    60,    // 하단 출처 여백
  barHeight:       48,    // 막대 그래프 높이
  barGap:          20,    // 막대 사이 간격
  staggerDelay:    6,     // 바/아이템 간 프레임 간격 (순차 애니메이션)
}
```

---

### Reels

```typescript
reels: {
  width:           1080,
  height:          1920,
  padX:            80,    // 좌우 (더 좁음)
  padY:            250,   // 상하 (더 넓음)
  titleTop:        280,   // 더 아래
  chartTop:        480,   // 더 아래
  sourceBottom:    280,   // 더 큼 (반응 버튼 공간)
  barHeight:       60,    // 더 큼 (화면 큼)
  barGap:          24,    // 더 큼
  staggerDelay:    6,     // 동일
}
```

---

## 5. 모션 Spring 프리셋 (SPRING)

모든 애니메이션은 다음 프리셋을 사용합니다. **CSS transition 금지, 반드시 spring() 사용.**

### smooth (200 damping)
바운스 없음. 페이드아웃, 부드러운 슬라이드, 퇴장.

```typescript
smooth: { damping: 200 }
```

**사용:**
- 이미지/요소 fade-out
- 느린 슬라이드
- 장면 전환 배경

---

### snappy (damping: 20, stiffness: 200)
살짝 바운스. UI 요소 등장, 입장, 일반 애니메이션.

```typescript
snappy: { damping: 20, stiffness: 200 }
```

**사용:**
- 텍스트 등장
- 버튼/레이블 팝인
- 제목 슬라이드업
- **기본값 (지정 안 하면 이것)**

---

### bouncy (8 damping)
통통한 바운스. 강조, 첫 등장, 임팩트.

```typescript
bouncy: { damping: 8 }
```

**사용:**
- 숫자 카운터 등장 (Hero)
- 중요 아이콘 강조
- "튀어나오는" 느낌 필요할 때

---

### heavy (damping: 15, stiffness: 80, mass: 2)
무거운 물리. 하강, 삭제, 부정적 전환.

```typescript
heavy: { damping: 15, stiffness: 80, mass: 2 }
```

**사용:**
- 요소 하강/추락
- 실패/삭제 표현
- 느린 등장 (무거운 느낌)

---

### 패턴 예시 (HookScene에서)

```typescript
// 숫자 등장 — 통통하게
const numScale = spring({ frame: frame - 8, fps, config: SPRING.bouncy });

// 서브레이블 퇴장 — 부드럽게
const subAppear = spring({ frame: frame - 60, fps, config: SPRING.smooth });

// 질문 등장 — 약간 바운스
const questionAppear = spring({ frame: frame - 100, fps, config: SPRING.snappy });
```

---

## 6. 씬 타이밍 패턴

### TransitionSeries 구조

씬 간 전환에 `<Sequence>` + `<TransitionSeries>` 조합:

```typescript
<Sequence from={0} durationInFrames={30}>
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={30}>
      <HookScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={linearTiming({ from: 0, durationInFrames: 15 })}
      timing="outgoing"
    >
      <FadeTransition />
    </TransitionSeries.Transition>
  </TransitionSeries>
</Sequence>
```

---

### 타이밍 계산

**각 씬의 구성:**
```
Sequence from={X}
├─ 콘텐츠 durationInFrames={Y}
├─ 페이드 전환: 15f (고정)
└─ 총 길이 = Y + 15
```

**전체 영상 프레임 계산:**
```
총 프레임 = 합계(각 씬의 duration) + 30f (안전 홀드)

예: HookScene(120f) + ChapterScene(150f) + DataVizScene(180f)
   = 120 + 15 + 150 + 15 + 180 + 15 + 30 = 525f
   = 17.5초 (30fps 기준)
```

---

### delay 필드의 의미

모든 `VoxBaseProps` 를 받는 컴포넌트는 `delay` 파라미터로 등장 지연을 제어:

```typescript
<WaffleChart delay={20} />  // 20프레임 뒤 등장

// 내부에서:
const frame = useCurrentFrame();
const progress = spring({ frame: frame - delay, ... });
```

씬 내에서 여러 요소를 순차적으로 등장시킬 때 사용.

---

## 7. 공유 컴포넌트 레퍼런스

### WaffleChart (와플 차트)

**Props:**
```typescript
interface WaffleChartProps extends VoxBaseProps {
  total: number;              // 전체 칸 수 (보통 100)
  highlighted: number;        // 강조할 칸 수
  label?: string;             // 하단 설명 ("/ 100 어디어디")
  gridCols?: number;          // 가로 칸 수 (기본 10)
  cellSize?: number;          // 각 셀 px (기본 auto: 56 youtube, 44 reels)
  icon?: "square" | "circle" | "person"; // 셀 모양
  theme?: Theme;              // 기본 "dark"
  platform?: Platform;        // 기본 "youtube"
  delay?: number;             // 등장 지연 (기본 0)
}
```

**특징:**
- 0→highlighted 까지 60프레임에 걸쳐 칸이 순차 채워짐
- 마지막 채워진 셀은 펄스 효과 (1 + sin * 0.08)
- 레이블은 50프레임 뒤 등장

**사용 예시:**
```tsx
<WaffleChart
  total={100}
  highlighted={35}
  label="% 가구"
  icon="square"
  theme="dark"
  platform="youtube"
  delay={20}
/>
```

---

### AnnotationCallout (화살표 주석)

**Props:**
```typescript
interface AnnotationCalloutProps extends VoxBaseProps {
  fromX: number;              // 화살표 시작점 x
  fromY: number;              // 화살표 시작점 y
  toX: number;                // 화살표 끝점 x
  toY: number;                // 화살표 끝점 y
  label: string;              // 주 레이블
  sublabel?: string;          // 부 레이블 (벤치마크 이름 등)
  style?: "modern" | "rough"; // modern: SVG 대시 애니메이션, rough: 직선
  arrowColor?: string;        // 기본값: theme.accent
  strokeWidth?: number;       // 기본 2.5
  theme?: Theme;
  platform?: Platform;
  delay?: number;
}
```

**특징:**
- 선이 20프레임에 걸쳐 그려짐 (strokeDashoffset)
- 선 길이는 실제 거리 × 1.5 (조기 누출 방지)
- 레이블은 18프레임 뒤 등장
- modern: 꺾인 경로 (수평→수직), rough: 직선

**사용 예시:**
```tsx
<AnnotationCallout
  fromX={400}
  fromY={500}
  toX={600}
  toY={300}
  label="29%p 차이"
  sublabel="SWE-bench"
  style="modern"
  arrowColor={colors.accent}
  theme="dark"
/>
```

---

### ChapterCard (챕터 카드)

**Props:**
```typescript
interface ChapterCardProps extends VoxBaseProps {
  number?: number | string;   // "01", "02" 등
  title: string;              // 챕터 제목
  subtitle?: string;          // 부제 (선택)
  fullscreen?: boolean;       // true: 전체 화면, false: 패널
  theme?: Theme;
  platform?: Platform;
  delay?: number;
}
```

**특징:**
- fullscreen=true: 배경색이 accent로 sweep (왼→오)
- 배경 sweep: smooth (0~fps에서 발생)
- 번호 등장: bouncy (delay-5)
- 제목 등장: snappy (delay-12)
- 부제 등장: smooth (delay-22)
- 하단 accent 바: 너비가 0→120px (snappy, delay-18)

**사용 예시:**
```tsx
<ChapterCard
  number="02"
  title="비용 구조"
  subtitle="5,000원의 비밀"
  fullscreen={true}
  theme="dark"
  platform="youtube"
  delay={30}
/>
```

---

### FilmGrain (필름 그레인)

**Props:**
```typescript
interface FilmGrainProps {
  opacity?: number;           // 기본 0.04 (매우 subtle)
  baseFrequency?: number;     // 기본 0.65 (노이즈 밀도)
  animated?: boolean;         // 기본 true (매 프레임 seed 변경)
  blendMode?: "overlay" | "screen" | "multiply"; // 기본 "overlay"
}
```

**특징:**
- SVG feTurbulence로 생성 (성능 좋음)
- animated=true: seed가 frame % 30으로 변함 (살아있는 노이즈)
- CSS transition 없음, Math.random() 없음 (Remotion 비결정성 방지)

**사용 예시:**
```tsx
<FilmGrain opacity={0.04} blendMode="overlay" animated={true} />
```

---

### SplitScreen (좌우 분할 화면)

**Props:**
```typescript
interface SplitScreenProps extends VoxBaseProps {
  left: React.ReactNode;      // 왼쪽 콘텐츠
  right: React.ReactNode;     // 오른쪽 콘텐츠
  leftLabel?: string;         // 왼쪽 라벨
  rightLabel?: string;        // 오른쪽 라벨
  splitRatio?: number;        // 분할 비율 (0.5=정중앙, 0.4=왼쪽 좁게)
  dividerColor?: string;      // 분할선 색상 (기본 accent)
  showDivider?: boolean;      // 분할선 표시 (기본 true)
  animation?: "reveal" | "simultaneous"; // 기본 "reveal"
  theme?: Theme;
  platform?: Platform;
  delay?: number;
}
```

**특징:**
- reveal: 오른쪽이 왼→오로 wipe (clipPath)
- simultaneous: 왼쪽/오른쪽 동시 fade-in
- 분할선은 reveal 진행에 따라 opacity 증가

**사용 예시:**
```tsx
<SplitScreen
  left={<BeforeImage />}
  right={<AfterImage />}
  leftLabel="2015년"
  rightLabel="2025년"
  splitRatio={0.5}
  animation="reveal"
  theme="dark"
/>
```

---

### SplitTextReveal (단어별 텍스트 등장)

**Props:**
```typescript
interface SplitTextRevealProps extends VoxBaseProps {
  text: string;               // 전체 텍스트 (space로 단어 분리)
  fontSize?: number;          // 기본 type.title
  fontWeight?: number;        // 기본 700
  color?: string;             // 기본 theme.text
  staggerFrames?: number;     // 단어 간 지연 (기본 4프레임)
  align?: "left" | "center" | "right"; // 기본 "left"
  theme?: Theme;
  platform?: Platform;
  delay?: number;
}
```

**특징:**
- 각 단어가 순차적으로 아래에서 위로 등장 (translateY)
- overflow:hidden으로 마스킹 효과
- spring: snappy (약 살짝 바운스)

**사용 예시:**
```tsx
<SplitTextReveal
  text="아메리카노 가격이 5,000원이 된 이유"
  fontSize={72}
  fontWeight={900}
  align="center"
  staggerFrames={5}
  theme="dark"
  delay={40}
/>
```

---

### BeforeAfter (와이퍼 비교)

**Props:**
```typescript
interface BeforeAfterProps extends VoxBaseProps {
  before: React.ReactNode;    // Before 콘텐츠
  after: React.ReactNode;     // After 콘텐츠
  beforeLabel?: string;       // 기본 "BEFORE"
  afterLabel?: string;        // 기본 "AFTER"
  wipeMode?: "auto" | "hold"; // 기본 "auto"
  wipeTarget?: number;        // auto일 때 최종 위치 (기본 0.75)
  showHandle?: boolean;       // 와이퍼 원형 핸들 표시 (기본 true)
  theme?: Theme;
  platform?: Platform;
  delay?: number;
}
```

**특징:**
- wipeMode="auto": 중앙(0.5)에서 시작 → wipeTarget까지 이동 (snappy, 20f 지연)
- wipeMode="hold": 중앙에 고정, 페이드인만 (smooth)
- 와이퍼 선은 4px (accent color)
- 핸들: 48×48px 원형, "◀▶" 아이콘

**사용 예시:**
```tsx
<BeforeAfter
  before={<OldPrice />}
  after={<NewPrice />}
  beforeLabel="2015년"
  afterLabel="2025년"
  wipeMode="auto"
  wipeTarget={0.6}
  theme="dark"
  delay={20}
/>
```

---

## 8. 데이터 구조 패턴

### BenchmarkItem (벤치마크 비교)

```typescript
interface BenchmarkItem {
  key: string;                          // 고유 ID ("coding", "math" 등)
  label: string;                        // 표시 제목 ("코딩 능력")
  sublabel: string;                     // 벤치마크 이름 ("SWE-bench Verified")
  gpt: { value: number; display: string }; // 값과 표시 형식
  claude: { value: number; display: string };
  unit: string;                         // "%", "초" 등
  winner: "gpt" | "claude" | "tie";     // 승자
  note?: string;                        // 부가 설명
}

// 사용 예시 (ChatGPTvsClaude/data.ts)
export const BENCHMARKS: BenchmarkItem[] = [
  {
    key: "coding",
    label: "코딩 능력",
    sublabel: "SWE-bench Verified",
    gpt: { value: 49.0, display: "49.0%" },
    claude: { value: 72.5, display: "72.5%" },
    unit: "%",
    winner: "claude",
    note: "Claude가 23.5%p 앞섬",
  },
  // ...
];
```

---

### PriceData (가격 이력)

```typescript
interface PricePoint {
  year: number;
  price: number;
}

// 사용 예시 (CoffeePrice/data.ts)
export const COFFEE_PRICE_HISTORY = [
  { year: 2015, price: 3500 },
  { year: 2018, price: 4000 },
  { year: 2020, price: 4100 },
  { year: 2022, price: 4500 },
  { year: 2025, price: 5000 },
] as const;
```

---

### CostBreakdown (비용 구조)

```typescript
interface CostItem {
  category: string;    // 항목명 ("임대료", "인건비" 등)
  ratio: number;       // 비율 (0~1)
  color: string;       // 표시 색상 (hex)
}

// 사용 예시
export const COFFEE_COST_BREAKDOWN = [
  { category: "임대료",       ratio: 0.35, color: "#FF6B35" },
  { category: "인건비",       ratio: 0.30, color: "#FFB800" },
  { category: "컵/부자재",   ratio: 0.08, color: "#888888" },
  { category: "원두",         ratio: 0.06, color: "#4ECDC4" },
  { category: "기타(마진 등)", ratio: 0.21, color: "#CCCCCC" },
] as const;
```

---

### VerdictItem (최종 평가)

```typescript
interface VerdictItem {
  situation: string;   // 상황 설명
  winner: "gpt" | "claude"; // 승자
  reason: string;      // 이유
}

// 사용 예시
export const VERDICTS: VerdictItem[] = [
  {
    situation: "복잡한 코딩 / 추론",
    winner: "claude",
    reason: "SWE-bench 압도적 우위",
  },
  // ...
];
```

---

## 9. 씬 제작 템플릿

### HookScene (훅 씬 — 시작)

**목적:** 시청자 주목 끌기, 핵심 수치 공개

**구조:**
```typescript
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 1. 요소별 spring 정의
  const numScale = spring({ frame: frame - 8, fps, config: SPRING.bouncy });
  const subAppear = spring({ frame: frame - 60, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 콘텐츠 배치 */}
      <div style={{ /* ... */ }}>
        {/* 서브 레이블 (muted, caption) */}
        {/* 메인 숫자 (hero, bouncy) */}
        {/* accent 언더라인 */}
        {/* 서브 설명 (body, accent) */}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
```

**패턴:**
- 배경: colors.bg (전체 채우기)
- 메인 숫자: type.hero (220px YouTube)
- Trail() 적용: 잔상 효과 (HookScene 참조)
- noise2D(): 미세 떨림 효과 (원두 원가 텍스트 등)

---

### ChapterScene (챕터 씬)

**목적:** 새 섹션 표시, 주제 전환

**구조:**
```typescript
export const ChapterScene: React.FC = () => {
  return (
    <ChapterCard
      number="02"
      title="제목"
      subtitle="부제"
      fullscreen={true}
      theme="dark"
      platform="youtube"
    />
  );
};
```

**특징:**
- 대부분 ChapterCard 컴포넌트가 처리
- 필요시 추가 요소는 absolute positioning

---

### DataVizScene (데이터 시각화 씬)

**목적:** 차트, 그래프, 비교 표시

**구조:**
```typescript
export const DataVizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens("dark", "youtube");

  // 데이터 로드
  const data = BENCHMARKS; // 또는 COFFEE_PRICE_HISTORY

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 제목 */}
      <div style={{ /* title */ }}>
        {/* 텍스트 또는 SplitTextReveal */}
      </div>

      {/* 차트 영역 */}
      <div style={{ position: "absolute", /* ... */ }}>
        {data.map((item, i) => (
          <WaffleChart
            key={i}
            total={100}
            highlighted={Math.round(item.ratio * 100)}
            delay={20 + i * layout.staggerDelay * 3}
          />
        ))}
      </div>

      {/* 출처 */}
      <div style={{ /* source, caption */ }}>
        {/* SOURCES 매핑 */}
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
```

**패턴:**
- 제목 등장: delay 0
- 차트/요소들: delay + staggerDelay * index
- 출처: delay + 고정값 (마지막에 등장)

---

### OutroScene (엔딩 씬)

**목적:** 결론, CTA, 채널 정보

**구조:**
```typescript
export const OutroScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.accent }}>
      {/* 백그라운드 */}

      {/* 제목 (large, inverted) */}
      {/* 부제 (body) */}
      {/* 채널 로고 또는 소셜 링크 */}
    </AbsoluteFill>
  );
};
```

---

## 10. 컴포지션 스키마 (JSON 데이터 구조)

모든 동적 콘텐츠는 `schema.ts` 의 `CompositionSpec` 을 따릅니다. 에이전트가 JSON으로 생성할 때 이 구조를 준수해야 합니다.

### CompositionSpec (루트)

```typescript
interface CompositionSpec {
  width: number;                          // 필수: 1920 또는 1080
  height: number;                         // 필수: 1080 또는 1920
  fps?: number;                           // 기본 30
  durationInFrames?: number;              // 기본: 애니메이션 종료 + 30f
  theme?: Theme;                          // "dark", "cream", "standard"
  platform?: Platform;                    // "youtube" 또는 "reels"
  backgroundColor: string;                // hex 색상
  backgroundType?: "solid" | "grid" | "dots";
  gridCellSize?: number;                  // grid일 때만 사용
  globalEffects?: GlobalEffects;
  elements: AnyElement[];                 // TextElement | ShapeElement | SvgPathElement
}
```

---

### Element 구조

**모든 Element는 공통 필드:**
```typescript
interface BaseElement {
  id: string;                             // 고유 ID
  style: ElementStyle;                    // 색상, 폰트, 필터 등
  position: PositionSpec;                 // 좌표 시스템
  size: SizeSpec;                         // width/height
  animation: AnimationSpec;               // 애니메이션 타입, 지연, spring
}
```

---

### ElementStyle

```typescript
interface ElementStyle {
  fill: string;                           // 배경/텍스트 색상 (필수)
  strokeColor?: string;                   // strokeWidth > 0이면 필수
  strokeWidth?: number;
  strokeStyle?: "solid" | "dashed" | "dotted";
  fontSize?: number;                      // 28 미만 금지 (tokens.ts TYPE 참조)
  fontWeight?: number | "normal" | "bold";
  fontFamily?: string;
  letterSpacing?: string;                 // em 단위 ("0.02em")
  opacity?: number;                       // 0~1
  blendMode?: "multiply" | "screen" | "overlay" | /* 기타 CSS 값 */;
  filter?: string;                        // CSS filter 문자열
}
```

---

### PositionSpec (좌표계)

```typescript
interface PositionSpec {
  anchor: string | "canvas";              // 기준이 되는 element ID 또는 canvas
  anchorPoint?: { h: AnchorPointH; v: AnchorPointV }; // 앵커 기준점 (기본: center/center)
  offsetX: number;                        // 앵커로부터 x 오프셋
  offsetY: number;                        // 앵커로부터 y 오프셋
  selfAlign?: { h: AnchorPointH; v: AnchorPointV }; // 이 요소 자신의 정렬점
}

// 예시:
// {
//   anchor: "canvas",
//   anchorPoint: { h: "center", v: "center" },  // 캔버스 중앙 기준
//   offsetX: 0,
//   offsetY: 0,
//   selfAlign: { h: "center", v: "center" }     // 이 요소도 중앙 정렬
// }
```

---

### AnimationSpec

```typescript
interface AnimationSpec {
  type: "persistent" | "fadeIn" | "slideUp" | "slideIn" | "popIn" | "drawPath" | "splitReveal" | "counter";
  durationInFrames?: number;              // persistent일 때 생략 가능
  delayInFrames?: number;                 // 기본 0
  direction?: "left" | "right" | "up" | "down"; // splitReveal용
  spring?: { damping?: number; stiffness?: number; mass?: number }; // SPRING 오버라이드
}
```

---

## 11. QA 체크리스트 (v1 검증)

영상 렌더링 후 배포 전 반드시 점검:

### 프레임 검증
- [ ] `remotion still --frame=0` → 첫 프레임 (로고, 배경 OK?)
- [ ] `remotion still --frame=N` (각 씬 전환점 5~8장) 눈으로 비교
  - 씬 1 끝: 페이드 진행도 확인
  - 씬 2 시작: 새 콘텐츠 정렬 확인
- [ ] 최종 프레임: 엔딩 화면 텍스트, 로고 정확성

### 텍스트 동일성
- [ ] 모든 텍스트가 PRD/스크립트와 일치
- [ ] 숫자 포맷: 원화는 toLocaleString("ko-KR"), 백분율은 % 붙음
- [ ] 폰트: Pretendard로 렌더됨 (대체 폰트 아님)
- [ ] 폰트 웨이트: body 이상은 500 weight 이상 (너무 얇지 않음)

### 레이아웃 정렬
- [ ] safe zone 내 배치: YouTube 좌우 160px, 상하 80px
- [ ] 계층 구조: 제목 → 부제 → 본문 순서 명확
- [ ] 세로형(Reels): 텍스트 중앙 정렬, 상하 패딩 250px 충분?

### 그래프/차트
- [ ] WaffleChart: 칸의 크기/간격 균일? (gridCols × gridRows 일치?)
- [ ] 막대 높이: YouTube 48px, Reels 60px?
- [ ] 레이블 배치: 막대 위/옆 정렬 명확?

### SVG 3대 버그 (흔한 문제)
- [ ] **앵커 포인트 누락**: anchorPoint 명시 (기본값 center/center 가정)
  - 오프셋 계산 오류 → 위치 이상 현상
- [ ] **stroke vs fill 혼동**: 테두리 있으면 strokeColor + strokeWidth 모두 필수
  - 없으면 fill만 지정
- [ ] **폰트 크기 < 28px**: 금지 (caption도 YouTube 28px, Reels 32px 최소)
  - 화질 손상, 자막 겹침

### 필름그레인/이펙트
- [ ] FilmGrain opacity 0.04 (subtle, 튀지 않나?)
- [ ] vignette 활성화? (디폴트 true)
- [ ] 밝기/색감: YouTube vs Reels 차이 있나? (scale 0.85 적용?)

### 애니메이션 흐름
- [ ] spring 프리셋 일관성: bouncy/snappy/smooth 혼용 자연스럽나?
- [ ] stagger delay: 요소 간 1~2frame 간격, 너무 빠르진 않나?
- [ ] 총 길이: 예상 fps * duration = 현재 프레임 수와 일치?

### 색상 대비
- [ ] 텍스트 색과 배경: WCAG AA 이상 (명암비 4.5:1)
- [ ] accent 색: 강조는 눈에 띄나? (너무 밝거나 어둡진 않나?)
- [ ] 테마별 색상: dark/cream/standard 섞이지 않았나?

### 멀티 플랫폼
- [ ] YouTube 16:9 버전: 최종 1920×1080, fps 30?
- [ ] Reels 9:16 버전: 최종 1080×1920, fps 30?
  - scale 0.85 적용되었나?
  - 상하 패딩 250px 보인다?

---

## 12. 헬퍼 함수

### getTokens(theme, platform)

```typescript
import { getTokens } from './src/shared/tokens';

const { colors, layout, type, font, spring } = getTokens('dark', 'youtube');
// colors.bg, colors.accent, layout.padX, type.title, SPRING 등 한 번에
```

---

### resolvePosition(spec, anchorRect, selfSize)

```typescript
import { resolvePosition } from './src/shared/schema';

// 정확한 left/top 좌표 계산
const { left, top } = resolvePosition(
  {
    anchor: "title",
    anchorPoint: { h: "center", v: "bottom" },
    offsetX: 0,
    offsetY: 20,
    selfAlign: { h: "center", v: "top" }
  },
  { x: 100, y: 200, w: 400, h: 50 },  // title element의 bounding box
  { w: 300, h: 100 }                   // 이 요소의 크기
);
```

---

### validateCompositionSpec(spec)

```typescript
import { validateCompositionSpec } from './src/shared/schema';

const errors = validateCompositionSpec(myCompositionSpec);
if (errors.length > 0) {
  console.error('Validation failed:', errors);
}
```

---

## 13. 금지 사항

### 절대 하지 말 것

- **CSS transition 사용**: spring()만 사용
- **Math.random()**: Remotion 비결정적 렌더링 → random(seed) 또는 noise2D() 사용
- **28px 미만 폰트**: 화질 손상, 자막 겹침
- **constants.ts 직접 import**: 반드시 tokens.ts 사용
- **props 하드코딩**: VoxBaseProps 상속, theme/platform 파라미터 전달
- **inline style 복잡화**: 150줄 이상 style 객체 → 별도 변수로 분리

---

## 14. 실전 예시

### 완전한 씬 (CoffeePrice HookScene)

```typescript
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Trail } from "@remotion/motion-blur";
import { noise2D } from "@remotion/noise";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { HOOK_PRICE, HOOK_RAW_COST } from "../data";

const CounterInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const countUp = interpolate(frame, [10, 80], [0, HOOK_PRICE], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const formatted = Math.round(countUp).toLocaleString("ko-KR");
  const wonAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });

  return (
    <div style={{ display: "flex", alignItems: "flex-end" }}>
      <span style={{ fontSize: type.hero, fontWeight: 900, color: colors.text, fontFamily: FONT.pretendard }}>
        {formatted}
      </span>
      <span style={{ fontSize: type.impact, fontWeight: 700, color: colors.accent, paddingBottom: 20, marginLeft: 16, opacity: wonAppear }}>
        원
      </span>
    </div>
  );
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const numScale = spring({ frame: frame - 8, fps, config: SPRING.bouncy });
  const subAppear = spring({ frame: frame - 60, fps, config: SPRING.smooth });
  const questionAppear = spring({ frame: frame - 100, fps, config: SPRING.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: Math.max(0, subAppear), fontSize: type.label, color: colors.muted, fontFamily: FONT.pretendard }}>
          2025년 스타벅스 아메리카노
        </div>
        <div style={{ width: 760, height: 240, transform: `scale(${Math.max(0, numScale)})` }}>
          <Trail layers={6} lagInFrames={0.25} trailOpacity={0.4}>
            <CounterInner />
          </Trail>
        </div>
        <div style={{ opacity: Math.max(0, questionAppear), fontSize: type.subtitle, color: colors.sub, fontFamily: FONT.pretendard }}>
          그런데 왜 5,000원일까?
        </div>
      </AbsoluteFill>
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};
```

---

## 부록 A: 색상 팔레트 (Hex 빠른 참조)

### Dark
- bg: #0D0D0D
- accent: #FFE234
- text: #FFFFFF
- muted: #888888

### Cream
- bg: #F4F1E1
- accent: #53A567
- text: #2C2F29
- muted: #7A7A6A

### Standard
- bg: #F1F3F2
- accent: #FFEB00
- text: #4C4E4D
- muted: #888888

---

## 부록 B: 타이포그래피 스케일 (빠른 참조)

| 용도 | YouTube | Reels |
|------|---------|-------|
| Hero (큰 숫자) | 220px | 160px |
| Impact (H0) | 88px | 72px |
| Title (H1) | 72px | 64px |
| Subtitle (H2) | 48px | 48px |
| Body | 40px | 44px |
| Label | 36px | 38px |
| Caption (최소) | 28px | 32px |

---

## 부록 C: Spring 프리셋 (빠른 참조)

| 프리셋 | damping | stiffness | mass | 용도 |
|--------|---------|-----------|------|------|
| smooth | 200 | - | - | 퇴장, 부드러운 이동 |
| snappy | 20 | 200 | - | 기본값, UI 등장 |
| bouncy | 8 | - | - | 강조, 임팩트 |
| heavy | 15 | 80 | 2 | 하강, 무거운 느낌 |

---

**마지막 업데이트:** 2026-02-27
**버전:** 1.0
**관리자:** Sub-Builder (구현 전문가)

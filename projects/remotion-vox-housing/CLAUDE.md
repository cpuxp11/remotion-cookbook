# Remotion VOX Housing — 프로젝트 가이드

## 프로젝트 개요

VOX 스타일 인포그래픽 영상 제작 프로젝트. 한국 사회 주제(주택, 물가, 기술 비교)를 데이터 시각화로 설득력 있게 표현.

**주요 특징**:
- 3가지 테마 + 2가지 플랫폼 지원 (YouTube 16:9, Reels 9:16)
- TransitionSeries로 씬 간 부드러운 연결
- Spring 애니메이션으로 물리적 자연스러움 구현

## 기술 스택

- **Remotion**: 4.0.250 (React 기반 영상 프레임워크)
- **React**: 18.3.1
- **TypeScript**: 5.5.3
- **주요 라이브러리**:
  - `@remotion/transitions`: 씬 전환 효과
  - `@remotion/shapes`, `@remotion/paths`: SVG 도형/경로 그리기
  - `@remotion/noise`: 노이즈/그레인 효과
  - `roughjs`: 손그린 느낌의 스타일

## 디렉토리 구조

```
src/
├── shared/
│   ├── tokens.ts          # 색상, 폰트, 레이아웃 상수 (🔴 절대 constants.ts 직접 참조 금지)
│   └── schema.ts          # 타입 계약서 (width/height/fps 필수)
├── [씬이름]/
│   ├── index.tsx          # TransitionSeries로 여러 씬 조합
│   └── scenes/
│       ├── HookScene.tsx   # 각 씬 컴포넌트
│       ├── Chapter1Scene.tsx
│       └── ...
├── Root.tsx               # 모든 Composition 등록
└── constants.ts           # (레거시) 향후 tokens.ts로 통합 예정
```

**씬 파일 명명**:
- 뉘앙스/감정: `HookScene`, `IntroScene`, `OutroScene`
- 데이터/차트: `ChartScene`, `BreakdownScene`, `ComparisonScene`

## 새 인포그래픽 추가하기

### 1단계: 폴더 생성
```
src/[YourProjectName]/
├── index.tsx              # 기본 틀 (아래 예시)
└── scenes/
    └── [YourScene].tsx
```

### 2단계: index.tsx — TransitionSeries 템플릿
```tsx
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

const SCENE_FRAMES = {
  intro: 150,
  main: 240,
  outro: 120,
};

export const YOUR_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * 15; // 15 = transition frame

export const YourProject: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.intro}>
      <IntroScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={springTiming({ config: { damping: 200 } })}
    />
    <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.main}>
      <MainScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
```

### 3단계: 씬 컴포넌트 작성
```tsx
import { getTokens } from "@/shared/tokens";

export const IntroScene: React.FC = () => {
  const tokens = getTokens("dark", "youtube"); // 테마, 플랫폼 선택
  const { colors, layout, type, spring } = tokens;

  return (
    <div
      style={{
        width: layout.width,
        height: layout.height,
        backgroundColor: colors.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 콘텐츠 */}
    </div>
  );
};
```

### 4단계: Root.tsx에 등록
```tsx
<Composition
  id="YourProject"
  component={YourProject}
  durationInFrames={YOUR_TOTAL_FRAMES}
  fps={30}
  width={1920}
  height={1080}
/>
```

## 디자인 시스템

### 테마 3종

| 테마 | 배경 | 텍스트 | 강조색 | 용도 |
|------|------|--------|--------|------|
| **dark** | #0D0D0D | #FFFFFF | #FFE234 (노랑) | IT/뉴스/경제 |
| **cream** | #F4F1E1 | #2C2F29 | #53A567 (초록) | 역사/인문/저널리즘 |
| **standard** | #F1F3F2 | #4C4E4D | #FFEB00 (밝은 노랑) | 현재 VOX UI |

`getTokens()` 호출로 한번에 꺼내기:
```tsx
const tokens = getTokens("dark", "youtube");
const { colors, layout, type, spring } = tokens;
// colors.bg, colors.accent, colors.text 등 사용
```

### 타이포그래피

**핵심**: 28px 미만 금지. body 이하는 500 weight 이상 필수.

| 레벨 | YouTube | Reels | 용도 |
|------|---------|-------|------|
| hero | 220px | 160px | 큰 숫자 카운터 |
| impact | 88px | 72px | 충격 헤드라인 |
| title | 72px | 64px | H1 제목 |
| subtitle | 48px | 48px | H2 부제 |
| body | 40px | 44px | 본문 (모바일 더 큼) |
| label | 36px | 38px | 데이터 레이블 |
| caption | 28px | 32px | 출처 (최소값) |

### 플랫폼별 Safe Area

| 항목 | YouTube | Reels |
|------|---------|-------|
| 크기 | 1920×1080 | 1080×1920 |
| 좌우 여유(padX) | 160px | 80px |
| 상하 여유(padY) | 80px | 250px |

Reels는 모바일 상단 내비게이션, 하단 댓글로 padY 훨씬 큼.

### Spring 프리셋 (외우기)

```ts
smooth = { damping: 200 }                          // 바운스 없음 (fade, 퇴장)
snappy = { damping: 20,  stiffness: 200 }          // 살짝 바운스 (UI 등장)
bouncy = { damping: 8 }                            // 통통 (강조, 첫 등장)
heavy  = { damping: 15,  stiffness: 80, mass: 2 } // 무거운 (하강, 삭제)
```

**사용 규칙**:
- 등장: bouncy 또는 snappy
- 퇴장 & 씬 전환: smooth
- 강조 강하게: bouncy
- 데이터 공개: snappy

음수값 금지. `damping` > `stiffness`면 바운스 없음.

## 코딩 컨벤션

### 1. `getTokens()` 필수 사용

❌ 나쁜 예:
```tsx
const colors = { bg: '#0D0D0D', text: '#FFFFFF' };
```

✅ 좋은 예:
```tsx
const tokens = getTokens("dark", "youtube");
const { colors, layout, type, spring } = tokens;
```

이유: 테마/플랫폼 변경 시 모든 파일 수정 안 됨.

### 2. CSS Animation 금지

❌ 금지:
```tsx
<div style={{ animation: 'spin 2s infinite' }} />
```

✅ 필수:
```tsx
import { spring, interpolate } from "remotion";

<div
  style={{
    transform: `rotate(${interpolate(frame, 0, durationInFrames, 0, 360)}deg)`,
  }}
/>
```

### 3. 이미지는 `<Img>` 사용

❌ 금지:
```tsx
<img src={imageUrl} />
```

✅ 필수:
```tsx
import { Img } from "remotion";

<Img src={staticFile("./image.png")} width={100} height={100} />
```

### 4. `staticFile()` 절대 경로

```tsx
import { staticFile } from "remotion";

// public/assets/logo.png → staticFile("./assets/logo.png")
<Img src={staticFile("./logo.png")} />
```

### 5. `Sequence` 안에서 frame 다시 0부터 시작

```tsx
<Sequence from={100}>
  <MyScene frame={frame - 100} /> {/* 오프셋 계산 필수 */}
</Sequence>
```

## 렌더링

### 개발 (미리보기)
```bash
npm start
# http://localhost:3000 에서 Remotion Studio 실행
```

### 렌더 명령어

```bash
# 기본 (프로젝트명 = Root.tsx의 id)
npm run build                          # VoxHousing 렌더

# 특정 프로젝트
remotion render [CompositionId] out/[name].mp4

# 고품질 (마스터용)
remotion render CoffeePrice out/coffee.mov \
  --codec=prores --prores-profile=hq --muted
```

### QA: Still 프레임 확인

```bash
# 씬 전환점 5~8장 캡처해서 눈으로 비교
remotion still [CompositionId] out/still-100.png --frame=100
remotion still [CompositionId] out/still-200.png --frame=200
```

자주 놓치는 것:
- 텍스트 동일성 (폰트/크기/색)
- 그리드 센터링 (pill 절반 오프셋)
- 포인터 크기 (28px 이상)
- 글로우 강도 (spread 35/80/130 차이)
- 배경 노이즈 (SVG feTurbulence inline, opacity 0.04)

## 자주 하는 실수

### 1. SVG 3대 버그

**앵커포인트**: anchorPoint 명시 필수 (안 하면 "center/center" 가정)
```tsx
// schema.ts의 resolvePosition() 사용
const pos = resolvePosition(spec.position, anchorRect, selfSize);
```

**색상 모드**: fill/strokeColor 분리 (CSS/SVG 방식)
```tsx
strokeColor?: string;  // strokeWidth > 0 이면 필수
strokeWidth?: number;  // 0 = 없음
```

**anchorPoint 기본값 경고**: 계약서(schema.ts)에서 검증
```tsx
if (!el.position.anchorPoint) {
  errors.push(`[${el.id}] anchorPoint 미지정`);
}
```

### 2. Pretendard CDN 경로 (중요!)

❌ 틀린 경로 (404):
```css
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/...');
```

✅ 올바른 경로:
```css
@import url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2');
```

폰트 선택: `"'Pretendard Variable', Pretendard, sans-serif"`

### 3. TransitionSeries 프레임 계산

전환 오버랩으로 총 길이 감소:
```
TOTAL = 합(씬들) - (씬수 - 1) * 15
```

CoffeePrice 예시:
```
합 = 1260 / 씬 수 = 7 / 전환 = 6 × 15
TOTAL = 1260 - 90 = 1170
```

### 4. Spring에서 음수값 금지

```ts
// ❌ 틀림
spring({ damping: -8 })

// ✅ 올바름
spring({ damping: 8 })
```

### 5. 내비게이션 SafeArea 놓치기

Reels는 padY 250px (YouTube 80px의 3배). 타이틀/버튼 위치 조정 필수.
```tsx
top: layout.titleTop,  // getTokens()에서 플랫폼별 자동 설정
```

## 참고 자료

- `src/shared/tokens.ts`: 모든 디자인 값의 원천
- `src/shared/schema.ts`: 타입 계약서 + 검증 유틸
- `src/CoffeePrice/index.tsx`: TransitionSeries 패턴 예시

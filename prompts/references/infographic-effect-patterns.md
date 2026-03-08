# Remotion Motion Effect Patterns

> 에이전트가 코드 생성 시 반드시 참조해야 하는 모션 패턴 모음
> Source: SearchOn2020 프로젝트에서 검증됨 (2026-02)

---

## 1. CRITICAL: spring() 우선 원칙

**`interpolate()`만으로 애니메이션하지 마라.** 모든 등장/퇴장/스케일 변화에 `spring()` 사용.

```tsx
// BAD — 기계적, 로봇 같은 느낌
const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

// GOOD — 자연스러운 물리 기반 모션
const opacity = spring({ frame, fps, config: { damping: 200 } });
```

### interpolate() 쓸 때 vs spring() 쓸 때

| 상황 | 도구 | 이유 |
|------|------|------|
| 등장/퇴장 | `spring()` | 관성과 감쇠가 자연스러움 |
| 스케일 변화 | `spring()` | 오버슈트가 생동감 부여 |
| 색상 전환 | `interpolate()` | 물리 모션 불필요 |
| 타이프라이터 charCount | `interpolate()` or 직접 산술 | 이산적 값 |
| 연속 스크롤 | `spring()` 시작 가속 + 이후 선형 | 자연스러운 출발 |

---

## 2. Spring 프리셋 (필수 암기)

```tsx
// 부드러운 등장 — 바운스 없음
const smooth = { damping: 200 };

// UI 요소 — 살짝 바운스
const snappy = { damping: 20, stiffness: 200 };

// 강조/임팩트 — 통통 튀는 느낌
const bouncy = { damping: 8 };

// 무거운 동작 — 느린 감속
const heavy = { damping: 15, stiffness: 80, mass: 2 };
```

---

## 3. 비대칭 모션 (핵심 원칙)

**들어올 때와 나갈 때 다른 spring을 쓴다.** 같은 이징 = 로봇, 다른 이징 = 자연.

```tsx
// 줌인: bouncy (오버슈트 → 임팩트)
const zoomIn = spring({ frame: zoomLocalFrame, fps, config: { damping: 8 } });

// 줌아웃: smooth (깔끔하게 복귀)
const zoomOut = spring({ frame: zoomOutFrame, fps, config: { damping: 200 } });
```

### 적용 사례

| 동작 | 등장 config | 퇴장 config |
|------|-----------|-----------|
| 타일 줌 | `damping: 8` (bouncy) | `damping: 200` (smooth) |
| 바 차트 | `damping: 20, stiffness: 200` | `damping: 200` |
| 텍스트 팝 | `damping: 8` | fade out via `interpolate` |
| 카드 슬라이드 | `damping: 15, mass: 1.5` | `damping: 200` |

---

## 4. Spring 기반 호흡 효과 (Breathing)

`Math.sin()` 대신 교대 spring 사이클을 사용하면 비대칭적이고 유기적인 호흡이 됨.

```tsx
const BREATHE_CYCLE = 45; // 1.5s at 30fps
const cycleIndex = Math.floor(localFrame / BREATHE_CYCLE);
const cycleFrame = localFrame % BREATHE_CYCLE;

const breatheSpring = spring({
  frame: cycleFrame,
  fps,
  config: { damping: 12, stiffness: 100 },
});

// 짝수 사이클: 확대, 홀수 사이클: 축소
const scale = cycleIndex % 2 === 0
  ? 1.0 + 0.04 * breatheSpring
  : 1.0 + 0.04 * (1 - breatheSpring);
```

**왜 Math.sin()보다 좋은가?**
- `Math.sin()` = 완벽한 대칭 → 기계적
- Spring 교대 = 비대칭 settle time → 살아있는 느낌

---

## 5. 패닝 ease-in 패턴

연속 스크롤에서 시작 순간만 spring으로 가속하고, 이후 선형으로 전환.

```tsx
const panLocalFrame = Math.max(0, frame - panStartFrame);
const SETTLE_FRAMES = 40;

const panVelocity = spring({
  frame: panLocalFrame,
  fps,
  config: { damping: 200 },
});

let offset: number;
if (panLocalFrame <= SETTLE_FRAMES) {
  // 가속 구간: spring이 0→1로 속도 올림
  offset = panVelocity * panLocalFrame * speed;
} else {
  // 순항 구간: 일정 속도
  const rampDist = 0.75 * SETTLE_FRAMES * speed;
  offset = rampDist + (panLocalFrame - SETTLE_FRAMES) * speed;
}
```

---

## 6. 스태거 패턴

여러 요소가 순차적으로 등장할 때 `delay` 파라미터 사용.

```tsx
const items = data.map((item, i) => {
  const enter = spring({
    frame,
    fps,
    delay: i * 6, // 6프레임 간격 = 0.2초
    config: { damping: 20, stiffness: 200 },
  });
  return <div style={{ opacity: enter, transform: `translateY(${(1 - enter) * 30}px)` }} />;
});
```

---

## 7. Sequence premountFor 필수

모든 씬을 `<Sequence premountFor={30}>`으로 감싸라. Spring 워밍업과 폰트 로드 시간 확보.

```tsx
<Sequence from={0} durationInFrames={TOTAL_FRAMES} premountFor={30}>
  <CornerBrackets />
</Sequence>
<Sequence from={30} durationInFrames={TOTAL_FRAMES - 30} premountFor={30}>
  <TileGrid />
</Sequence>
```

---

## 8. 영상 재현 파이프라인

참고 영상(GIF/MP4)에서 Remotion 코드를 생성하는 워크플로우:

```
1. ffmpeg -i input.gif -vf "fps=2,scale=960:-1" frames/frame_%03d.jpg
2. Vision 에이전트로 프레임 분석 (병렬)
3. 블루프린트 Markdown 생성 (씬별 타임스탬프, 컬러, 타이포, 애니메이션)
4. Design Tokens JS 객체 포함
5. Remotion 컴포넌트 코드 생성
6. tsc --noEmit → render
```

---

## 9. Vox 스타일 스크린 레코딩 3-레이어 기법

> Source: YouTube Shorts @VhJXec44qUk (2026-02)
> "Vox screen recordings never look sterile. Here's how."

스크린 캡처 영상의 차갑고 무균실 같은(sterile) 느낌을 제거해 다큐멘터리 현장감을 부여하는 3가지 레이어.

### Layer 1: Scan Lines (스캔 라인)

CRT 모니터 특유의 수평선 패턴 텍스처. 아날로그 감성 부여.

```tsx
// Remotion에서 SVG feTurbulence + 수평선 패턴으로 구현
const ScanLines: React.FC<{ opacity?: number }> = ({ opacity = 0.15 }) => (
  <AbsoluteFill style={{ mixBlendMode: 'overlay', opacity, pointerEvents: 'none' }}>
    <svg width="100%" height="100%">
      <defs>
        <pattern id="scanlines" x="0" y="0" width="100%" height="4" patternUnits="userSpaceOnUse">
          <rect width="100%" height="2" fill="black" opacity="0.5" />
          <rect y="2" width="100%" height="2" fill="transparent" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#scanlines)" />
    </svg>
  </AbsoluteFill>
);
// blend mode: 'overlay' 또는 'color-dodge', opacity: 0.1~0.25 권장
```

### Layer 2: Chromatic Aberration (색수차)

RGB 채널이 약간 어긋난 것처럼 보이는 카메라 렌즈 효과. 스크린 레코딩에서 평소보다 약간 강하게 써도 OK.

```tsx
// CSS filter + SVG feColorMatrix 방식
const ChromaticAberration: React.FC<{ intensity?: number }> = ({ intensity = 3 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    {/* Red channel 왼쪽으로 */}
    <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: 0.5, transform: `translateX(-${intensity}px)` }}>
      <div style={{ width: '100%', height: '100%', backgroundColor: 'red', opacity: 0.05 }} />
    </AbsoluteFill>
    {/* Blue channel 오른쪽으로 */}
    <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: 0.5, transform: `translateX(${intensity}px)` }}>
      <div style={{ width: '100%', height: '100%', backgroundColor: 'blue', opacity: 0.05 }} />
    </AbsoluteFill>
  </AbsoluteFill>
);
// intensity: 일반 영상 1~2px, 스크린 레코딩 2~5px까지 허용
```

### Layer 3: Vignetting (비네팅)

화면 가장자리를 부드럽게 어둡게 처리 → 시청자 시선을 중앙으로 유도. 항상 "subtle(미묘하게)"이 핵심.

```tsx
const Vignette: React.FC<{ intensity?: number }> = ({ intensity = 0.6 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <div style={{
      width: '100%',
      height: '100%',
      background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${intensity}) 100%)`,
    }} />
  </AbsoluteFill>
);
// intensity: 0.4~0.7 권장. 과하면 부자연스러움
```

### 통합 사용 패턴

```tsx
// 스크린 레코딩 씬에 3레이어 모두 적용
const ScreenRecordingScene: React.FC = () => (
  <AbsoluteFill>
    {/* 실제 콘텐츠 */}
    <VideoContent />

    {/* 3레이어 순서: 스캔라인 → 색수차 → 비네팅 */}
    <ScanLines opacity={0.15} />
    <ChromaticAberration intensity={3} />
    <Vignette intensity={0.5} />
  </AbsoluteFill>
);
```

### 왜 이 기법이 효과적인가

| 레이어 | 역할 | 심리적 효과 |
|--------|------|------------|
| Scan Lines | 아날로그 CRT 질감 | 기계적→인간적 |
| Chromatic Aberration | 카메라 렌즈 느낌 | 현장 촬영 감각 |
| Vignetting | 가장자리 어둡게 | 다큐멘터리 몰입감 |

> "It's not just design polish. It's how they make the viewer feel like they're part of the journalism and part of the story." — Vox

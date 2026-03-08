# Remotion Rules — 통합 참조서 v2

> 4개 참조서를 통합. 코드 패턴 + 디자인 판단 + 타이포/UX + 프로 모션 디렉션.
> 에이전트는 이 파일 하나만 읽으면 됨.
>
> 원본 백업: `references/_backup/`

---

## 1. Critical Rules (필수 금지/허용)

```
✅ useCurrentFrame() 로만 애니메이션
✅ <Img> from remotion (절대 <img> / Next.js <Image> / CSS background-image 금지)
✅ staticFile() for public/ assets
✅ random(seed) — Math.random() 금지 (비결정적)
✅ <Sequence premountFor={1 * fps}> 항상 premount
✅ type 대신 interface (defaultProps 타입 안전성)
❌ CSS transition-* / animate-* 클래스 금지
❌ Tailwind transition-* / animate-* 금지
❌ Three.js useFrame() 금지 → useCurrentFrame() 사용
```

---

## 2. 코어 API 패턴

### Composition 등록 (Root.tsx)
```tsx
import { Composition } from 'remotion';
export const RemotionRoot = () => (
  <Composition id="MyComp" component={MyComp}
    durationInFrames={300} fps={30} width={1920} height={1080}
    defaultProps={{ title: 'Hello' } satisfies MyCompProps} />
);
```

### 애니메이션 기본
```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();

// 선형 보간
const opacity = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });

// 물리 기반 (등장/퇴장/스케일은 반드시 이것)
const scale = spring({ frame, fps, config: { damping: 200 } });
```

### Sequencing
```tsx
<Sequence from={30} durationInFrames={120} premountFor={30}>
  <MyScene />
</Sequence>

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={60}><SceneA /></TransitionSeries.Sequence>
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
  <TransitionSeries.Sequence durationInFrames={60}><SceneB /></TransitionSeries.Sequence>
</TransitionSeries>
```

Available transitions: `fade`, `slide`, `wipe`, `flip`, `clockWipe`
Slide direction: `"from-left"`, `"from-right"`, `"from-top"`, `"from-bottom"`

**지속시간 계산**: Transition은 전체 시간을 단축시킴
```
총 시간 = scene1 + scene2 + scene3 - transition1 - transition2
```

### Series (순차 재생)
```tsx
import { Series } from 'remotion';
<Series>
  <Series.Sequence durationInFrames={60}><Intro /></Series.Sequence>
  <Series.Sequence durationInFrames={90}><Main /></Series.Sequence>
  <Series.Sequence durationInFrames={30}><Outro /></Series.Sequence>
</Series>
```

### TOTAL_FRAMES 계산
```ts
export const TOTAL_FRAMES =
  scenes.reduce((sum, s) => sum + s.frames, 0)
  - (scenes.length - 1) * transitionFrames;
```

### delayRender (비동기 데이터 로드)
```tsx
const [handle] = useState(() => delayRender('Loading'));
useEffect(() => {
  fetch(staticFile('data.json'))
    .then(r => r.json())
    .then(d => { setData(d); continueRender(handle); })
    .catch(() => continueRender(handle)); // 에러에도 반드시 호출!
}, [handle]);
```

---

## 3. Spring + 비대칭 모션

### Spring 프리셋
```tsx
const smooth = { damping: 200 };                        // 바운스 없음
const snappy = { damping: 20, stiffness: 200 };         // 살짝 바운스
const bouncy = { damping: 8 };                           // 통통
const heavy  = { damping: 15, stiffness: 80, mass: 2 }; // 무거운
```

### 비대칭 모션 (핵심)

등장과 퇴장은 반드시 다르게:

| 동작 | 등장 | 퇴장 |
|------|------|------|
| 타일 줌 | damping:8 | damping:200 |
| 바 차트 | damping:20, stiffness:200 | damping:200 |
| 텍스트 팝 | damping:8 | fade via interpolate |
| 카드 슬라이드 | damping:15, mass:1.5 | damping:200 |

**원칙**: 들어올 때 탄력(bouncy), 나갈 때 부드럽게(smooth). 역재생 금지.

### 퇴장은 등장보다 빠르게
```
등장: 45f (느리게, 관객 시선 끌기)
퇴장: 15f (빠르게, 다음 요소에 자리 양보)
```

---

## 4. 프로 모션 디렉션 (NEW)

> 아마추어와 프로의 차이를 만드는 5가지 원칙.

### 4.1 Anticipation (예비동작)

본 동작 전에 살짝 반대 방향으로 움찔하는 패턴. 현실 세계의 관성을 모방.

```tsx
// ❌ 아마추어: 바로 등장
const y = (1 - spring({ frame, fps })) * 60;

// ✅ 프로: 예비동작 후 등장
const WINDUP = 5; // 5프레임 예비동작
const anticipation = frame < WINDUP
  ? interpolate(frame, [0, WINDUP], [0, -12], { extrapolateRight: 'clamp' })
  : 0;
const mainSpring = spring({
  frame: Math.max(0, frame - WINDUP),
  fps,
  config: { damping: 12, stiffness: 170, mass: 0.9 },
});
const y = (1 - mainSpring) * 60 + anticipation;
```

**적용 대상**: 임팩트 텍스트, 카드 등장, 버튼 팝
**비적용**: 배경, 보조 텍스트 (미세 요소엔 과함)

### 4.2 Follow-through (여운 / 2차 동작)

메인 요소가 멈춘 후, 서브 요소가 살짝 더 가는 패턴.

```tsx
// 메인 타이틀: 0f에 시작
const titleSpring = spring({ frame, fps, config: bouncy });

// 서브 텍스트: 메인보다 8f 늦게, 더 부드럽게
const subSpring = spring({
  frame: Math.max(0, frame - 8),
  fps,
  config: { damping: 15, stiffness: 120 }, // 메인보다 느리게 안착
});

// 장식 요소: 서브보다 12f 더 늦게, 가장 느리게
const decoSpring = spring({
  frame: Math.max(0, frame - 20),
  fps,
  config: { damping: 20, stiffness: 80 }, // 가장 느린 안착
});
```

**원칙**: 중요한 요소일수록 먼저 멈추고, 보조 요소가 뒤따라감.

### 4.3 Intentional Overshoot (의도적 오버슈팅)

spring이 1을 넘어가는 것을 디자인으로 활용. 버그가 아니라 효과.

```tsx
// scale에서 의도적 오버슈팅 (살짝 커졌다 안착)
const raw = spring({ frame, fps, config: { damping: 10, stiffness: 150 } });
// raw가 1.08까지 갔다가 1.0으로 안착 → 탄력감

// ⚠️ 단, opacity/scaleX(형광펜) 등에는 반드시 clamp
const opacity = Math.min(1, spring({ frame, fps, config: bouncy }));
```

**오버슈팅 허용/금지 기준**:
| 속성 | 오버슈팅 | 이유 |
|------|---------|------|
| `scale` (전체 스케일) | ✅ 허용 | 탄력 있는 등장감 |
| `translateX/Y` | ✅ 허용 | 바운스 효과 |
| `rotation` | ✅ 허용 | 흔들림 느낌 |
| `opacity` | ❌ 금지 (clamp) | 1 초과 무효 |
| `scaleX` (형광펜 등) | ❌ 금지 (clamp) | 텍스트 밖으로 나감 |
| `width/height` (px) | ❌ 금지 (clamp) | 레이아웃 깨짐 |

### 4.4 Timing Hierarchy (모션 위계)

관객의 눈이 어디를 먼저 봐야 하는지 설계:

```tsx
// ❌ 아마추어: 모든 게 동시
title: delay=0, subtitle: delay=0, badge: delay=0

// ✅ 프로: 시선 유도 순서
title:    delay=0    // 1순위: 먼저 눈이 감
subtitle: delay=12   // 2순위: 제목 읽고 나서
badge:    delay=28   // 3순위: 마지막으로 부가 정보
```

**Stagger 기본값**: 6~10f 간격 (요소 간)
**VOX 타임라인 예시**:
| 요소 | delay | duration |
|------|-------|----------|
| 배경/구조 | 0f | 30f |
| 앵커 노드 | 15f | — |
| 연도 텍스트 | 20f | 20f |
| 타이틀 텍스트 | 25f | 30f |
| 장식 요소 | 35f | 35f |
| 화살표 | 45f | 40f |
| 이미지 | 55f | 35f |

### 4.5 Hold Time (숨 쉬는 시간)

등장 후 읽을 시간 확보. 애니메이션 도중엔 읽기 불가.

```
[0----animate in----][====HOLD (2~4초, 60~120f)====][--exit--]
                      ↑ 읽기는 여기서만 가능
```

**규칙**:
- Hold 최소: 60f (2초)
- 텍스트 양이 많으면: 90~120f (3~4초)
- Hold 중 움직임: **절대 금지** (텍스트 읽는 동안 흔들리면 읽기 불가)
- 다음 애니메이션은 Hold 끝나고 시작

**홀드 중 "죽은 화면" 방지 — Breathing Animation:**
```tsx
// 1~2% 스케일 펄스 (의식 하한선 이하). 읽기 방해 안 됨.
const CYCLE = 90; // 3초
const cycleFrame = localFrame % CYCLE;
const breathe = spring({ frame: cycleFrame, fps, config: { damping: 12, stiffness: 100 } });
const scale = cycleFrame < CYCLE / 2
  ? 1 + 0.015 * breathe
  : 1 + 0.015 * (1 - breathe);
```

### 4.6 Timing vs Spacing (진단의 핵심)

모션이 "이상하다"고 느낄 때 진단 순서:

- **Timing**: 총 프레임 수 (duration). "너무 빠르다/느리다" = timing 문제.
- **Spacing**: 프레임 사이 이동 거리 분포. "뭔가 부자연스럽다" = spacing 문제.

같은 30f 애니메이션도 spacing에 따라 완전히 다른 느낌:
```
even spacing    = ···· ···· ···· ····  → 로봇 (linear)
ease-out        = ···· ··  ·  ·  ·     → 자연스러운 도착 (spring)
ease-in         = ·  ·  ·· ···· ····   → 가속 출발
```

spring의 `damping/stiffness` 조합이 spacing을 결정.

### 4.7 Size→Speed Compensation (크기별 속도 보정)

요소 크기에 따라 animation duration을 조절해야 같은 "느낌의 속도"가 됨.

**공식**: `duration = base_frames × √(element_size / 100)`

```tsx
// 100px 기준 9f일 때:
const BASE = 9;
const compensated = Math.round(BASE * Math.sqrt(elementSize / 100));
```

| 요소 크기 | 프레임 | 시간 |
|----------|--------|------|
| 100px | 9f | 300ms |
| 200px | 13f | 430ms |
| 300px | 16f | 530ms |
| 500px | 20f | 667ms |
| 풀스크린 패널 | 24~28f | 800~933ms |

**추가 보정**:
- 어두운/무거운 요소: -2~3f (이미 무거워 보임)
- 밝은/투명한 요소: +2~3f (질량감 보충 필요)
- 위→아래 등장 (중력 순응): -10% duration
- 아래→위 등장 (중력 거스름): +10% duration

### 4.8 Animation Hierarchy (위계)

**주니어 최대 실수: 모든 요소가 같은 강도로 움직임.**

각 요소에 중요도 Tier를 부여:

```tsx
// Tier 1 (주인공): 풀 spring + 오버슈팅
const hero = spring({ frame, fps, config: { damping: 8 } }); // 15~25% overshoot

// Tier 2 (보조): 같은 타입, 오버슈팅 절반
const support = spring({ frame, fps, config: { damping: 14 } }); // 5~10% overshoot

// Tier 3 (배경/라벨): opacity만
const bg = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
```

**퇴장 규칙**: 등장 duration의 **60~70%**, 바운스 없음 (smooth).
```tsx
const exitDuration = Math.round(entryDuration * 0.65);
```

### 4.9 Mood→Motion Mapping

콘텐츠 분위기에 따라 모션 파라미터 결정:

```tsx
const MOOD_PRESETS = {
  playful:      { durationMult: 0.7, damping: 8,   overshoot: 0.20, direction: 'from-bottom' },
  professional: { durationMult: 1.0, damping: 20,  overshoot: 0.05, direction: 'from-right' },
  gentle:       { durationMult: 1.3, damping: 200, overshoot: 0,    direction: 'fade' },
  heavy:        { durationMult: 1.2, damping: 15,  overshoot: 0,    direction: 'from-top' },
  urgent:       { durationMult: 0.6, damping: 30,  overshoot: 0,    direction: 'direct' },
  premium:      { durationMult: 1.5, damping: 200, overshoot: 0,    direction: 'fade' },
} as const;
```

분위기와 모션이 모순되면 안 됨:
- ❌ 장례식 내용 + bouncy spring
- ❌ 긴급 경고 + 느린 fade

### 4.10 Anticipation Gap (숨 쉬기)

§4.1의 counter-movement와 다름. 여기서는 **순수 정지** — 주요 모션 직전 멈춤.

```tsx
// 히어로 등장 전 5f 정지
const ANTICIPATION_GAP = 5;
const entry = spring({
  frame: Math.max(0, frame - ANTICIPATION_GAP),
  fps,
  config: { damping: 12, stiffness: 200 },
});
```

| 상황 | 갭 프레임 | 적용 |
|------|----------|------|
| 소요소 등장 | 2~4f | 선택 |
| 히어로 등장 | 4~8f | **필수** |
| 클라이맥스 리빌 | 8~12f | **필수** |
| 보조 stagger | 0f | 적용 안 함 |
| 퇴장 | 0f | 적용 안 함 |

### 4.11 전문 용어 사전

모션 리뷰 시 사용하는 용어:

| 용어 | 의미 | 코드 대응 |
|------|------|----------|
| **Snappy** | 짧고 날카롭고 정확. 칭찬 | damping:20, stiffness:200 |
| **Floaty** | 느리고 방향 없음. 비판 | ease 대칭 과도 → 비대칭 수정 |
| **Mushy** | 키프레임 근처에서 뭉개짐 | spacing 촘촘 → 극단값 넓히기 |
| **Swimmy** | 미세한 의도 없는 흔들림 | auto-bezier/noise 표현 확인 |
| **Settle** | 오버슈팅 후 안착 미세진동 | damping이 결정. 낮으면 길게 셋틀 |
| **Cushion** | 도착 시 감속 (자연스러운 멈춤) | ease-out 곡선 |
| **Whip** | 급가속→급감속, 채찍 동작 | 짧은 duration + 극단 stiffness |
| **Pop/Snap** | 즉각적 가속→즉각적 감속 | 2~4f 내 full transition |
| **Drag** | 극도로 무거운 ease-in 도착 | mass:3+, damping:200 |

### 4.12 Motion Review 5단계 체크리스트

진단 순서 — 상위 레벨 먼저 해결해야 하위 수정 의미 있음:

```
Level 1: Timing    — 각 씬 duration이 콘텐츠 밀도에 맞는가?
Level 2: Staging   — 매 순간 어디를 봐야 하는지 명확한가?
Level 3: Spacing   — 이징 곡선이 의도적이고 비대칭인가?
Level 4: Polish    — 오버슈팅/셋틀/세컨더리/팔로스루 있는가?
Level 5: Sync      — 사운드와 비주얼이 맞는가? (적용 시)
```

---

## 5. 타이포그래피 + UX

### 5.1 최소 폰트 크기

**28px 미만 절대 금지.** 1080px 캔버스 → 모바일 390px = 36% 스케일.

| Canvas px | Mobile px | 판정 |
|-----------|-----------|------|
| 16px | ~6px | 안 보임 |
| 28px | ~10px | 절대 최소 |
| 36px | ~13px | body OK |
| 48px | ~17px | label OK |
| 72px | ~26px | headline |
| 96px | ~35px | impact |

### 5.2 TYPE Scale

```ts
export const TYPE = {
  hero:     { size: 220, lineHeight: 1.0,  letterSpacing: '-0.02em' },
  impact:   { size: 88,  lineHeight: 1.15, letterSpacing: '-0.02em' },
  title:    { size: 72,  lineHeight: 1.2,  letterSpacing: '-0.01em' },
  subtitle: { size: 48,  lineHeight: 1.3,  letterSpacing: '0em' },
  body:     { size: 40,  lineHeight: 1.4,  letterSpacing: '0.01em' },
  label:    { size: 36,  lineHeight: 1.3,  letterSpacing: '0.02em' },
  caption:  { size: 28,  lineHeight: 1.3,  letterSpacing: '0.02em' },
} as const;
```

레벨 간 비율: 1.2~1.5x (Material Design 3 기반)

### 5.3 텍스트 임팩트

메인 텍스트는 화면을 지배해야 함:
```
임팩트 타이틀: 화면 가로의 60~80%
서브 타이틀: 40~60%
1920px 기준 → 메인 텍스트 폭 1150~1540px
```

폰트 크기 = 감정:
```
이름/브랜드명: 화면 높이의 8~12% (150~230px)
타이틀: 5~8% (96~150px)
서브: 2.5~4% (48~76px)
```

글자 간격:
```
대형 텍스트 (100px+): -0.03em ~ -0.05em (좁게)
중형 텍스트 (48~96px): -0.01em ~ -0.02em
소형 텍스트 (36~48px): 0em ~ 0.02em (넓게)
```

### 5.4 Safe Zone (1080x1920 세로 영상)

```
┌──────────────────────────────┐
│     TOP UNSAFE: 250px        │  ← 플랫폼 UI
│  ┌────────────────────────┐  │
│  │    SAFE ZONE           │  │
│  │    1080 × 1420         │  │
│  │    Left: 80px          │  │
│  │    Right: 130px        │  │  ← TikTok 좋아요/댓글
│  └────────────────────────┘  │
│     BOTTOM UNSAFE: 250px     │  ← 캡션, CTA
└──────────────────────────────┘
```

```ts
export const LAYOUT = {
  width: 1080, height: 1920,
  safeTop: 250, safeBottom: 250,
  safeLeft: 80, safeRight: 130,
  padding: 90,
  titleTop: 280, chartTop: 480,
  sourceBottom: 280,
  barHeight: 60, barGap: 24,
} as const;
```

### 5.5 Visual Hierarchy

모든 씬에 포컬 포인트 1개:
```
Priority 1: 하나의 지배적 요소 (가장 크고 밝게)
Priority 2: 1~2개 보조 요소 (중간 크기, 차분한 색)
Priority 3: 컨텍스트/소스 (최소 크기, muted)
```
**크기 대비 규칙**: 주요 요소는 보조보다 2배+ 커야 함.

### 5.6 Reading Flow (세로 영상)

```
TOP:     씬 제목 (컨텍스트)
CENTER:  메인 데이터 / 핵심 시각 (포컬 포인트)
BOTTOM:  보조 정보 / 소스
```
중요한 정보를 네 구석에 흩뿌리지 말 것. 중앙에 집중.

### 5.7 Cognitive Load (Miller's Law)

씬당 최대 3~5개 데이터. 절대 7개 초과 금지.
- Counter 씬: 큰 숫자 1개 + 보조 1~2개
- 바 차트: 바 3~5개
- 비교: 2~3개 항목

> "시청자가 영상을 멈춰야 읽을 수 있으면 실패."

### 5.8 Font Weight

비디오 압축(H.264) 후 얇은 폰트는 사라짐:

| Weight | 사용 | 비고 |
|--------|------|------|
| 100-300 (Thin/Light) | **절대 금지** | 압축 후 안 보임 |
| 400 (Regular) | 72px+ 에서만 | 작으면 안 보임 |
| 500-600 (Medium/SemiBold) | **body 권장** | |
| 700+ (Bold) | 헤드라인 OK | |

한글: NotoSansKR 500+, BlackHanSans 기본 bold OK

### 5.9 한글 타이포

한글은 동일 fontSize에서 라틴보다 ~15% 작게 보임:
- body 10~15% 키우기
- letter-spacing: -0.02em (display)
- line-height: 1.4~1.5 (라틴 1.3 대비 넓게)

### 5.10 Color Contrast (WCAG 2.1)

- 일반 텍스트 (<48px): 대비 4.5:1 이상
- 대형 텍스트 (48px+): 대비 3:1 이상
- `textMuted (#888)`: **48px 이상에서만** 사용
- body text → `#B8B8B8` 이상

| 전경색 | 배경 #0A0A0F | 비율 | 통과 |
|--------|-------------|------|------|
| #F5F5F5 (text) | #0A0A0F | 18.5:1 | Yes |
| #B8B8B8 (textSub) | #0A0A0F | 10.2:1 | Yes |
| #888888 (textMuted) | #0A0A0F | 5.5:1 | 대형만 |

### 5.11 Whitespace 40% 규칙

각 씬의 40% 이상은 빈 공간. 요소 간 최소 60~80px.
```
Bad:  [TITLE][CHART][LABELS][BADGE][SOURCE][TIP] = 난잡
Good: [TITLE]  [  CHART  ]  [BADGE]  = 숨 쉬는 느낌
```

### 5.12 Consistency (일관성)

같은 역할 = 같은 스타일, 모든 씬에서:

| 역할 | 크기 | 색상 | 웨이트 |
|------|------|------|--------|
| Scene title | TYPE.title (72) | COLOR.text | — |
| Subtitle | TYPE.subtitle (48) | COLOR.textSub | 500 |
| Data label | TYPE.label (36) | COLOR.textSub | 500 |
| Source | TYPE.caption (28) | COLOR.textMuted | 400 |

SceneWrapper로 모든 데이터 씬 통일.

### 5.13 Thumb Zone

세로 영상에서 엄지 위치:
- 하단 250px = 플랫폼 UI (핵심 정보 금지)
- 시선 기본값 = 중앙~상단
- "Hero" 요소는 상단에서 35~45% 위치

---

## 6. 디자인 판단

### 6.1 AI티 나는 패턴 (절대 금지)

**이모지**:
```
❌ ✍️ AI 자소서 작성법 / 🎤 AI 면접 대비
✅ 왼쪽 accent bar (2px) + 텍스트만
✅ 커스텀 SVG 아이콘 (선택)
```

**가짜 SF 라벨**:
```
❌ "SYS.ACTIVE", "INITIALIZING...", "[ PRESENTER ]"
✅ 실제 의미 있는 텍스트만
```

**제네릭 그라데이션**:
```
❌ 보라-파랑 그라데이션 (AI 기본값) / 무지개
✅ 브랜드 컬러 1개 + 밝기 변형
✅ 단색 배경 + 포인트 컬러 1개
```

### 6.2 색상 = 빛 (평면 금지)

```tsx
// 포인트 컬러 텍스트에 glow 필수
textShadow: '0 0 20px rgba(74,144,255,0.5), 0 0 60px rgba(74,144,255,0.2)'

// HUD 패널 테두리에 glow
boxShadow: '0 0 30px rgba(74,144,255,0.15), inset 0 0 30px rgba(74,144,255,0.05)'
```

색상 팔레트:
```
1. 메인 accent: 브랜드 컬러 1개
2. 밝은 버전: glow용 (opacity 0.3~0.5)
3. 어두운 버전: 배경/패널용 (opacity 0.05~0.15)
4. 중립색: #F5F5F5, rgba(255,255,255,0.06)
```
**accent 3개 이상 = 산만.** 1개 + 밝기 변형으로 통일.

### 6.3 밀도와 레이어링

스타일별 빈 공간:
```
미니멀/클린: 50%+ (애플 스타일)
인포그래픽: 40%
사이버펑크/테크: 20~30% (밀도 높게)
```

배경 밀도 올리는 요소 (최소 3개 조합):
```
필수 (2개 이상):
- 노이즈 텍스처 (SVG feTurbulence, opacity 0.03~0.05)
- 회전 링/원 (dashed border, opacity 0.15~0.3)

선택 (1~2개 추가):
- 그리드 라인, 매트릭스 스트림, 파티클, 비네팅, 스캐너 라인
```

### 6.4 모션 의도

모든 움직임에 이유:
```
❌ "움직이니까 역동적이겠지" → 의미 없는 모션
✅ 이름 팝인 = "이 사람에 집중하라"
✅ HUD 슬라이드인 = "정보가 로드되는 느낌"
```

팝인 scale (요소마다 다르게):
```
임팩트 강함: scale 3.0 → 1.0 (이름, 브랜드)
임팩트 중간: scale 1.5 → 1.0 (타이틀)
임팩트 약함: scale 1.2 → 1.0 (서브텍스트)
```

슬라이드 거리:
```
강한 등장: -600px ~ -800px (HUD 패널, 주요 정보)
보통 등장: -200px ~ -400px (서브 텍스트)
미세 등장: -50px ~ -100px (보조 요소)
```

### 6.5 글라스모피즘 체크리스트

```
✅ backdrop-filter: blur(16px~24px)
✅ background: rgba(accent, 0.05~0.12)
✅ border: 1px solid rgba(accent, 0.2~0.4)
✅ boxShadow: glow 효과
✅ clip-path: polygon() 로 모서리 1~2개 컷

❌ blur 없이 반투명만 = 글라스모피즘 아님
❌ border 없음 = 패널 경계 안 보임
❌ glow 없음 = 평면적
```

### 6.6 스타일별 디자인 키워드

**Cyberpunk/Tech**:
```
배경: #0A0A1A ~ #0D1117
빛: neon glow, boxShadow, textShadow
요소: 회전 링, 스캐너 라인, 코너 브래킷
폰트: Monospace (코드) + Bold Sans (타이틀)
밀도: 높음 (빈 공간 20~30%)
```

**Clean/Minimal**:
```
배경: #FFFFFF ~ #F8F8F8
빛: 없음. 그림자도 미세하게만
요소: 여백이 곧 디자인
폰트: Light/Regular Sans-Serif
밀도: 낮음 (빈 공간 50%+)
```

**Corporate/Professional**:
```
배경: #1A1A2E ~ #16213E
빛: 은은한 그라데이션
요소: 깔끔한 카드, 아이콘, 구분선
폰트: Semi-Bold Sans-Serif
밀도: 중간 (빈 공간 35~45%)
```

---

## 7. 차트/시각화 패턴

### 바 차트 (stagger)
```tsx
data.map((item, i) => {
  const h = spring({ frame, fps, delay: i * 6, config: { damping: 20, stiffness: 200 } });
  return <div style={{ height: h * item.value }} />;
});
```

### 라인 차트 (evolvePath)
```tsx
import { evolvePath } from '@remotion/paths';
const progress = interpolate(frame, [30, 150], [0, 1], { extrapolateRight: 'clamp' });
const { strokeDasharray, strokeDashoffset } = evolvePath(progress, svgPath);
<path d={svgPath} strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
```

### 호흡 효과 (Spring 기반)
```tsx
const CYCLE = 45;
const cycleIdx = Math.floor(localFrame / CYCLE);
const cycleFrame = localFrame % CYCLE;
const breathe = spring({ frame: cycleFrame, fps, config: { damping: 12, stiffness: 100 } });
const scale = cycleIdx % 2 === 0 ? 1 + 0.04 * breathe : 1 + 0.04 * (1 - breathe);
```

### 스태거 패턴
```tsx
data.map((item, i) => {
  const enter = spring({ frame, fps, delay: i * 6, config: snappy });
  return <div style={{ opacity: enter, transform: `translateY(${(1-enter)*30}px)` }} />;
});
```

---

## 8. 미디어 / 3D / TTS

### 이미지/비디오/오디오
```tsx
import { Img, staticFile } from 'remotion';
<Img src={staticFile('photo.png')} style={{ width: 500 }} />
<Video src={staticFile('clip.mp4')} volume={0.5} />
<Audio src={staticFile('bgm.mp3')}
  volume={(f) => {
    const MAX = 0.4;
    const fadeIn  = interpolate(f, [0, fps], [0, MAX], { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(f, [total - 2*fps, total], [MAX, 0], { extrapolateLeft: 'clamp' });
    return Math.min(fadeIn, fadeOut);
  }} />
```

### 폰트
```tsx
// Google Fonts
import { loadFont } from '@remotion/google-fonts/BlackHanSans';
const { fontFamily } = loadFont();

// 로컬 폰트
import { loadFont } from '@remotion/fonts';
await loadFont({ family: 'MyFont', url: staticFile('MyFont.woff2') });
```

### Vox 스타일 3-레이어 (스크린 레코딩)
```tsx
// Layer 1: 스캔 라인
<AbsoluteFill style={{ mixBlendMode: 'overlay', opacity: 0.15 }}>
  <svg><pattern id="scan" width="100%" height="4" patternUnits="userSpaceOnUse">
    <rect width="100%" height="2" fill="black" opacity="0.5" />
  </pattern><rect width="100%" height="100%" fill="url(#scan)" /></svg>
</AbsoluteFill>

// Layer 2: 색수차 (intensity=3px)
<AbsoluteFill style={{ mixBlendMode: 'screen', transform: 'translateX(-3px)' }}>
  <div style={{ background: 'red', opacity: 0.05, width: '100%', height: '100%' }} />
</AbsoluteFill>

// Layer 3: 비네팅
<div style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)' }} />
```

### 투명 렌더
```bash
# ProRes 4444 (투명)
npx remotion render MyComp out.mov --codec prores --prores-profile 4444 --pixel-format yuva444p10le --image-format png

# WebM (투명)
npx remotion render --image-format=png --pixel-format=yuva420p --codec=vp9 MyComp out.webm
```

### Three.js
```tsx
import { ThreeCanvas } from '@remotion/three';
<ThreeCanvas width={w} height={h}>
  <mesh rotation={[0, frame * 0.02, 0]}>
    <boxGeometry args={[2,2,2]} />
    <meshStandardMaterial color="#4a9eff" />
  </mesh>
</ThreeCanvas>
// Sequence inside ThreeCanvas → layout="none" 필수
// useFrame() from @react-three/fiber → 금지, useCurrentFrame() 사용
```

### ElevenLabs TTS
```ts
const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
  method: 'POST',
  headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY!, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
  body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2',
    voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.3 } }),
});
```

### TikTok-style 캡션
```bash
npx remotion add @remotion/captions
```
```tsx
import { createTikTokStyleCaptions } from '@remotion/captions';
const { pages } = createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 1200 });

{page.tokens.map((token) => {
  const isActive = token.fromMs <= absoluteTimeMs && token.toMs > absoluteTimeMs;
  return <span style={{ color: isActive ? '#39E508' : 'white' }}>{token.text}</span>;
})}
```

---

## 9. 렌더링

```bash
# 기본 렌더
npx remotion render MyComp

# 스틸 이미지 (QA용)
npx remotion still MyComp --frame=N

# 맵 애니메이션
npx remotion render --gl=angle --concurrency=1

# FFmpeg (내장)
bunx remotion ffmpeg -i input.mp4 output.mp3
```

---

## 10. 플랫폼별 스펙 + 체크리스트

### 플랫폼별 스펙

| 플랫폼 | 해상도 | fps | 최소 폰트 | safe zone |
|--------|--------|-----|---------|-----------|
| youtube | 1920x1080 | 30 | 36px | 없음 |
| reels/tiktok | 1080x1920 | 30 | 48px | top/bottom 250px, L80 R130 |
| twitter/x | 1080x700 | 30 | 36px | 없음 |

### 씬 디자인 체크리스트

- [ ] 최소 텍스트 >= 28px
- [ ] body/label >= 36px, 핵심 정보 >= 48px
- [ ] 폰트 웨이트 >= 500 (body)
- [ ] 세이프존 내 배치
- [ ] 씬당 최대 3~5 데이터
- [ ] 한 개의 명확한 포컬 포인트
- [ ] 애니메이션 후 2초+ 홀딩
- [ ] 씬의 40%+ 여백
- [ ] textMuted(#888)는 48px+ 에서만
- [ ] 같은 역할 = 같은 스타일
- [ ] 모든 모션에 의도가 있는가?
- [ ] 포인트 컬러에 glow/shadow 있는가?
- [ ] 이모지/가짜SF 라벨 없는가?
- [ ] 요소마다 팝인 scale이 다른가?

### Common Mistakes

| 실수 | 왜 나쁜가 | 해결 |
|------|----------|------|
| fontSize < 28px | 모바일에서 안 보임 | TYPE scale 사용 |
| fontWeight 400 body | H.264 압축 후 사라짐 | 500-600 사용 |
| 읽는 중 애니메이션 | 읽기 불가 | animate → HOLD |
| 씬에 7+ 데이터 | 인지 과부하 | 2개 씬으로 분리 |
| 하단 250px에 핵심 정보 | 캡션에 가려짐 | safe zone 안에 배치 |
| 제목=라벨 같은 크기 | 위계 없음 | 2배+ 크기 차이 |
| #888 작은 텍스트 | WCAG 실패 | #B8B8B8 이상 |
| 여백 없음 | 싸구려 느낌 | 40% 빈 공간 |
| 씬 간 스타일 불일치 | 비전문적 | SceneWrapper + TYPE |

---

## 11. PACING 프리셋

### 11.1 프레임 타이밍 기준 (@30fps)

```tsx
export const PACING = {
  entry: {
    micro: 3,      // 100ms — 체크박스, 토글
    simple: 9,     // 300ms — 일반 요소 등장
    complex: 15,   // 500ms — 씬 전환, 패널
    // 크기 보정: Math.round(simple * Math.sqrt(size / 100))
  },
  exit: {
    simple: 6,     // 200ms — 빠르게 퇴장
    complex: 9,    // 300ms — 패널 퇴장
    // 항상 entry의 60~70%
  },
  hold: {
    shortText: 35,   // ~1.2s — 8자 이하 텍스트
    normalText: 60,  // 2.0s — 16자 텍스트
    dataViz: 90,     // 3.0s — 차트/그래프
    complexDiagram: 150, // 5.0s — 복잡한 다이어그램
    emotionalBeat: 40,  // ~1.3s — 드라마틱 멈춤
  },
  stagger: {
    tight: 4,    // 바 차트 바
    normal: 6,   // 일반 요소 stagger
    wide: 10,    // 카드/패널 stagger
  },
  transition: {
    subtle: 9,   // 300ms — fade, 같은 톤 유지
    standard: 15, // 500ms — slide, wipe
  },
  breath: {
    beforeAction: 5,   // 167ms — 히어로 등장 전 정지
    afterPeak: 18,     // 600ms — 고에너지 후 회복 시작 전
  },
} as const;
```

### 11.2 한국어 텍스트 타이밍

```tsx
export const KO_TIMING = {
  narration: {
    syllablesPerSec: 4.0,  // 교육/안전 나레이션 (clear speech)
    syllablesPerSecFast: 5.5, // 빠른 상업용
  },
  onScreen: {
    cpsComfortable: 7,   // 30~50대 편안한 읽기
    cpsMax: 12,          // Netflix 한국어 자막 최대
    charsPerLine: 16,    // Netflix 한 줄 최대
  },
  // 화면 텍스트 최소 표시 시간 계산
  minDisplayFrames: (charCount: number, fps = 30) =>
    Math.ceil((charCount / 7) * fps), // 7 CPS 기준
} as const;
```

### 11.3 씬 내부 이벤트 비용

3~5초마다 시각 이벤트 필요. 이벤트별 주의력 비용:

| 이벤트 | 비용 | 예시 |
|--------|------|------|
| opacity 펄스 | 최저 | 기존 요소 깜빡 |
| 색상/채도 변화 | 저 | 데이터 포인트 강조 |
| 기존 요소 scale 변화 | 중저 | 숫자 커지기 |
| 텍스트 업데이트 | 중 | 카운터 값 변경 |
| 새 소요소 등장 | 중고 | 뱃지, 라벨 |
| 새 대요소 등장 | 고 | 차트, 패널 |
| 씬 전환 | 최고 | 전체 화면 교체 |

---

## 12. 오디오-비주얼 싱크

### 12.1 사운드 타이밍 규칙

| 사운드 | 비주얼 대비 타이밍 | 이유 |
|--------|------------------|------|
| **Whoosh** (스윽) | 비주얼보다 **2~4f 먼저** | 리딩 오디오 → 동작이 빨라 보임 |
| **Impact** (쾅) | 도착과 **정확히 동시** | 프레임 퍼펙트 |
| **Riser** (우우웅) | 클라이맥스 **1~3초 전부터** | 텐션 빌드업 |
| **Stinger** (짧은 강조) | 리빌과 **정확히 동시** | 타이틀 팝, 로고 등장 |
| **Tick/Click** | 상태 변화와 **동시** | UI 피드백 |

### 12.2 BPM→프레임 공식

```tsx
// 음악 싱크 시:
const framesPerBeat = (fps: number, bpm: number) => Math.round(fps / (bpm / 60));

// 예: 120 BPM @ 30fps → 15프레임마다 1비트
// 모든 컷/애니메이션 트리거를 비트 프레임에 정렬
```

### 12.3 J-Cut / L-Cut (나레이션 영상)

- **J-Cut**: 다음 씬 나레이션이 현재 화면에서 먼저 시작 → 인지 부하 감소
- **L-Cut**: 현재 나레이션이 다음 화면으로 넘어가도 계속 → 시각적 여유

⚠️ 한국어 특수: 문장 끝에 핵심 의미(동사)가 옴 → **문장 완료 전 화면 전환 금지**

---

## 13. 에너지 버짓

### 13.1 피크 수 제한

| 영상 길이 | 최대 피크 수 | 피크당 회복 시간 |
|----------|-------------|---------------|
| 30초 | 1~2회 | 피크 × 1.5배 |
| 60초 | 2~3회 | 피크 × 2배 |
| 90초 | 3~4회 | 피크 × 2배 |

피크 = 3~5초 동안 밀도 높은 모션/빠른 컷/동시 다요소 애니메이션.

### 13.2 에스컬레이션 원칙

```
인트로 (중 에너지, 5~8초)
→ 빌드업 (저, 6~10초)
→ 피크 1 (고, 3~5초)
→ 회복 (저, 6~8초)      ← 필수! 생략하면 피로
→ 빌드업 (중, 4~6초)
→ 피크 2 (더 고, 3~5초)  ← 피크1보다 강해야 함
→ 해결 (저, 4~6초)
```

**연속 고에너지 금지**: 4~5번 연속 같은 리듬 컷 → 시청자 둔감화. 반드시 리듬 변화.

### 13.3 Staccato vs Legato

- **Staccato**: 짧은 컷, 빠른 전환, 에너지. 피크 구간에 사용.
- **Legato**: 부드러운 전환, 긴 홀드, 무게감. 빌드업/회복 구간에 사용.
- **절대 한 가지만 쓰지 마라.** 두 가지를 교차해야 "texture"(질감)가 생김.

---

## 14. 접근성

### 14.1 플래시 제한 (WCAG 2.3.1)

**3회/초 이상 깜빡임 절대 금지** (간질 유발 위험).
- 안전: 1~2회/초 (500~1000ms 사이클)
- 위험: 3회/초 이상 (333ms 미만 사이클)
- glitch/strobe 효과 사용 시 반드시 확인

### 14.2 전정기관 안전 모션

~35% 성인이 전정기관 문제 보유. 위험/안전 모션 분류:

| 안전 | 위험 |
|------|------|
| opacity 변화 | 대면적 줌/스케일 |
| 색상 전환 | 전체 화면 회전 |
| blur 변화 | 패럴랙스 |
| 작은 요소 이동 (<5% 화면) | 큰 요소 횡단 이동 |

### 14.3 `prefers-reduced-motion` 대응

```tsx
// Remotion에서 reduced motion 감지
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 대응: 움직임 → opacity 전환으로 대체
const entry = prefersReducedMotion
  ? interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' })
  : spring({ frame, fps, config: bouncy });
```

---

## Sources

- [OpusClip: Reels Caption Best Practices](https://www.opus.pro/blog/instagram-reels-caption-subtitle-best-practices)
- [SocialSizes.io: Instagram Reels Size](https://socialsizes.io/instagram-reels-size/)
- [Zeely: TikTok Safe Zones](https://zeely.ai/blog/tiktok-safe-zones/)
- [Material Design 3: Typography](https://m3.material.io/styles/typography/type-scale-tokens)
- [WCAG 2.1: Contrast](https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html)
- [Material Design 2: Speed](https://m2.material.io/design/motion/speed.html)
- [ARVO: Direction/Luminance Speed Perception](https://jov.arvojournals.org/article.aspx?articleid=2736209)
- [PMC: Korean Clear Speech Rate](https://pmc.ncbi.nlm.nih.gov/articles/PMC6773961/)
- [Netflix Korean Timed Text Style Guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/216001127)
- [designsystems.com: 5 Steps for Motion Design](https://www.designsystems.com/5-steps-for-including-motion-design-in-your-system/)
- [School of Motion: Graph Editor](https://www.schoolofmotion.com/blog/graph-editor-after-effects)
- [Mayer's Multimedia Learning Principles](https://www.digitallearninginstitute.com/blog/mayers-principles-multimedia-learning)
- [W3C: WCAG 2.3.1 Three Flashes](https://wcag.dock.codes/documentation/wcag231/)
- [A List Apart: Designing Safer Web Animation](https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/)

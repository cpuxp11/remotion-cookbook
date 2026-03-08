# Remotion Prompt Patterns — Gallery 역 엔지니어링 참조

> 출처: https://www.remotion.dev/prompts (2026-02-21)
> 12개 프롬프트 딥 분석 → 에이전트 행동 지침 추출

---

## 1. 플랫폼 → 자동 스펙 매핑

프롬프트에 플랫폼 이름이 등장하면 아래 스펙을 자동 적용한다.

| 플랫폼 키워드 | width | height | fps | 최소 폰트 | safe zone | 비고 |
|-------------|-------|--------|-----|---------|-----------|------|
| `instagram_story` / `instagram story` | 1080 | 1920 | 30 | 48px | top/bottom 250px, left 80px, right 130px | 9:16 세로 |
| `youtube` | 1920 | 1080 | 60 | 36px | 없음 | 16:9 |
| `x_twitter` / `twitter` | 1080 | 700 | 30 | 36px | 없음 | ~37초 권장 |
| `after_effects` / `overlay` / `transparent` | 사용자 정의 | 사용자 정의 | 30 | — | — | ProRes 투명 렌더 |
| `tiktok` | 1080 | 1920 | 30 | 48px | top/bottom 250px, left 80px, right 130px | 9:16 세로 |
| `reels` | 1080 | 1920 | 30 | 48px | top/bottom 250px, left 80px, right 130px | 9:16 세로 |

---

## 2. 외부 도구 파이프라인

Remotion은 단독으로 쓰이지 않는다. 자주 등장하는 외부 도구 조합:

### 2-1. OCR → 오버레이 위치 정확하게 맞추기
```bash
# tesseract로 이미지에서 텍스트 바운딩박스 추출
tesseract input.png stdout tsv
# 출력: left, top, width, height 좌표
# → Remotion 캔버스 좌표로 스케일 변환 후 overlay 배치
```
- 이미지 위에 하이라이터/텍스트를 정확히 얹을 때 사용
- rough.js와 자주 조합 (손그림 하이라이터)

### 2-2. curl 스크래핑 → 실시간 데이터
```bash
curl -s "https://www.youtube.com/@channel_name" | grep -o '"subscriberCountText"[^}]*'
# 구독자 수, 아바타 URL 등 실시간 데이터 추출
```
- 영상 렌더 시점의 최신 수치를 반영할 때
- YouTube, 트위터 등 공개 페이지

### 2-3. GPX 파일 파싱 → 경로 애니메이션
```ts
import { parseGPX } from 'gpxparser';
const gpx = new parseGPX();
gpx.parse(fs.readFileSync('run.gpx', 'utf-8'));
const points = gpx.tracks[0].points;
// [{ lat, lon, ele, time }] 배열 → 경로 좌표 + 실시간 메트릭
```
- Strava, Garmin 등 스포츠 데이터 시각화
- 경로 진행에 맞춰 속도/거리/시간 카운트업

### 2-4. 데이터를 JSON으로 인라인 제공
```ts
const DATA = [
  { rank: 1, title: "Minecraft", copies: 238_000_000 },
  { rank: 2, title: "GTA V",     copies: 195_000_000 },
  // ...
];
```
- 정적 데이터가 확정된 경우 JSON을 data.ts에 하드코딩
- 외부 API 의존 없이 렌더 재현 가능

---

## 3. 특수 효과 라이브러리

| 라이브러리 | 용도 | 설치 | 사용 패턴 |
|-----------|------|------|---------|
| `rough.js` | 손그림 스타일 하이라이터/도형 | `npm i roughjs` | `rough.svg(svgEl).rectangle(x, y, w, h)` → SVG path → evolvePath |
| `flubber` | SVG shape → shape 모프 | `npm i flubber` | `interpolate(svgPathA, svgPathB)(progress)` |
| `react-postprocessing` | 글리치, 블룸, 크로마틱 | `npm i @react-three/postprocessing` | `<EffectComposer><Glitch /></EffectComposer>` |
| `gpxparser` | GPX 파일 파싱 | `npm i gpxparser` | `gpx.parse(xml); gpx.tracks[0].points` |
| `d3-geo` | 위도/경도 → 2D 좌표 | `npm i d3-geo` | `geoPath()(featureCollection)` |

---

## 4. 오디오 볼륨 패턴

### 4-1. 페이드인 + 페이드아웃 + 최대 볼륨 제한
```tsx
<Audio
  src={staticFile('music.mp3')}
  volume={(f) => {
    const MAX = 0.4; // 최대 볼륨 40%
    const fadeIn  = interpolate(f, [0, fps * 1], [0, MAX], { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(f, [totalFrames - fps * 2, totalFrames], [MAX, 0], { extrapolateLeft: 'clamp' });
    return Math.min(fadeIn, fadeOut);
  }}
/>
```

### 4-2. 기본 상수
```
"1-second fade-in, 2-second fade-out at 40% volume"
→ fadeIn: [0, 1*fps] → [0, 0.4]
→ fadeOut: [total - 2*fps, total] → [0.4, 0]
```

---

## 5. 투명 영상 렌더 (After Effects / DaVinci 연동)

```bash
# ProRes 4444 (최고 품질 투명)
npx remotion render MyComp out/overlay.mov \
  --codec prores \
  --prores-profile 4444 \
  --pixel-format yuva444p10le \
  --image-format png

# WebM 투명 (파일 크기 작음)
npx remotion render MyComp out/overlay.webm \
  --codec vp9 \
  --pixel-format yuva420p \
  --image-format png
```

- 배경 컨테이너에 `background: 'transparent'` 반드시 명시
- `ThreeCanvas`는 `gl={{ alpha: true }}` 추가 필요
- 공식 docs: https://www.remotion.dev/docs/transparent-videos/

---

## 6. 새 씬 타입 — 3D 막대 차트

```tsx
// @remotion/three + 데이터 값 = 박스 높이
import { ThreeCanvas } from '@remotion/three';

// 카메라: bottom → top 이동 (1위가 가장 위)
const cameraY = interpolate(frame, [0, totalFrames * 0.8], [minY, maxY], {
  extrapolateRight: 'clamp',
  easing: Easing.inOut(Easing.quad),
});

// 각 랭크에서 카메라 일시정지 (easeOut + hold)
const holdFrames = 6; // 각 랭크에서 멈추는 프레임
```

---

## 7. 새 씬 타입 — 지도 위 경로 추적

```tsx
// d3-geo로 위도/경도 → 2D 좌표 변환
import { geoPath, geoMercator } from 'd3-geo';

const projection = geoMercator().fitSize([width, height], featureCollection);
const pathGenerator = geoPath(projection);

// evolvePath로 경로를 시간에 따라 그리기
const progress = interpolate(frame, [30, 150], [0, 1], { extrapolateRight: 'clamp' });
const { strokeDasharray, strokeDashoffset } = evolvePath(progress, routeSvgPath);

// 카메라 팔로우: 현재 progress에 해당하는 경로 중간점으로 이동
const currentPoint = routePoints[Math.floor(progress * (routePoints.length - 1))];
```

---

## 8. 새 씬 타입 — 복합 차트 (Bar + Line)

```tsx
// 이중 Y축: 바(수익 $) + 라인(전환율 %)
// 각각 다른 스케일로 normalize

// 바 애니메이션 (stagger)
const barHeight = spring({ frame, fps, delay: i * 8, config: { damping: 200 } });

// 라인은 바보다 약간 늦게 시작
const lineProgress = interpolate(frame, [20, totalFrames - 10], [0, 1], { extrapolateRight: 'clamp' });
const { strokeDasharray, strokeDashoffset } = evolvePath(lineProgress, linePath);

// pulsing dot at line tip
const pulse = Math.sin(frame * 0.3) * 0.3 + 1.0; // scale 0.7~1.3
```

---

## 9. 카메라 팔로우 패턴

경로/타임라인을 따라 카메라가 이동할 때:

```tsx
// 현재 progress → 경로 위의 좌표
const progress = interpolate(frame, [0, totalFrames], [0, 1]);
const idx = Math.floor(progress * (points.length - 1));
const pointA = points[idx];
const pointB = points[Math.min(idx + 1, points.length - 1)];
const t = (progress * (points.length - 1)) % 1;

// 부드러운 보간
const camX = lerp(pointA.x, pointB.x, t);
const camY = lerp(pointA.y, pointB.y, t);
```

---

## 10. 이터레이션 전략 가이드

에이전트가 어떤 전략을 선택할지 판단하는 기준:

| 상황 | 전략 | 프롬프트 패턴 |
|------|------|-------------|
| 데이터/스펙이 명확 | **단발성 완전 명세** | 씬별 프레임 수, 색상, 데이터 전부 포함 |
| 스타일 방향 불확실 | **3버전 탐색** | "give me three versions first" |
| 요구사항 복잡/불명확 | **인터뷰 기반** | "grill me with questions" |
| 기본 생성 후 미세조정 | **멀티턴 리파인** | 큰 방향 → 조명/크기/효과 순차 조정 |

---

## 11. deterministic 보장

글리치, 노이즈 등 랜덤 효과는 반드시 seed 기반:

```tsx
import { random } from 'remotion';

// ❌ 금지
const x = Math.random() * 100;

// ✅ 올바른 방식
const x = random('glitch-x-' + frame) * 100;
```

---

## 12. 타이핑 이펙트 속도 제어

```tsx
// "1 character per frame" at 60fps
const charsToShow = Math.floor(frame * charsPerFrame);
const text = fullText.slice(0, charsToShow);

// hold 3초 after typing
const holdStart = Math.ceil(fullText.length / charsPerFrame);
const holdEnd = holdStart + 3 * fps;
```

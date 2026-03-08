# GIF → Remotion Animation Workflow

## Pipeline

```
레퍼런스 GIF/영상 → 씬 블루프린트 작성 → 디자인 토큰 추출 → Remotion 코드 변환 → 프레임 QA → 수정
```

## Blueprint Required Items

씬 단위로 반드시 포함:
1. **프레임 범위**: `f0-f20` (fps 명시)
2. **레이아웃/좌표**: 요소 위치, 그리드 구조, 정렬 기준
3. **컬러 hex값**: 배경, 활성/비활성 상태, 텍스트, 글로우
4. **애니메이션 스펙**: 타입(scale/fade/slide), 이징, 타이밍(ms)
5. **에셋 목록**: 필요한 컴포넌트, 아이콘, 오버레이

## Frame QA

```bash
npx remotion still CompositionName --frame=0   # 시작
npx remotion still CompositionName --frame=20  # 씬 전환점
npx remotion still CompositionName --frame=55  # 중간
npx remotion still CompositionName --frame=80  # 클라이맥스
npx remotion still CompositionName --frame=112 # 마무리
```

## V1 Checklist: Common Misses

| 항목 | 흔한 실수 | 확인법 |
|------|----------|--------|
| 텍스트 내용 | 다양한 텍스트 넣음 (원본은 동일 반복) | 블루프린트 원문 재확인 |
| 그리드 센터링 | pill 크기 절반 오프셋 누락 | f50~60 스틸에서 좌우 대칭 확인 |
| 포인터 크기 | 14px → 1920px 화면에서 안 보임 | 최소 28px, drop-shadow 필수 |
| 글로우 강도 | boxShadow spread 너무 약함 | spread 35/80/130, alpha 0.55/0.25/0.12 |
| 배경 텍스처 | 단순 그라데이션만 | SVG feTurbulence 노이즈 오버레이 (opacity 0.04) |
| 방향성 블러 | 균일 가우시안만 적용 | scaleX(1.12) + translateX(40px) 추가 |
| active opacity | t값으로 제한됨 | active일 때 bgOpacity = 1 (풀) |

## Core Remotion Patterns

```tsx
// 프레임 기반 애니메이션
const opacity = interpolate(frame, [0, 20], [0, 1], {
  extrapolateLeft: "clamp", extrapolateRight: "clamp",
  easing: Easing.bezier(0.22, 1, 0.36, 1),
});

// 유기적 움직임
const scale = spring({ frame: frame - startFrame, fps, config: { damping: 18, stiffness: 80 } });

// 그리드 위치 = 중앙 기준 오프셋
// positions는 (0,0) 기준 → 렌더시 centerX + pos.x, centerY + pos.y

// 글로우 = 다층 boxShadow
boxShadow: [
  `0 0 ${tight}px ${tight*0.3}px rgba(229,250,253, 0.55)`,
  `0 0 ${mid}px ${mid*0.4}px rgba(229,250,253, 0.25)`,
  `0 0 ${wide}px ${wide*0.3}px rgba(239,230,214, 0.12)`,
].join(", ")
```

## Background Noise (Reusable)

```tsx
<AbsoluteFill style={{
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
  backgroundRepeat: "repeat",
  backgroundSize: "256px 256px",
  opacity: 0.04,
  mixBlendMode: "overlay",
}} />
```

## Project Structure Pattern

```
src/{animation}/
  tokens.ts           # 디자인 토큰
  utils.ts            # 이징, 그리드 계산, 시퀀스
  Animation.tsx        # 메인 컴포지션 (씬 오케스트레이션)
  components/
    Background.tsx     # 배경 + 비네트 + 노이즈
    Pill.tsx           # 재사용 UI 요소
    GlowEffect.tsx     # 글로우/블룸
    Pointer.tsx        # 커서/포인터
```

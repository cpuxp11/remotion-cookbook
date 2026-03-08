# 눈오지 튜토리얼 영상 스킬

주제를 받으면 눈오지 스타일 튜토리얼 영상을 Remotion으로 생성하는 스킬.

## 트리거

- 사용자가 "눈오지 영상 만들어줘", "튜토리얼 영상", "눈오지 스타일 영상" 등을 요청할 때
- Notion URL이나 텍스트 콘텐츠를 제공하며 영상 제작을 요청할 때

## 입력

- **주제/콘텐츠**: Notion URL, 텍스트, 또는 주제 키워드
- **씬 수**: 기본 5~7개 (조절 가능)

## 디자인 시스템

### 배경
- 흰색 베이스: `#F5F5F0`
- 종이 텍스쳐: `public/assets/noonoji-test/bg-texture-03.mp4` (03_Drawing Paper)
- blend: `mixBlendMode: "multiply"`, `opacity: 0.3`
- Loop: `durationInFrames={315}` (10.5초)

### 색상
- 텍스트: `#1A1A1A` (메인), `#333` (본문), `#888` (서브)
- 악센트: `#FF6B35` (오렌지)
- 하이라이트: `#FFE234` (노랑 형광펜)
- 카드 배경: `#FFFFFF`
- 하이라이트 박스 배경: `#FFF3ED`

### 타이포
- 폰트: Pretendard (`FONT.pretendard` from `shared/tokens`)
- 제목: 52px, weight 900
- STEP 라벨: 28px, weight 700, `#FF6B35`, letterSpacing 0.15em
- 불릿 텍스트: 36px, weight 600
- 자막: 36px, weight 700, 다크 pill (`rgba(30,30,30,0.85)`)

### 캐릭터
- 눈오지: 오른쪽 하단 고정 (`bottom: 80, right: 80`)
- 크기: 200x200, `borderRadius: 100`
- 등장: `SPRING.bouncy` + `translateX(200px)` → 0
- idle: `Math.sin(frame * 0.08) * 6` (위아래 둥실)
- 에셋: `assets/noonoji-test/noonoji.jpg`

## 씬 구성 (템플릿)

### 1. HookScene (6초 = 180f)
- 공감 유도 질문 ("~한 적 있지 않나요?")
- 눈오지 통통 등장 (bouncy spring)
- 큰 제목 + 부제목

### 2. TextScene (8초 = 240f) — 재사용 가능
- Props: `step?`, `title`, `bullets[]`, `highlight?`
- STEP 라벨 (오렌지) → 제목 → 불릿 staggered 등장 (12f 간격)
- 불릿: 오렌지 ● + 텍스트, `translateX` 슬라이드 인
- highlight: **HighlightMarker** (노랑 형광펜 드로잉 애니메이션)
  - `clipPath: inset(0 ${100-progress}% 0 0)` 로 왼→오 채워짐
  - `opacity: 0.45`, `height: 40%`, 살짝 기울임 `rotate(-0.5deg)`
  - spring config: `{ damping: 30, stiffness: 60 }`

### 3. CompareScene (9초 = 270f) — 데이터 비교
- 제목: "왜 [A]인가?"
- 2열 바 차트 (BAR_MAX_W = 400)
- CountUp 애니메이션 (spring 기반)
- 행별 stagger: 15f 간격
- invert 색상: 부정적 지표는 빨강/초록 반전
- 결론 하이라이트 박스 (`#FFF3ED`, borderLeft `#FF6B35`)

### 4. OutroScene (6초 = 180f)
- 요약 메시지 + CTA
- 눈오지 크게 등장

## 전환 효과

씬 간 전환은 **다양하게 섞기** (같은 전환 연속 X):
```
fade → wipe(from-left) → slide(from-right) → wipe(from-right) → slide(from-bottom) → fade
```

- 전환 프레임: `T = 15`
- springConfig: `{ config: { damping: 200 }, durationInFrames: 15 }`
- 총 프레임 계산: `합(씬들) - (씬수-1) * T`

## 오버레이

### Film Grain
```tsx
<AbsoluteFill style={{ zIndex: 50, opacity: 0.04, mixBlendMode: "overlay", pointerEvents: "none" }}>
  <svg><filter id="grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
    <feColorMatrix type="saturate" values="0" />
  </filter><rect width="100%" height="100%" filter="url(#grain)" /></svg>
</AbsoluteFill>
```

### 자막 (SubtitleOverlay)
- 하단 중앙 (`bottom: 80`)
- 다크 pill: `rgba(30,30,30,0.85)`, `borderRadius: 12`, `padding: 14px 36px`
- fadeIn/fadeOut: 8프레임
- 데이터: `SUBTITLES: { text, startFrame, endFrame }[]`

## 자막 타이밍 규칙

1. 씬 시작 후 1초(30f) 뒤 첫 자막
2. 자막 1개당 2~4초 (60~120f)
3. 자막 간 갭: 10f
4. 씬 끝나기 1초(30f) 전에 자막 종료

## 워크플로우

1. **콘텐츠 분석**: 주제/URL에서 핵심 내용 추출
2. **씬 구성**: Hook → TextScene(소개) → CompareScene(비교) → TextScene(팁) → TextScene(심화) → Outro
3. **자막 작성**: 각 씬에 맞는 자막 + 프레임 타이밍
4. **data.ts 생성**: ASSETS, SUBTITLES 정의
5. **씬 컴포넌트**: 기존 템플릿 재사용 + 필요시 커스텀
6. **index.tsx**: TransitionSeries 조합 + 오버레이
7. **Root.tsx 등록**: Composition 추가
8. **QA**: `remotion still` 로 주요 프레임 캡처 확인
9. **렌더**: `npx remotion render [id] out/[name].mp4`

## 레퍼런스 파일

- `src/NoonOjiNotebookLM/` — 완성 예시
- `src/NoonOjiNotebookLM/scenes/TextScene.tsx` — HighlightMarker 포함
- `src/NoonOjiNotebookLM/scenes/CompareScene.tsx` — 바 차트 비교
- `src/NoonOjiNotebookLM/scenes/HookScene.tsx` — 공감 훅
- `src/NoonOjiNotebookLM/scenes/OutroScene.tsx` — 마무리
- `src/NoonOjiNotebookLM/data.ts` — 에셋/자막 데이터
- `src/shared/tokens.ts` — FONT, SPRING 프리셋

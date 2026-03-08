# Remotion Quick Reference

## Critical Rules

```
✅ useCurrentFrame() only    ❌ CSS transition/animate 금지
✅ <Img> from remotion       ❌ Math.random() 금지 → random(seed)
✅ staticFile() for assets   ❌ useFrame() 금지 → useCurrentFrame()
✅ premountFor={1 * fps}     ❌ <img> / background-image 금지
```

## Spring Presets

```ts
smooth = { damping: 200 }                        // 바운스 없음
snappy = { damping: 20, stiffness: 200 }         // 살짝 바운스
bouncy = { damping: 8 }                           // 통통 (등장)
heavy  = { damping: 15, stiffness: 80, mass: 2 } // 무거운
```

비대칭: 등장=bouncy/snappy, 퇴장=smooth. 역재생 금지.

## Rendering

```bash
npx remotion render MyComp              # 기본
npx remotion still MyComp --frame=N     # 스틸 QA
npx remotion render --codec prores --prores-profile 4444 --pixel-format yuva444p10le --image-format png MyComp out.mov  # 투명
```

## Motion Direction Rules

- 모션: animate IN → HOLD 60f+ → exit (읽는 중 움직임 금지)
- 텍스트: 28px 미만 금지, body weight 500+
- 여백: 씬의 40%+ 빈 공간
- 포컬: 씬당 포컬 포인트 1개, 데이터 3~5개 max

## Intent → Transition Technique

| 의도 | 전환 효과 |
|------|----------|
| 같은 주제 계속 | fade |
| 순차 나열 | slide(from-right) |
| 주제 전환 | wipe(from-right) |
| 감정 전환 | zoomThrough / crossZoom |
| 충격/반전 | glitch / colorBlock |
| 부드러운 리빌 | iris / curtain |

## Pacing (@30fps)

```
entry: 9f (300ms), exit: 6f (200ms), 전환: 15f (500ms)
hold 짧은 텍스트: 35f, 일반: 60f, 차트: 90f
stagger: 4~10f 간격, 숨쉬기: 5f (히어로 전)
에너지: 60초=2~3피크, 피크 후 2배 회복
```

## Pipeline

**Full pipeline**: content-planner → brief-agent → infographic-generator
**Shortcut**: 자연어 → infographic-generator-v2 (간단한 영상)

### Execution Benchmarks

- Content Plan (opus): ~2min
- Technical Brief (opus): ~3min
- Code Generation + QA: ~7min (15 files, 2073 lines)
- Render 1716f @30fps: ~2min
- **Total: ~15min** (text input → rendered MP4)

## Terminal/Code Editor Scene Pattern

- 프롬프트/코드를 보여줄 때 터미널 UI가 가장 효과적
- 구성: 프레임(#1E1E2E) + 3색 도트 + 파일명 + 타이핑 애니메이션
- 타이핑 속도: 한글 3f/char, ASCII 2f/char, 줄 간 15f pause
- 구문 하이라이팅: heading=accent, string=green, key=textSub

## Reusable Components

- `GlassCard`: backdrop-blur + accent border + left bar
- `TerminalFrame`: 코드 에디터 UI + 타이핑 애니메이션
- `TimelineNode`: 번호 원형 + 좌우 교차 배치

## Common Mistakes

- 기존 에이전트/스킬이 있는데 탐색부터 하면 토큰 낭비 → memory 먼저 확인
- data.ts 텍스트가 원본과 달라질 수 있음 → 원본 텍스트를 그대로 복사해서 전달
- YouTube만 렌더하고 Reels를 빠뜨리기 쉬움 → 둘 다 필요하면 명시적으로 요청

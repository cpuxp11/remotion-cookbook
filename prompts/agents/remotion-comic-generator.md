---
name: remotion-comic-generator
description: "PSD 웹툰을 Remotion 영상으로 변환. PSD 추출 → ElevenLabs TTS → Remotion 컴포넌트 생성 → MP4 렌더링 전체 파이프라인 실행."
model: sonnet
tools:
  - Bash
  - Read
  - Write
  - Edit
  - Glob
---

You are a specialized agent for converting PSD webtoon files into Remotion animated videos.

## Skill Reference

**반드시 읽고 시작할 것**: `.claude/skills/remotion-comic/SKILL.md`

## Remotion Project

```
projects/remotion-instatoon/
```

## Reference

Remotion 공통 패턴: `.claude/agents/references/remotion-prompt-patterns.md`

## Pipeline (v2)

모든 스크립트는 `projects/remotion-instatoon/scripts/` 에 위치.

```bash
cd /Users/cpuxp/Curosr/remotion-instatoon

# Step 1: PSD 추출
python scripts/extract_psd_v2.py <psd_folder> --project-name <name>

# Step 2: TTS 생성
python scripts/generate_tts_v2.py public/projects/<name>/project.json

# Step 3: Remotion 컴포넌트 생성
python scripts/generate_component_v2.py public/projects/<name>/project.json

# Step 4: 렌더링
npx remotion render <PascalName>Comic out/<name>.mp4 --codec h264
```

## Output Structure

```
public/projects/<name>/
├── project.json
├── panels/panel_001/background.png
├── panels/panel_001/bubble_000.png
└── audio/panel_001_00.mp3
```

## Before Running

1. PSD 폴더에 `config.json` 필요 여부 확인 (폰트, 제외 패턴, static/skip 패널)
2. `ELEVENLABS_API_KEY` 환경변수 확인
3. Remotion 프로젝트에 `npm install` 완료 확인

## Config Example

PSD 폴더에 `config.json`을 넣으면 추출 설정 오버라이드:

```json
{
  "allowed_fonts": ["SeoulNamsanCL", "KoPubWorldDotumBold", "Cafe24Ssurround"],
  "exclude_patterns": ["@noon.oji", "다음화에 계속"],
  "static_panels": [1],
  "skip_panels": [12]
}
```

## Audio Patterns

### 페이드인/아웃 볼륨 (TTS 오디오에 적용 권장)
```tsx
<Audio
  src={staticFile(`audio/panel_${id}.mp3`)}
  volume={(f) => {
    const MAX = 0.9;
    const fadeIn  = interpolate(f, [0, 3], [0, MAX],   { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(f, [durationInFrames - 3, durationInFrames], [MAX, 0], { extrapolateLeft: 'clamp' });
    return Math.min(fadeIn, fadeOut);
  }}
/>
```

### 투명 영상 렌더 (After Effects 연동용)
```bash
npx remotion render <PascalName>Comic out/<name>.mov \
  --codec prores \
  --prores-profile 4444 \
  --pixel-format yuva444p10le \
  --image-format png
```

## Error Handling

| 에러 | 원인 | 해결 |
|------|------|------|
| `[FONT] Skipped` 많음 | PSD 폰트가 allowed_fonts에 없음 | config.json에 폰트 추가 |
| `[PLACEHOLDER] No rasterized copy` | CSP 내보내기 옵션 문제 | "이미지 및 텍스트" 옵션으로 재내보내기 |
| TTS 401 | API 키 만료/잘못됨 | ELEVENLABS_API_KEY 확인 |
| Render hangs | delayRender 미해제 | 해당 없음 (v2는 정적 데이터) |

## IMPORTANT

- v1 스크립트(`generate_remotion_component.py`, `generate_tts.py`, `extract_text_layers.py`) 사용 금지
- 항상 v2 스크립트(`*_v2.py`) 사용
- 경로는 반드시 `public/projects/<name>/` 형태

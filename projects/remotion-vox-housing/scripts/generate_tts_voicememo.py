#!/usr/bin/env python3
"""
VoiceMemoExplainer TTS Generator (6 scenes)
Generates Korean male narration audio using ElevenLabs API.
Output: public/audio/voice-memo/scene_XX_name.mp3
"""

import requests
import json
import time
import subprocess
import sys
from pathlib import Path

# === Configuration ===
API_KEY = "sk_63aae356a70f86f1f05aa6e558356f9d72c3b46d4271f1ee"
VOICE_ID = "20lTQVuFf1dqsdJ85RcE"  # Korean male, informative tone
MODEL_ID = "eleven_multilingual_v2"
TTS_URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = PROJECT_ROOT / "public" / "audio" / "voice-memo"
TIMING_PATH = PROJECT_ROOT / "scripts" / "voicememo_timing.json"

VOICE_SETTINGS = {
    "stability": 0.5,
    "similarity_boost": 0.75,
    "style": 0.0,
    "use_speaker_boost": True,
}

# === Narration Script (6 scenes, ~70-85s total) ===
SCENES = [
    {
        "id": "hook",
        "filename": "scene_01_hook.mp3",
        "target_seconds": 8,
        "text": (
            "회의 끝나고 녹음 파일 다시 듣고, 메모 정리하고, 일정 따로 등록하고. "
            "이 반복 작업, 자동으로 처리할 수 있습니다. "
            "녹음 한 번이면 요약부터 일정 등록까지, 전부 알아서 해주는 시스템을 소개합니다."
        ),
    },
    {
        "id": "flow",
        "filename": "scene_02_flow.mp3",
        "target_seconds": 15,
        "text": (
            "전체 흐름은 이렇습니다. "
            "안드로이드 폰에서 녹음하면 자동으로 구글 드라이브에 업로드됩니다. "
            "구글 앱스 스크립트가 새 파일을 감지하면, "
            "제미나이 에이아이에게 음성을 텍스트로 변환해달라고 요청합니다. "
            "변환된 텍스트에서 요약, 할 일, 일정을 자동으로 추출하고, "
            "구글 캘린더와 텔레그램으로 결과를 보내줍니다."
        ),
    },
    {
        "id": "actions",
        "filename": "scene_03_actions.mp3",
        "target_seconds": 12,
        "text": (
            "자동으로 처리되는 결과물은 세 가지입니다. "
            "첫째, 일정이 감지되면 구글 캘린더에 자동 등록됩니다. "
            "둘째, 요약 결과와 할 일 목록이 텔레그램으로 알림이 옵니다. "
            "셋째, 처리가 끝난 파일은 완료 폴더로 자동 이동됩니다."
        ),
    },
    {
        "id": "tech",
        "filename": "scene_04_tech.mp3",
        "target_seconds": 12,
        "text": (
            "구글 앱스 스크립트에는 메모리 256메가바이트, 실행 시간 6분이라는 제한이 있습니다. "
            "긴 녹음 파일은 한 번에 처리할 수 없죠. "
            "그래서 청크 업로드와 2단계 파이프라인을 적용했습니다. "
            "파일을 작은 조각으로 나눠 업로드하고, "
            "변환과 분석을 분리해서 제한 안에서 안정적으로 처리합니다."
        ),
    },
    {
        "id": "cost",
        "filename": "scene_05_cost.mp3",
        "target_seconds": 10,
        "text": (
            "비용은 월 3달러 이하입니다. "
            "구글 앱스 스크립트는 무료, 제미나이 에이아이는 무료 티어로 충분하고, "
            "텔레그램 봇도 무료입니다. "
            "설정도 간단합니다. 제미나이 에이피아이 키, 텔레그램 봇 토큰, "
            "구글 앱스 스크립트 배포. 이 세 가지면 끝입니다."
        ),
    },
    {
        "id": "outro",
        "filename": "scene_06_outro.mp3",
        "target_seconds": 7,
        "text": (
            "녹음 한 번이면, 나머지는 전부 자동. "
            "반복 작업에서 해방되고 싶다면, 지금 바로 만들어보세요."
        ),
    },
]


def generate_tts(text: str, output_path: Path) -> bool:
    """Generate TTS audio via ElevenLabs API and save to output_path."""
    headers = {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
    }
    payload = {
        "text": text,
        "model_id": MODEL_ID,
        "voice_settings": VOICE_SETTINGS,
    }

    try:
        resp = requests.post(TTS_URL, headers=headers, json=payload, timeout=60)
        if resp.status_code == 200:
            output_path.write_bytes(resp.content)
            return True
        else:
            print(f"  ERROR: HTTP {resp.status_code} - {resp.text[:300]}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"  ERROR: {e}")
        return False


def get_audio_duration(filepath: Path) -> float:
    """Get audio duration in seconds using ffprobe."""
    try:
        result = subprocess.run(
            [
                "ffprobe",
                "-v", "quiet",
                "-print_format", "json",
                "-show_format",
                str(filepath),
            ],
            capture_output=True,
            text=True,
        )
        data = json.loads(result.stdout)
        return float(data["format"]["duration"])
    except Exception as e:
        print(f"  WARNING: ffprobe failed for {filepath}: {e}")
        return 0.0


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    print("=" * 60)
    print("VoiceMemoExplainer TTS Generator (6 scenes)")
    print(f"Voice: {VOICE_ID}")
    print(f"Model: {MODEL_ID}")
    print(f"Output: {OUTPUT_DIR}")
    print("=" * 60)
    print()

    results = []
    success_count = 0
    fail_count = 0

    for i, scene in enumerate(SCENES, 1):
        output_path = OUTPUT_DIR / scene["filename"]
        print(f"[{i}/6] Generating {scene['filename']}...")
        print(f"       Text: {scene['text'][:60]}...")

        ok = generate_tts(scene["text"], output_path)
        if ok:
            success_count += 1
            size_kb = output_path.stat().st_size / 1024
            print(f"       OK ({size_kb:.1f} KB)")
        else:
            fail_count += 1
            print(f"       FAILED")

        results.append({"scene": scene, "ok": ok, "path": output_path})

        # Rate limit
        if i < len(SCENES):
            time.sleep(0.5)

    print()
    print(f"Generation complete: {success_count} OK, {fail_count} FAILED")
    print()

    # === Get durations ===
    print("=" * 60)
    print("Audio Durations")
    print("=" * 60)
    print()
    print(f"{'Scene':>5} | {'ID':<12} | {'Duration':>10} | {'Frames@30fps':>12} | {'Target':>6} | {'Size':>8}")
    print("-" * 72)

    timing_data = {"scenes": [], "totalDurationMs": 0, "totalFrames": 0}
    total_duration = 0.0
    total_size = 0

    for i, r in enumerate(results, 1):
        scene = r["scene"]
        if r["ok"]:
            dur = get_audio_duration(r["path"])
            frames = round(dur * 30)
            size_bytes = r["path"].stat().st_size
            size_kb = size_bytes / 1024
            total_duration += dur
            total_size += size_bytes
            print(
                f"{i:>5} | {scene['id']:<12} | {dur:>8.2f}s | {frames:>12} | {scene['target_seconds']:>5}s | {size_kb:>6.1f}KB"
            )
            timing_data["scenes"].append({
                "id": scene["id"],
                "audioFile": scene["filename"],
                "durationMs": round(dur * 1000),
                "durationSeconds": round(dur, 2),
                "frames": frames,
                "targetSeconds": scene["target_seconds"],
                "text": scene["text"],
            })
        else:
            print(f"{i:>5} | {scene['id']:<12} | {'FAILED':>10} | {'N/A':>12} | {scene['target_seconds']:>5}s | {'N/A':>8}")

    print("-" * 72)
    total_frames = round(total_duration * 30)
    total_size_kb = total_size / 1024
    print(f"{'TOTAL':>5} | {'':12} | {total_duration:>8.2f}s | {total_frames:>12} | {'':>6} | {total_size_kb:>6.1f}KB")
    print()

    timing_data["totalDurationMs"] = round(total_duration * 1000)
    timing_data["totalFrames"] = total_frames

    # === Save timing JSON ===
    TIMING_PATH.write_text(json.dumps(timing_data, ensure_ascii=False, indent=2))
    print(f"Timing data saved to: {TIMING_PATH}")
    print()


if __name__ == "__main__":
    main()

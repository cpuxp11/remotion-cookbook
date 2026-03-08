#!/usr/bin/env python3
"""
NotebookLMVox TTS Generator v2 (6 scenes)
Generates Korean male narration audio using ElevenLabs API.
Output: public/audio/nlm-v2/scene_XX_name.mp3
"""

import requests
import json
import time
import subprocess
import sys
from pathlib import Path

# === Configuration ===
API_KEY = "sk_63aae356a70f86f1f05aa6e558356f9d72c3b46d4271f1ee"
VOICE_ID = "fHzGR8qcnsDR2uaj9r16"  # Hojin Lim - Korean male, 30s, professional
MODEL_ID = "eleven_multilingual_v2"
TTS_URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = PROJECT_ROOT / "public" / "audio" / "nlm-v2"
TIMING_PATH = PROJECT_ROOT / "scripts" / "nlm_timing_v2.json"

VOICE_SETTINGS = {
    "stability": 0.5,
    "similarity_boost": 0.75,
    "style": 0.0,
    "use_speaker_boost": True,
}

# === Narration Script (6 scenes, trimmed from 12) ===
SCENES = [
    {
        "id": "hook",
        "filename": "scene_01_hook.mp3",
        "target_seconds": 5,
        "text": (
            "자료조사 하다가 파일 난장판 된 적 있죠? "
            "피디에프, 뉴스, 유튜브... 여기저기 흩어진 자료, "
            "AI 툴 하나로 정리할 수 있습니다."
        ),
    },
    {
        "id": "whatisnlm",
        "filename": "scene_02_whatisnlm.mp3",
        "target_seconds": 12,
        "text": (
            "노트북엘엠은 구글이 만든 무료 AI 도구입니다. "
            "챗지피티랑 뭐가 다르냐면요, "
            "챗지피티는 인터넷 전체를 학습해서 가끔 거짓말을 합니다. "
            "반면 노트북엘엠은 내가 올린 자료만 읽고 답변하기 때문에 "
            "환각이 거의 없고, 출처까지 정확히 표시해줍니다."
        ),
    },
    {
        "id": "setup",
        "filename": "scene_03_setup.mp3",
        "target_seconds": 8,
        "text": (
            "사용법은 간단합니다. "
            "첫째, 노트북엘엠 점 구글 점 컴에 접속. "
            "둘째, 새 노트북 만들기. "
            "셋째, 피디에프나 유튜브 링크, 구글독스 같은 자료를 올리면 끝입니다."
        ),
    },
    {
        "id": "askai",
        "filename": "scene_04_askai.mp3",
        "target_seconds": 10,
        "text": (
            "자료를 올렸으면 바로 질문하세요. "
            "예를 들어, 이 회사 인재상 정리해줘 라고 물으면, "
            "AI가 내 자료 기반으로 답변을 만들어줍니다. "
            "답변 옆 번호를 클릭하면 원문 위치까지 바로 확인할 수 있습니다."
        ),
    },
    {
        "id": "prompt",
        "filename": "scene_05_prompt.mp3",
        "target_seconds": 8,
        "text": (
            "더 좋은 답변을 받고 싶다면 프롬프트가 중요합니다. "
            "십년차 전문가 입장에서 핵심 키워드와 사업 내용을 뽑아줘, "
            "이렇게 구체적으로 요청하면 "
            "면접 준비에 바로 쓸 수 있는 답변이 나옵니다."
        ),
    },
    {
        "id": "outro",
        "filename": "scene_06_outro.mp3",
        "target_seconds": 5,
        "text": (
            "무료, 정확, 출처 표시까지. "
            "노트북엘엠으로 취업 준비 시간을 반으로 줄여보세요."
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
    print("NotebookLMVox TTS Generator v2 (6 scenes)")
    print(f"Voice: Hojin Lim ({VOICE_ID})")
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

        # Rate limit: small delay between requests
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

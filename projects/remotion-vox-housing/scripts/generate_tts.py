#!/usr/bin/env python3
"""
NotebookLMVox TTS Generator
Generates Korean narration audio for 12 scenes using ElevenLabs API.
Output: public/audio/nlm/scene_XX_name.mp3
"""

import requests
import json
import time
import subprocess
import sys
from pathlib import Path

# === Configuration ===
API_KEY = "sk_63aae356a70f86f1f05aa6e558356f9d72c3b46d4271f1ee"
VOICE_ID = "8jHHF8rMqMlg8if2mOUe"  # Han Aim - Korean female, conversational
MODEL_ID = "eleven_multilingual_v2"
TTS_URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_DIR = PROJECT_ROOT / "public" / "audio" / "nlm"
TIMING_PATH = PROJECT_ROOT / "scripts" / "nlm_timing.json"

VOICE_SETTINGS = {
    "stability": 0.5,
    "similarity_boost": 0.75,
    "style": 0.0,
    "use_speaker_boost": True,
}

# === Narration Script (12 scenes) ===
SCENES = [
    {
        "id": "hook",
        "filename": "scene_01_hook.mp3",
        "target_seconds": 7,
        "text": (
            "자소서 쓰려고 회사 자료를 찾다 보면, "
            "피디에프, 뉴스, 유튜브 전부 뒤죽박죽 되잖아요? "
            "이걸 한 곳에서 정리해주는 무료 AI 툴이 있습니다."
        ),
    },
    {
        "id": "chapter1",
        "filename": "scene_02_chapter1.mp3",
        "target_seconds": 3,
        "text": "첫 번째, 노트북엘엠이란 무엇인가.",
    },
    {
        "id": "what_is_nlm",
        "filename": "scene_03_what_is_nlm.mp3",
        "target_seconds": 9,
        "text": (
            "챗지피티는 인터넷 전체를 학습해서 가끔 거짓말을 합니다. "
            "하지만 노트북엘엠은 내가 올린 자료 안에서만 답변하기 때문에, "
            "출처가 정확하고 거짓말이 거의 없어요."
        ),
    },
    {
        "id": "chapter2",
        "filename": "scene_04_chapter2.mp3",
        "target_seconds": 3,
        "text": "두 번째, 시작하는 방법.",
    },
    {
        "id": "setup_steps",
        "filename": "scene_05_setup_steps.mp3",
        "target_seconds": 8,
        "text": (
            "사용법은 간단합니다. "
            "첫째, 노트북엘엠 사이트에 접속해서 구글 로그인. "
            "둘째, 새 노트북 만들기. "
            "셋째, 자료를 업로드하면 끝입니다."
        ),
    },
    {
        "id": "source_types",
        "filename": "scene_06_source_types.mp3",
        "target_seconds": 8,
        "text": (
            "업로드할 수 있는 자료는 여섯 가지입니다. "
            "구글 독스, 피디에프, 텍스트 파일, 오디오, "
            "유튜브 링크, 그리고 구글 드라이브 연동까지 가능해요."
        ),
    },
    {
        "id": "chapter3",
        "filename": "scene_07_chapter3.mp3",
        "target_seconds": 3,
        "text": "세 번째, AI에게 질문하기.",
    },
    {
        "id": "ask_ai",
        "filename": "scene_08_ask_ai.mp3",
        "target_seconds": 9,
        "text": (
            "자료를 올린 후, 원하는 질문을 하면 됩니다. "
            "예를 들어, 이 회사 인재상이 뭐야? 라고 물으면, "
            "내 자료를 기반으로 답변해주고, "
            "출처 번호를 클릭하면 원문도 바로 확인할 수 있어요."
        ),
    },
    {
        "id": "chapter4",
        "filename": "scene_09_chapter4.mp3",
        "target_seconds": 3,
        "text": "네 번째, 자소서 꿀팁.",
    },
    {
        "id": "prompt_tip",
        "filename": "scene_10_prompt_tip.mp3",
        "target_seconds": 9,
        "text": (
            "어떤 질문을 해야 할지 모르겠다면, AI에게 역으로 물어보세요. "
            "십년차 전문가 입장에서 놓쳐서는 안 될 키워드를 뽑아달라고 하면, "
            "핵심 키워드, 사업 내용, 답변 방향까지 알려줍니다."
        ),
    },
    {
        "id": "deep_research",
        "filename": "scene_11_deep_research.mp3",
        "target_seconds": 8,
        "text": (
            "자료를 직접 찾기 귀찮다면, 딥 리서치 기능을 활용하세요. "
            "빠른 검색과 심층 분석 두 가지 모드가 있고, "
            "원하는 자료만 체크해서 학습시킬 수 있습니다."
        ),
    },
    {
        "id": "outro",
        "filename": "scene_12_outro.mp3",
        "target_seconds": 7,
        "text": (
            "노트북엘엠은 무료이고, 내 자료 기반이라 정확하며, "
            "출처까지 자동으로 보여줍니다. "
            "지금 바로 시작해보세요."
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
            print(f"  ERROR: HTTP {resp.status_code} - {resp.text[:200]}")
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
        # Fallback: estimate from file size (rough: ~16kbps for mp3)
        return 0.0


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    print("=" * 60)
    print("NotebookLMVox TTS Generator")
    print(f"Voice: Han Aim ({VOICE_ID})")
    print(f"Model: {MODEL_ID}")
    print(f"Output: {OUTPUT_DIR}")
    print("=" * 60)
    print()

    results = []
    success_count = 0
    fail_count = 0

    for i, scene in enumerate(SCENES, 1):
        output_path = OUTPUT_DIR / scene["filename"]
        print(f"[{i:2d}/12] Generating {scene['filename']}...")
        print(f"        Text: {scene['text'][:60]}...")

        ok = generate_tts(scene["text"], output_path)
        if ok:
            success_count += 1
            size_kb = output_path.stat().st_size / 1024
            print(f"        OK ({size_kb:.1f} KB)")
        else:
            fail_count += 1
            print(f"        FAILED")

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
    print(f"{'Scene':>5} | {'ID':<16} | {'Duration':>10} | {'Frames (30fps)':>14} | {'Target':>6}")
    print("-" * 70)

    timing_data = {"scenes": []}
    total_duration = 0.0

    for i, r in enumerate(results, 1):
        scene = r["scene"]
        if r["ok"]:
            dur = get_audio_duration(r["path"])
            frames = round(dur * 30)
            total_duration += dur
            print(
                f"{i:>5} | {scene['id']:<16} | {dur:>8.2f}s | {frames:>14} | {scene['target_seconds']:>5}s"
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
            print(f"{i:>5} | {scene['id']:<16} | {'FAILED':>10} | {'N/A':>14} | {scene['target_seconds']:>5}s")

    print("-" * 70)
    total_frames = round(total_duration * 30)
    print(f"{'TOTAL':>5} | {'':16} | {total_duration:>8.2f}s | {total_frames:>14} |")
    print()

    # === Save timing JSON ===
    TIMING_PATH.write_text(json.dumps(timing_data, ensure_ascii=False, indent=2))
    print(f"Timing data saved to: {TIMING_PATH}")
    print()


if __name__ == "__main__":
    main()

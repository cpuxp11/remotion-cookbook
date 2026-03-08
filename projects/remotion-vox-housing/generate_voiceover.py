#!/usr/bin/env python3
"""
HOC Hackathon 2026 - ElevenLabs Adam 목소리 나레이션 생성
그 후 ffmpeg로 영상 + 음성 합성
"""

import os
import requests
import subprocess
import sys

# ── 설정 ─────────────────────────────────────────────────────────────────────
ELEVENLABS_API_KEY = "sk_63aae356a70f86f1f05aa6e558356f9d72c3b46d4271f1ee"
ADAM_VOICE_ID = "pNInz6obpgDQGcFmaJgB"  # ElevenLabs Adam (English/Korean)

# 씬 타이밍 (20초 = 600f @ 30fps)
# Scene 1: 0~5s  - Terminal: $ join --hackathon 2026
# Scene 2: 5~10s - Energy:  70명 카운터
# Scene 3: 10~14s- Identity: HOC 카드
# Scene 4: 14~20s- Pixel:   HIGH OUTPUT CLUB 빌드

NARRATION_TEXT = """오늘, 70명이 모였습니다.

생각을 행동으로. 행동을 결과로.

High Output Club, 해커톤 2026.

결국 해내는 사람들."""

OUTPUT_AUDIO = "public/audio/hoc_hackathon_vo.mp3"
VIDEO_INPUT  = "out/HOCHackathonTerminal2026.mp4"
VIDEO_OUTPUT = "out/HOCHackathonTerminal2026_with_voice.mp4"

# ── 1. TTS 생성 ───────────────────────────────────────────────────────────────
def generate_tts():
    os.makedirs("public/audio", exist_ok=True)
    print("🎙️  ElevenLabs Adam TTS 생성 중...")

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{ADAM_VOICE_ID}"
    headers = {
        "xi-api-key": ELEVENLABS_API_KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg",
    }
    payload = {
        "text": NARRATION_TEXT,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.55,
            "similarity_boost": 0.75,
            "style": 0.2,
            "use_speaker_boost": True,
        },
    }

    resp = requests.post(url, headers=headers, json=payload)
    if resp.status_code != 200:
        print(f"❌ TTS 에러: {resp.status_code} - {resp.text}")
        sys.exit(1)

    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(resp.content)
    print(f"✅ 오디오 저장: {OUTPUT_AUDIO}")

# ── 2. 영상 렌더 ──────────────────────────────────────────────────────────────
def render_video():
    if os.path.exists(VIDEO_INPUT):
        print(f"⚡ 이미 렌더된 영상 발견: {VIDEO_INPUT}")
        return

    print("🎬 HOCHackathonTerminal2026 렌더 시작 (약 2~3분)...")
    result = subprocess.run(
        ["npx", "remotion", "render", "HOCHackathonTerminal2026",
         VIDEO_INPUT, "--concurrency=4"],
        capture_output=False,
    )
    if result.returncode != 0:
        print("❌ 렌더 실패")
        sys.exit(1)
    print(f"✅ 렌더 완료: {VIDEO_INPUT}")

# ── 3. 영상 + 음성 합성 ───────────────────────────────────────────────────────
def merge_audio_video():
    print("🔀 ffmpeg 합성 중...")

    # 음성 길이에 맞게 패딩 or 영상 길이로 자르기
    # -shortest: 둘 중 짧은 것에 맞춤
    cmd = [
        "ffmpeg", "-y",
        "-i", VIDEO_INPUT,
        "-i", OUTPUT_AUDIO,
        "-map", "0:v",        # 영상 스트림
        "-map", "1:a",        # 음성 스트림
        "-c:v", "copy",       # 영상 재인코딩 없이
        "-c:a", "aac",        # 오디오 AAC 인코딩
        "-b:a", "192k",
        "-shortest",          # 영상/음성 중 짧은 쪽에 맞춤
        VIDEO_OUTPUT,
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"❌ ffmpeg 에러:\n{result.stderr}")
        sys.exit(1)

    print(f"✅ 합성 완료: {VIDEO_OUTPUT}")
    # Finder로 열기
    subprocess.run(["open", "-R", VIDEO_OUTPUT])

# ── 메인 ──────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("=" * 50)
    print("🚀 HOC Hackathon 2026 - Voice Over Pipeline")
    print("=" * 50)
    print(f"\n📝 나레이션:\n{NARRATION_TEXT}\n")

    generate_tts()
    render_video()
    merge_audio_video()

    print("\n🎉 완료! Finder에서 확인하세요.")

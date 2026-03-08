#!/usr/bin/env python3
"""
TTS Generation v2 - Generate audio from project.json
Reads project.json, generates TTS for each bubble, updates project.json in-place.

Usage:
  python generate_tts_v2.py <project.json> [--voice-id ID] [--speed SPEED]

Requires: requests, mutagen
Environment: ELEVENLABS_API_KEY
"""

import argparse
import json
import os
import re
from pathlib import Path

import requests
from mutagen.mp3 import MP3

# ── ElevenLabs API ──────────────────────────────────────────────────────────

BASE_URL = "https://api.elevenlabs.io/v1"

VOICES = {
    "adam": "pNInz6obpgDQGcFmaJgB",
    "merong": "pwk2TMGzY58kb0IaTyxV",
    "byungchan": "20lTQVuFf1dqsdJ85RcE",
}


def clean_text_for_tts(text: str) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    text = text.replace("ㅎㅎ", "하하")
    return text


def generate_tts(text: str, voice_id: str, output_path: Path, api_key: str, speed: float) -> float:
    response = requests.post(
        f"{BASE_URL}/text-to-speech/{voice_id}",
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
        },
        json={
            "text": text,
            "model_id": "eleven_multilingual_v2",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75,
                "speed": speed,
            },
        },
    )

    if response.status_code == 200:
        output_path.parent.mkdir(parents=True, exist_ok=True)
        with open(output_path, "wb") as f:
            f.write(response.content)

        audio = MP3(output_path)
        duration = audio.info.length
        print(f"  [OK] {output_path.name} ({duration:.2f}s)")
        return duration
    else:
        print(f"  [ERR] TTS failed ({response.status_code}): {response.text[:100]}")
        return 2.0


# ── Main ────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="TTS Generation v2")
    parser.add_argument("project_json", help="Path to project.json")
    parser.add_argument("--voice-id", default=None, help="ElevenLabs voice ID")
    parser.add_argument("--speed", type=float, default=1.2, help="TTS speed (default: 1.2)")
    args = parser.parse_args()

    api_key = os.getenv("ELEVENLABS_API_KEY")
    if not api_key:
        print("Error: ELEVENLABS_API_KEY environment variable not set")
        return

    project_json_path = Path(args.project_json).resolve()
    if not project_json_path.exists():
        print(f"Error: {project_json_path} does not exist")
        return

    with open(project_json_path, "r", encoding="utf-8") as f:
        project = json.load(f)

    project_dir = project_json_path.parent
    audio_dir = project_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    voice_id = args.voice_id or VOICES["adam"]

    print(f"Project: {project['project']}")
    print(f"Voice:   {voice_id}")
    print(f"Speed:   {args.speed}")
    print(f"Output:  {audio_dir}\n")

    generated = 0
    skipped = 0

    for panel in project["panels"]:
        panel_id = panel["panel_id"]

        if panel.get("is_skipped", False):
            print(f"Panel {panel_id}: SKIPPED")
            continue

        print(f"Panel {panel_id}:")

        for bubble in panel.get("bubbles", []):
            # Skip if audio already exists (idempotent)
            if bubble.get("audio") and bubble.get("audio_duration"):
                audio_path = project_dir / bubble["audio"]
                if audio_path.exists():
                    print(f"  [SKIP] bubble_{bubble['id']:03d} already has audio")
                    skipped += 1
                    continue

            text = clean_text_for_tts(bubble["text"])
            if not text:
                continue

            audio_filename = f"{panel_id}_{bubble['id']:03d}.mp3"
            audio_path = audio_dir / audio_filename

            duration = generate_tts(text, voice_id, audio_path, api_key, args.speed)

            # Update project.json data in-place
            bubble["audio"] = f"audio/{audio_filename}"
            bubble["audio_duration"] = round(duration, 3)
            generated += 1

    # Write updated project.json
    with open(project_json_path, "w", encoding="utf-8") as f:
        json.dump(project, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"Done!")
    print(f"  Generated: {generated}")
    print(f"  Skipped:   {skipped}")
    print(f"  Updated:   {project_json_path}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

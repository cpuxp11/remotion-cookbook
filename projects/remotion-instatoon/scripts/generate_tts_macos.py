#!/usr/bin/env python3
"""
TTS Generation using macOS built-in TTS
Generates audio from project.json using the built-in 'say' command.

Usage:
  python generate_tts_macos.py <project.json> [--voice VOICE] [--rate RATE]

Available Korean voices: Yuna, Suhyun
"""

import argparse
import json
import subprocess
import os
from pathlib import Path
from mutagen.mp3 import MP3
import tempfile


def clean_text_for_tts(text: str) -> str:
    """Clean text for better TTS pronunciation."""
    text = text.replace("ㅎㅎ", "하하")
    text = text.replace("!", ".")
    text = text.replace("?", ".")
    # Remove excessive punctuation
    text = text.replace("...", ".")
    return text.strip()


def generate_tts_macos(text: str, output_path: Path, voice: str = "Yuna", rate: int = 200) -> float:
    """Generate TTS using macOS built-in say command."""
    try:
        # Create temporary file for AIFF output
        with tempfile.NamedTemporaryFile(suffix=".aiff", delete=False) as temp_file:
            temp_aiff = temp_file.name

        # Generate speech to AIFF
        cmd = ["say", "-v", voice, "-r", str(rate), "-o", temp_aiff, text]
        result = subprocess.run(cmd, capture_output=True, text=True)

        if result.returncode != 0:
            print(f"  [ERR] TTS generation failed: {result.stderr}")
            return 2.0

        # Convert AIFF to MP3 using ffmpeg if available, otherwise keep as AIFF
        output_path.parent.mkdir(parents=True, exist_ok=True)

        if output_path.suffix.lower() == '.mp3':
            # Try to convert to MP3
            ffmpeg_cmd = ["ffmpeg", "-i", temp_aiff, "-acodec", "libmp3lame", "-ab", "128k", "-y", str(output_path)]
            ffmpeg_result = subprocess.run(ffmpeg_cmd, capture_output=True, text=True)

            if ffmpeg_result.returncode != 0:
                # Fallback: rename AIFF to output path with .aiff extension
                fallback_path = output_path.with_suffix('.aiff')
                os.rename(temp_aiff, str(fallback_path))
                print(f"  [WARN] FFmpeg not available, saved as: {fallback_path.name}")

                # Get duration using afinfo
                duration_cmd = ["afinfo", str(fallback_path)]
                duration_result = subprocess.run(duration_cmd, capture_output=True, text=True)

                if "estimated duration:" in duration_result.stdout:
                    duration_str = duration_result.stdout.split("estimated duration:")[1].split()[0]
                    try:
                        duration = float(duration_str)
                    except:
                        duration = 2.0
                else:
                    duration = 2.0

                return duration
            else:
                os.unlink(temp_aiff)
        else:
            # Keep as AIFF
            os.rename(temp_aiff, str(output_path))

        # Get audio duration
        try:
            if output_path.suffix.lower() == '.mp3':
                audio = MP3(output_path)
                duration = audio.info.length
            else:
                # Use afinfo for AIFF
                duration_cmd = ["afinfo", str(output_path)]
                duration_result = subprocess.run(duration_cmd, capture_output=True, text=True)

                if "estimated duration:" in duration_result.stdout:
                    duration_str = duration_result.stdout.split("estimated duration:")[1].split()[0]
                    duration = float(duration_str)
                else:
                    duration = 2.0
        except Exception as e:
            print(f"  [WARN] Could not get audio duration: {e}")
            duration = 2.0

        print(f"  [OK] {output_path.name} ({duration:.2f}s)")
        return duration

    except Exception as e:
        print(f"  [ERR] TTS generation failed: {e}")
        return 2.0
    finally:
        # Clean up temp file if it still exists
        if os.path.exists(temp_aiff):
            try:
                os.unlink(temp_aiff)
            except:
                pass


def main():
    parser = argparse.ArgumentParser(description="TTS Generation using macOS built-in TTS")
    parser.add_argument("project_json", help="Path to project.json")
    parser.add_argument("--voice", default="Yuna", help="Voice to use (default: Yuna)")
    parser.add_argument("--rate", type=int, default=200, help="Speech rate (default: 200)")
    args = parser.parse_args()

    project_json_path = Path(args.project_json).resolve()
    if not project_json_path.exists():
        print(f"Error: {project_json_path} does not exist")
        return

    with open(project_json_path, "r", encoding="utf-8") as f:
        project = json.load(f)

    project_dir = project_json_path.parent
    audio_dir = project_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    print(f"Project: {project['project']}")
    print(f"Voice:   {args.voice}")
    print(f"Rate:    {args.rate}")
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

            audio_filename = f"{panel_id}_{bubble['id']:03d}.aiff"
            audio_path = audio_dir / audio_filename

            duration = generate_tts_macos(text, audio_path, args.voice, args.rate)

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
#!/usr/bin/env python3
"""
공시 포기 TTS 생성
ElevenLabs API 사용
"""

import os
import json
import requests
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

ELEVENLABS_API_KEY = os.getenv('ELEVENLABS_API_KEY')
VOICE_ID = "pFZP5JQG7iQjIQuC4Bku"  # Korean female voice (Lily)

# TTS 제외할 패턴
EXCLUDE_PATTERNS = [
    "썸네일", "털", "썩", "합격", "면접덜덜", "쓰러진눈오지",
    "다음화에 계속", "*실제 면접에서", "3년간 취준생 그게 제 직업",
    "공시 재도전", "공시 포기"  # 짧은 라벨들
]

def should_generate_tts(name: str) -> bool:
    """TTS 생성 여부 확인"""
    # 너무 짧은 텍스트 제외
    if len(name) < 8:
        return False

    for pattern in EXCLUDE_PATTERNS:
        if pattern in name:
            return False
    return True

def generate_tts(text: str, output_path: Path) -> float:
    """ElevenLabs TTS 생성"""
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

    headers = {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY
    }

    data = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75
        }
    }

    response = requests.post(url, json=data, headers=headers)

    if response.status_code == 200:
        with open(output_path, 'wb') as f:
            f.write(response.content)

        # MP3 길이 계산 (대략적)
        from mutagen.mp3 import MP3
        audio = MP3(output_path)
        return audio.info.length
    else:
        print(f"❌ TTS 실패: {response.status_code} - {response.text}")
        return 0


def main():
    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # 데이터 로드
    summary_path = project_root / "public" / "psd_layers_gongsi" / "panels_summary.json"
    with open(summary_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # 출력 디렉토리
    output_dir = project_root / "public" / "audio_gongsi"
    output_dir.mkdir(parents=True, exist_ok=True)

    timing_data = {"panels": []}

    for panel in data['panels']:
        panel_timing = {
            "panel": panel['panel'],
            "bubbles": []
        }

        for bubble in panel['bubbles']:
            name = bubble['name']

            if not should_generate_tts(name):
                print(f"⏭️ 스킵: {name[:30]}...")
                continue

            # 파일명 생성
            audio_filename = f"{panel['panel']}_{bubble['id']}.mp3"
            audio_path = output_dir / audio_filename

            print(f"🎤 생성 중: {name[:40]}...")

            duration = generate_tts(name, audio_path)

            if duration > 0:
                bubble_timing = {
                    "id": bubble['id'],
                    "text": name,
                    "audio_file": audio_filename,
                    "duration_seconds": round(duration, 2),
                    "duration_frames": int(duration * 30)  # 30fps
                }
                panel_timing["bubbles"].append(bubble_timing)
                print(f"   ✅ {duration:.2f}초")

        timing_data["panels"].append(panel_timing)

    # 타이밍 데이터 저장
    timing_path = output_dir / "timing.json"
    with open(timing_path, 'w', encoding='utf-8') as f:
        json.dump(timing_data, f, ensure_ascii=False, indent=2)

    total_bubbles = sum(len(p['bubbles']) for p in timing_data['panels'])
    print(f"\n🎉 완료! {total_bubbles}개 TTS 생성됨")
    print(f"출력: {output_dir}")


if __name__ == "__main__":
    main()

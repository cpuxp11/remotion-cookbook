#!/usr/bin/env python3
"""
ElevenLabs TTS 생성 스크립트
말풍선 텍스트를 음성으로 변환하고 타이밍 메타데이터 생성
"""

import os
import json
import re
from pathlib import Path
from mutagen.mp3 import MP3
import requests

# ElevenLabs API 설정
API_KEY = os.getenv('ELEVENLABS_API_KEY', 'sk_63aae356a70f86f1f05aa6e558356f9d72c3b46d4271f1ee')
BASE_URL = "https://api.elevenlabs.io/v1"

# 음성 ID
VOICES = {
    "merong": "pwk2TMGzY58kb0IaTyxV",  # Merong_voice (미고미)
    "byungchan": "20lTQVuFf1dqsdJ85RcE",  # 최병찬 (눈오지)
    "adam": "pNInz6obpgDQGcFmaJgB",  # Adam - 샤갈 광고 목소리
}

# TTS 속도 설정
TTS_SPEED = 1.2

# 제외할 레이어 (워터마크, 시리즈 제목 등)
EXCLUDED_PATTERNS = [
    "@noon.oji",
    "3년간 취준생",
]


def clean_text_for_tts(text: str) -> str:
    """TTS용 텍스트 정리"""
    # 공백 정규화
    text = re.sub(r'\s+', ' ', text).strip()
    # 특수문자 정리
    text = text.replace('ㅎㅎ', '하하')
    return text


def get_voices():
    """사용 가능한 음성 목록 조회"""
    if not API_KEY:
        print("❌ ELEVENLABS_API_KEY 환경변수가 설정되지 않았습니다.")
        return []

    response = requests.get(
        f"{BASE_URL}/voices",
        headers={"xi-api-key": API_KEY}
    )

    if response.status_code == 200:
        voices = response.json().get('voices', [])
        print("\n📢 사용 가능한 음성:")
        for v in voices:
            print(f"  - {v['name']}: {v['voice_id']}")
        return voices
    else:
        print(f"❌ 음성 목록 조회 실패: {response.status_code}")
        return []


def generate_tts(text: str, voice_id: str, output_path: Path) -> float:
    """TTS 생성 및 음성 길이(초) 반환"""
    if not API_KEY:
        print(f"  ⚠️ API 키 없음 - 스킵: {text[:30]}...")
        return 2.0  # 기본값 2초

    response = requests.post(
        f"{BASE_URL}/text-to-speech/{voice_id}",
        headers={
            "xi-api-key": API_KEY,
            "Content-Type": "application/json",
        },
        json={
            "text": text,
            "model_id": "eleven_multilingual_v2",
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75,
                "speed": TTS_SPEED,
            }
        }
    )

    if response.status_code == 200:
        output_path.parent.mkdir(parents=True, exist_ok=True)
        with open(output_path, 'wb') as f:
            f.write(response.content)

        # 음성 길이 측정
        audio = MP3(output_path)
        duration = audio.info.length
        print(f"  ✅ 생성 완료: {output_path.name} ({duration:.2f}초)")
        return duration
    else:
        print(f"  ❌ TTS 생성 실패: {response.status_code} - {response.text[:100]}")
        return 2.0


def is_excluded(name: str) -> bool:
    """제외할 레이어인지 확인"""
    for pattern in EXCLUDED_PATTERNS:
        if pattern in name:
            return True
    return False


def main():
    import sys

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # 명령줄 인자로 프로젝트명 받기
    if len(sys.argv) > 1:
        project_name = sys.argv[1]
        audio_dir = project_root / "public" / f"audio_{project_name}"

        # 새 형식 우선 (text_layers), 없으면 구 형식 (detected_bubbles)
        new_format_path = project_root / "public" / f"text_layers_{project_name}" / "tts_script.json"
        old_format_path = project_root / "public" / f"detected_bubbles_{project_name}" / "detection_summary.json"

        if new_format_path.exists():
            summary_path = new_format_path
            use_new_format = True
            print(f"📂 입력 (NEW): {summary_path}")
        elif old_format_path.exists():
            summary_path = old_format_path
            use_new_format = False
            print(f"📂 입력 (OLD): {summary_path}")
        else:
            print(f"❌ 파일을 찾을 수 없습니다:")
            print(f"   - {new_format_path}")
            print(f"   - {old_format_path}")
            return
    else:
        # 기본값: 구버전 호환
        summary_path = project_root / "public" / "psd_layers" / "panels_summary.json"
        audio_dir = project_root / "public" / "audio"
        use_new_format = False
        print(f"📂 입력: {summary_path}")

    print(f"📂 출력: {audio_dir}")

    if not summary_path.exists():
        print(f"❌ 파일을 찾을 수 없습니다: {summary_path}")
        return

    with open(summary_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # 출력 디렉토리
    audio_dir.mkdir(parents=True, exist_ok=True)

    # 음성 목록 확인
    if API_KEY:
        voices = get_voices()
        # 커스텀 보이스 찾기
        for v in voices:
            name_lower = v['name'].lower()
            if 'merong' in name_lower:
                VOICES['merong'] = v['voice_id']
                print(f"✅ Merong voice 발견: {v['voice_id']}")
            elif '병찬' in v['name'] or 'byungchan' in name_lower:
                VOICES['byungchan'] = v['voice_id']
                print(f"✅ 병찬 voice 발견: {v['voice_id']}")

    # 기본 음성 ID - Adam 목소리 사용 (1.2x 속도)
    default_voice = VOICES['adam']

    # 타이밍 메타데이터
    timing_data = {
        "panels": []
    }

    print(f"\n{'='*60}")
    print(f"TTS 생성 시작")
    print(f"{'='*60}")

    for panel in data['panels']:
        # 새 형식: panel_id, 구 형식: panel
        panel_name = panel.get('panel', panel.get('panel_id', 'unknown'))
        print(f"\n📋 패널: {panel_name}")

        # 스킵/정적 패널 체크 (새 형식)
        if panel.get('is_skipped', False):
            print(f"  ⏭️ 스킵 패널")
            continue
        if panel.get('is_static', False):
            print(f"  📷 정적 패널 (썸네일) - TTS 스킵")
            continue

        panel_timing = {
            "panel": panel_name,
            "bubbles": []
        }

        if use_new_format:
            # 새 형식: dialogues 배열, text 필드 사용
            dialogues = panel.get('dialogues', [])
            # 이미 Y좌표로 정렬되어 있음
            items = [{'id': d['id'], 'text': d['text'], 'y': d.get('y', 0)} for d in dialogues]
        else:
            # 구 형식: extracted_layers/bubbles 배열, name 필드 사용
            layers = panel.get('extracted_layers', panel.get('bubbles', []))
            # 제외 조건: is_excluded 또는 display_only
            filtered = [b for b in layers if not is_excluded(b['name']) and not b.get('display_only', False)]
            filtered.sort(key=lambda b: b['y'])
            items = [{'id': b['id'], 'text': b['name'], 'y': b['y']} for b in filtered]

        for item in items:
            bubble_id = item['id']
            text = clean_text_for_tts(item['text'])

            if not text:
                continue

            # 음성 파일 경로
            audio_filename = f"{panel_name}_{bubble_id:02d}.mp3"
            audio_path = audio_dir / audio_filename

            # TTS 생성
            duration = generate_tts(text, default_voice, audio_path)

            panel_timing['bubbles'].append({
                "id": bubble_id,
                "text": text,
                "audio_file": audio_filename,
                "duration_seconds": duration,
                "duration_frames": int(duration * 30),  # 30fps 기준
            })

        timing_data['panels'].append(panel_timing)

    # 타이밍 메타데이터 저장
    timing_path = audio_dir / "timing.json"
    with open(timing_path, 'w', encoding='utf-8') as f:
        json.dump(timing_data, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"🎉 TTS 생성 완료!")
    print(f"   타이밍 파일: {timing_path}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

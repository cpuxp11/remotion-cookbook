#!/usr/bin/env python3
"""
PSD 텍스트 레이어 추출기 (OCR 없이)
- PSD 네이티브 텍스트 레이어에서 직접 추출
- 폰트 기반 필터링
- Y→X 좌표 정렬 (읽는 순서)
"""

import json
import re
from pathlib import Path
from psd_tools import PSDImage


# 기본 설정
DEFAULT_CONFIG = {
    "allowed_fonts": [
        "SeoulNamsanCL",
        "KoPubWorldDotumBold",
        "Cafe24Ssurround"
    ],
    "exclude_patterns": [
        "@noon.oji",
        "3년간 취준생 그게 제 직업",
        "다음화에 계속"
    ],
    "font_type_map": {
        "SeoulNamsanCL": "narration",
        "KoPubWorldDotumBold": "dialogue",
        "Cafe24Ssurround": "emphasis"
    },
    "static_panels": [1],
    "skip_panels": []
}


def load_config(psd_dir: Path) -> dict:
    """프로젝트 config.json 로드"""
    config_path = psd_dir / "config.json"
    if config_path.exists():
        print(f"📋 설정 파일 로드: {config_path}")
        with open(config_path, 'r', encoding='utf-8') as f:
            user_config = json.load(f)
            # 기본 설정과 병합
            merged = DEFAULT_CONFIG.copy()
            merged.update(user_config)
            return merged
    print("⚠️  config.json 없음 - 기본 설정 사용")
    return DEFAULT_CONFIG


def get_font_name(layer) -> str:
    """레이어에서 폰트명 추출"""
    try:
        if hasattr(layer, 'resource_dict') and layer.resource_dict:
            rd = layer.resource_dict
            if 'FontSet' in rd and rd['FontSet']:
                font_set = rd['FontSet']
                if len(font_set) > 0:
                    font_entry = font_set[0]
                    # Dict-like object에서 Name 추출
                    if hasattr(font_entry, 'get'):
                        font_name = font_entry.get('Name', '')
                    elif isinstance(font_entry, dict):
                        font_name = font_entry.get('Name', '')
                    else:
                        # 직접 접근 시도
                        font_name = font_entry['Name'] if 'Name' in font_entry else ''
                    # 따옴표 제거
                    return str(font_name).strip("'\"")
    except Exception as e:
        print(f"    [DEBUG] Font extraction error: {e}")
    return "Unknown"


def get_font_size(layer) -> float:
    """레이어에서 폰트 크기 추출"""
    try:
        if hasattr(layer, 'engine_dict') and layer.engine_dict:
            ed = layer.engine_dict
            if 'StyleRun' in ed and 'RunArray' in ed['StyleRun']:
                run_array = ed['StyleRun']['RunArray']
                if run_array:
                    style_data = run_array[0].get('StyleSheet', {}).get('StyleSheetData', {})
                    return style_data.get('FontSize', 0.0)
    except Exception:
        pass
    return 0.0


def should_exclude(text: str, config: dict) -> bool:
    """제외 패턴 체크 (정규식 지원)"""
    for pattern in config.get('exclude_patterns', []):
        # 정규식 패턴인지 확인 (^로 시작하거나 $로 끝나거나 \d 포함)
        if pattern.startswith('^') or pattern.endswith('$') or '\\d' in pattern:
            if re.match(pattern, text):
                return True
        else:
            # 단순 문자열 포함 체크
            if pattern in text:
                return True
    return False


def deduplicate_dialogues(dialogues: list) -> list:
    """
    같은 패널 내 중복 텍스트 제거
    - 완전 동일 텍스트: 첫 번째만 유지
    - 비슷한 텍스트 (90% 이상 유사): 경고 출력, 유지
    """
    if not dialogues:
        return dialogues

    seen_texts = set()
    deduplicated = []

    for d in dialogues:
        text = d['text'].strip()
        # 공백 정규화 (연속 공백 → 단일 공백)
        normalized = ' '.join(text.split())

        if normalized in seen_texts:
            print(f"  ⚠️ 중복 제거: {text[:40]}...")
            continue

        seen_texts.add(normalized)
        deduplicated.append(d)

    # 비슷한 텍스트 경고 (유지는 함)
    for i, d1 in enumerate(deduplicated):
        for j, d2 in enumerate(deduplicated):
            if i >= j:
                continue
            t1, t2 = d1['text'], d2['text']
            # 길이 비슷하고 (±20%) 대부분 문자가 같으면 경고
            if abs(len(t1) - len(t2)) < max(len(t1), len(t2)) * 0.2:
                common = sum(1 for a, b in zip(t1, t2) if a == b)
                similarity = common / max(len(t1), len(t2))
                if similarity > 0.7 and similarity < 1.0:
                    print(f"  ⚠️ 유사 텍스트 발견 (유지됨):")
                    print(f"     1: {t1[:40]}...")
                    print(f"     2: {t2[:40]}...")

    return deduplicated


def extract_text_layers(psd_path: Path, config: dict) -> dict:
    """PSD에서 텍스트 레이어 추출"""
    psd = PSDImage.open(psd_path)
    panel_name = psd_path.stem

    # 패널 번호 추출
    match = re.search(r'(\d+)$', panel_name.replace('.psd', ''))
    panel_num = int(match.group(1)) if match else 0

    print(f"\n{'='*60}")
    print(f"처리: {psd_path.name} (패널 {panel_num:03d})")
    print(f"{'='*60}")

    # 스킵/정적 패널 체크
    is_static = panel_num in config.get('static_panels', [])
    should_skip = panel_num in config.get('skip_panels', [])

    if should_skip:
        print(f"⏭️  스킵 패널")
        return {
            'panel': panel_name,
            'panel_num': panel_num,
            'width': psd.width,
            'height': psd.height,
            'is_static': False,
            'is_skipped': True,
            'dialogues': []
        }

    if is_static:
        print(f"📷 정적 패널 (썸네일)")

    allowed_fonts = config.get('allowed_fonts', [])
    font_type_map = config.get('font_type_map', {})

    dialogues = []

    for layer in psd.descendants():
        # 텍스트 레이어만
        if layer.kind != 'type':
            continue

        # visible 레이어만 (단, CSP "이미지 및 텍스트" 내보내기 시
        # 텍스트 레이어가 hidden 상태로 생성되므로 type 레이어는 예외)
        if not layer.visible and layer.kind != 'type':
            continue

        # 텍스트 내용
        text = layer.text.replace('\r', ' ').replace('\n', ' ').strip() if hasattr(layer, 'text') and layer.text else ""
        if not text:
            continue

        # 제외 패턴 체크
        if should_exclude(text, config):
            print(f"  ✗ 제외: {text[:40]}...")
            continue

        # 폰트 정보
        font_name = get_font_name(layer)
        font_size = get_font_size(layer)

        # 폰트 필터링
        font_allowed = any(allowed in font_name for allowed in allowed_fonts)
        if not font_allowed:
            print(f"  ✗ 폰트 제외 ({font_name}): {text[:30]}...")
            continue

        # 텍스트 타입 결정
        text_type = "other"
        for font_key, type_val in font_type_map.items():
            if font_key in font_name:
                text_type = type_val
                break

        dialogues.append({
            'text': text,
            'font': str(font_name),
            'font_size': float(font_size) if font_size else 0.0,
            'x': int(layer.left),
            'y': int(layer.top),
            'width': int(layer.width),
            'height': int(layer.height),
            'type': text_type
        })
        print(f"  ✓ [{text_type}] {text[:50]}...")

    # Y→X 좌표로 정렬 (읽는 순서)
    dialogues.sort(key=lambda d: (d['y'], d['x']))

    # 중복 제거
    original_count = len(dialogues)
    dialogues = deduplicate_dialogues(dialogues)
    if len(dialogues) < original_count:
        print(f"  📋 중복 제거: {original_count}개 → {len(dialogues)}개")

    # ID 부여
    for idx, d in enumerate(dialogues):
        d['id'] = idx

    print(f"\n✅ 추출된 대사: {len(dialogues)}개")

    return {
        'panel': panel_name,
        'panel_num': panel_num,
        'width': psd.width,
        'height': psd.height,
        'is_static': is_static,
        'is_skipped': False,
        'dialogues': dialogues
    }


def sanitize_filename(name: str) -> str:
    """파일명 정리"""
    sanitized = re.sub(r'[<>:"/\\|?*]', '_', name)
    sanitized = sanitized.replace(' ', '_')
    sanitized = re.sub(r'_+', '_', sanitized)
    return sanitized[:80]


def main():
    import sys

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # 명령줄 인자로 프로젝트 폴더 지정
    if len(sys.argv) > 1:
        project_name = sys.argv[1]
        psd_dir = project_root / project_name
        output_dir = project_root / "public" / f"text_layers_{project_name.replace('temp_psd_', '')}"
    else:
        print("사용법: python extract_text_layers.py temp_psd_<project_name>")
        return

    if not psd_dir.exists():
        print(f"❌ 폴더를 찾을 수 없습니다: {psd_dir}")
        return

    # 설정 로드
    config = load_config(psd_dir)

    # 출력 폴더 생성
    output_dir.mkdir(parents=True, exist_ok=True)
    panels_dir = output_dir / "panels"
    panels_dir.mkdir(exist_ok=True)

    # PSD 파일 처리
    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print("❌ PSD 파일을 찾을 수 없습니다")
        return

    print(f"발견된 PSD 파일: {len(psd_files)}개")

    all_panels = []
    total_dialogues = 0

    for psd_path in psd_files:
        try:
            result = extract_text_layers(psd_path, config)
            all_panels.append(result)

            # 패널별 JSON 저장
            panel_json_path = panels_dir / f"panel_{result['panel_num']:03d}.json"
            with open(panel_json_path, 'w', encoding='utf-8') as f:
                json.dump(result, f, ensure_ascii=False, indent=2)

            total_dialogues += len(result['dialogues'])

        except Exception as e:
            print(f"❌ 오류 ({psd_path.name}): {e}")
            import traceback
            traceback.print_exc()

    # TTS 스크립트 생성
    tts_script = {
        'project': project_name.replace('temp_psd_', ''),
        'total_panels': len(all_panels),
        'total_dialogues': total_dialogues,
        'panels': []
    }

    for panel in all_panels:
        tts_panel = {
            'panel_id': f"{panel['panel_num']:03d}",
            'is_static': panel.get('is_static', False),
            'is_skipped': panel.get('is_skipped', False),
            'dialogues': [
                {'id': d['id'], 'text': d['text'], 'type': d['type']}
                for d in panel['dialogues']
            ]
        }
        tts_script['panels'].append(tts_panel)

    # TTS 스크립트 저장
    tts_path = output_dir / "tts_script.json"
    with open(tts_path, 'w', encoding='utf-8') as f:
        json.dump(tts_script, f, ensure_ascii=False, indent=2)

    # 요약 저장
    summary = {
        'total_panels': len(all_panels),
        'total_dialogues': total_dialogues,
        'panels': all_panels
    }

    summary_path = output_dir / "extraction_summary.json"
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"🎉 완료!")
    print(f"   처리된 패널: {len(all_panels)}개")
    print(f"   추출된 대사: {total_dialogues}개")
    print(f"   출력 위치: {output_dir}")
    print(f"   TTS 스크립트: {tts_path}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

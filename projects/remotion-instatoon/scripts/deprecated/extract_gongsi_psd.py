#!/usr/bin/env python3
"""
공시 포기 PSD 레이어 추출
- 말풍선/대사 레이어 개별 추출 (테두리 포함됨)
- 배경 생성 (말풍선 레이어 제외하고 합성)
"""

import os
import json
import re
from pathlib import Path
from psd_tools import PSDImage
from PIL import Image

# 배경 레이어 패턴 (말풍선이 아닌 것들)
BACKGROUND_PATTERNS = [
    "용지", "이펙트", "색칠용", "배경용", "그림자용",
    "컷 2 복사", "펜선", "콘티선", "자선", "효과선",
    "레이어 1", "레이어 2", "펜선 백터", "인물", "캐릭터",
    "배경", "눈오지", "그림",
]

# 말풍선 레이어 패턴
BUBBLE_PATTERNS = [
    "@noon.oji", "썸네일", "3년간 취준생",
    # 실제 대사들 (8자 이상이면 말풍선으로 간주)
]

def is_bubble_layer(name: str) -> bool:
    """말풍선 레이어인지 확인"""
    if not name:
        return False

    # 패턴 매칭
    for pattern in BUBBLE_PATTERNS:
        if pattern in name:
            return True

    # 배경 패턴이면 말풍선 아님
    for pattern in BACKGROUND_PATTERNS:
        if pattern in name:
            return False

    # 8자 이상 텍스트는 말풍선으로 간주 (대사)
    if len(name) >= 8:
        return True

    return False

def sanitize_filename(name: str) -> str:
    """파일명 정리"""
    sanitized = re.sub(r'[<>:"/\\|?*]', '_', name)
    sanitized = sanitized.replace(' ', '_')
    sanitized = re.sub(r'_+', '_', sanitized)
    return sanitized[:80]

def extract_psd(psd_path: Path, output_dir: Path):
    """PSD 파일 추출"""
    psd = PSDImage.open(psd_path)
    panel_name = psd_path.stem.split('_')[-1]  # 001, 002 등
    panel_folder = f"gongsi_{panel_name}"

    panel_output = output_dir / panel_folder
    panel_output.mkdir(parents=True, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"처리: {psd_path.name}")
    print(f"크기: {psd.width}x{psd.height}")
    print(f"{'='*60}")

    bubbles = []
    bubble_layers = []  # 말풍선 레이어 저장 (배경 마스킹용)

    # 1. 모든 레이어 분석
    for idx, layer in enumerate(psd.descendants()):
        if not layer.visible:
            continue

        layer_name = layer.name or f"layer_{idx}"

        # 그룹은 스킵
        if layer.kind == 'group':
            continue

        # 픽셀 레이어만 처리
        if layer.kind != 'pixel':
            continue

        # 크기가 0인 레이어 스킵
        if layer.width == 0 or layer.height == 0:
            continue

        # 배경 레이어인지 확인
        if is_background_layer(layer_name):
            print(f"  [배경] {layer_name}")
            continue

        # 대사/나레이션 레이어 추출
        print(f"  [말풍선] {layer_name} ({layer.width}x{layer.height})")

        try:
            layer_img = layer.composite()
            if layer_img:
                safe_name = sanitize_filename(layer_name)
                layer_filename = f"{idx:02d}_{safe_name}.png"
                layer_path = panel_output / layer_filename
                layer_img.save(layer_path)

                bubble_info = {
                    'id': idx,
                    'name': layer_name,
                    'filename': layer_filename,
                    'x': layer.left,
                    'y': layer.top,
                    'width': layer.width,
                    'height': layer.height,
                    'is_thumbnail': '썸네일' in layer_name or ('취준생' in layer_name and '공시' in layer_name)
                }
                bubbles.append(bubble_info)
                bubble_layers.append((layer.left, layer.top, layer.width, layer.height))

        except Exception as e:
            print(f"    ⚠️ 추출 실패: {e}")

    # 2. 전체 이미지 저장
    full_composite = psd.composite()
    full_path = panel_output / "background_full.png"
    full_composite.save(full_path)
    print(f"✅ 전체 이미지: {full_path.name}")

    # 3. 배경 생성 (말풍선 영역 마스킹)
    bg_img = full_composite.copy()

    # 말풍선 영역을 주변 색상으로 채우기 (간단히 회색으로)
    # 실제로는 inpainting이 필요하지만, 일단 투명하게 처리
    for (x, y, w, h) in bubble_layers:
        # 약간의 패딩 추가
        pad = 5
        x1, y1 = max(0, x - pad), max(0, y - pad)
        x2, y2 = min(psd.width, x + w + pad), min(psd.height, y + h + pad)

        # 해당 영역을 투명하게 (또는 배경색으로)
        for px in range(x1, x2):
            for py in range(y1, y2):
                bg_img.putpixel((px, py), (128, 128, 128, 255))  # 회색으로 채우기

    bg_path = panel_output / "background_no_bubbles.png"
    bg_img.save(bg_path)
    print(f"✅ 배경 (말풍선 제외): {bg_path.name}")

    # 4. 메타데이터 저장
    # Y 좌표로 정렬 (위에서 아래 순서)
    bubbles.sort(key=lambda b: b['y'])

    metadata = {
        'panel': panel_folder,
        'width': psd.width,
        'height': psd.height,
        'bubbles': bubbles,
        'bubble_count': len(bubbles)
    }

    meta_path = panel_output / "metadata.json"
    with open(meta_path, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

    print(f"✅ 메타데이터: {len(bubbles)}개 말풍선")

    return metadata


def main():
    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    psd_dir = project_root / "temp_psd_gongsi"
    output_dir = project_root / "public" / "psd_layers_gongsi"
    output_dir.mkdir(parents=True, exist_ok=True)

    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print("❌ PSD 파일을 찾을 수 없습니다.")
        return

    print(f"발견된 PSD 파일: {len(psd_files)}개")

    all_panels = []

    for psd_path in psd_files:
        try:
            metadata = extract_psd(psd_path, output_dir)
            all_panels.append(metadata)
        except Exception as e:
            print(f"❌ 오류: {psd_path.name}: {e}")
            import traceback
            traceback.print_exc()

    # 요약 저장
    summary_path = output_dir / "panels_summary.json"
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump({
            'total_panels': len(all_panels),
            'panels': all_panels
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"🎉 완료! {len(all_panels)}개 패널 처리됨")
    print(f"출력: {output_dir}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

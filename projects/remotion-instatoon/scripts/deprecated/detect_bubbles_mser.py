#!/usr/bin/env python3
"""
MSER 기반 말풍선 검출 + PSD 레이어 매칭
- 합성 이미지에서 텍스트/말풍선 영역 검출
- 검출된 영역과 PSD 레이어 좌표 매칭
- 매칭된 레이어 추출 (워터마크, 배경 제외)
"""

import cv2
import numpy as np
from pathlib import Path
from psd_tools import PSDImage
from PIL import Image
import json
import re

# 제외할 레이어 패턴
EXCLUDE_PATTERNS = [
    "용지", "이펙트", "색칠용", "배경용", "그림자용",
    "컷", "펜선", "콘티선", "효과선", "자선",
    "레이어 1", "레이어 2", "@noon.oji",
    "눈오지", "캐릭터", "인물", "그림", "배경",
]


def is_excluded_layer(name: str) -> bool:
    """제외할 레이어인지 확인"""
    if not name:
        return True
    for pattern in EXCLUDE_PATTERNS:
        if pattern in name:
            return True
    return False


def detect_regions_mser(image_path: str, min_area: int = 5000, max_area: int = 500000) -> list:
    """MSER로 텍스트/말풍선 영역 검출"""
    img = cv2.imread(image_path)
    if img is None:
        return []

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    mser = cv2.MSER_create()
    mser.setMinArea(500)
    mser.setMaxArea(max_area)
    regions, _ = mser.detectRegions(gray)

    bboxes = []
    for region in regions:
        x, y, w, h = cv2.boundingRect(region)
        area = w * h
        if min_area < area < max_area:
            aspect = w / h if h > 0 else 0
            # 나레이션은 가로로 긴 경우가 많음 (aspect > 5)
            if 0.2 < aspect < 12:
                bboxes.append({'x': x, 'y': y, 'w': w, 'h': h, 'area': area})

    return merge_overlapping(bboxes)


def merge_overlapping(boxes: list, iou_thresh: float = 0.3) -> list:
    """겹치는 bbox 병합"""
    if not boxes:
        return []

    boxes = sorted(boxes, key=lambda b: b['area'], reverse=True)
    merged = []

    for box in boxes:
        is_duplicate = False
        for m in merged:
            x1 = max(box['x'], m['x'])
            y1 = max(box['y'], m['y'])
            x2 = min(box['x'] + box['w'], m['x'] + m['w'])
            y2 = min(box['y'] + box['h'], m['y'] + m['h'])

            if x2 > x1 and y2 > y1:
                inter = (x2 - x1) * (y2 - y1)
                union = box['area'] + m['area'] - inter
                if inter / union > iou_thresh:
                    is_duplicate = True
                    break

        if not is_duplicate:
            merged.append(box)

    return merged


def calc_overlap(layer, bubble) -> float:
    """레이어와 버블의 겹침 비율"""
    lx1, ly1 = layer.left, layer.top
    lx2, ly2 = lx1 + layer.width, ly1 + layer.height

    bx1, by1 = bubble['x'], bubble['y']
    bx2, by2 = bx1 + bubble['w'], by1 + bubble['h']

    ix1, iy1 = max(lx1, bx1), max(ly1, by1)
    ix2, iy2 = min(lx2, bx2), min(ly2, by2)

    if ix2 <= ix1 or iy2 <= iy1:
        return 0

    intersection = (ix2 - ix1) * (iy2 - iy1)
    layer_area = layer.width * layer.height
    return intersection / layer_area if layer_area > 0 else 0


def sanitize_filename(name: str) -> str:
    """파일명 정리"""
    sanitized = re.sub(r'[<>:"/\\|?*]', '_', name)
    sanitized = sanitized.replace(' ', '_')
    sanitized = re.sub(r'_+', '_', sanitized)
    return sanitized[:80]


def extract_dialogue_layers(psd_path: str, output_dir: str, overlap_threshold: float = 0.2):
    """PSD에서 대사 레이어만 추출"""
    psd_path = Path(psd_path)
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    panel_name = psd_path.stem
    panel_output = output_dir / sanitize_filename(panel_name)
    panel_output.mkdir(parents=True, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"처리: {psd_path.name}")
    print(f"{'='*60}")

    # 1. 합성 이미지 생성
    psd = PSDImage.open(psd_path)
    composite = psd.composite()

    temp_img_path = panel_output / "temp_composite.png"
    composite.save(temp_img_path)

    # 2. MSER로 영역 검출
    regions = detect_regions_mser(str(temp_img_path))
    print(f"✅ MSER 검출 영역: {len(regions)}개")

    # 3. 레이어 매칭 및 추출
    matched_layers = []

    for layer in psd.descendants():
        if not layer.visible or layer.kind != 'pixel':
            continue
        if layer.width == 0 or layer.height == 0:
            continue
        if is_excluded_layer(layer.name):
            continue

        for region in regions:
            overlap = calc_overlap(layer, region)
            if overlap >= overlap_threshold:
                matched_layers.append({
                    'layer': layer,
                    'name': layer.name,
                    'overlap': overlap,
                    'position': {
                        'x': layer.left,
                        'y': layer.top,
                        'w': layer.width,
                        'h': layer.height
                    }
                })
                break

    print(f"✅ 매칭된 대사 레이어: {len(matched_layers)}개")

    # 4. 레이어 이미지 추출
    extracted = []
    for idx, m in enumerate(matched_layers):
        layer = m['layer']
        print(f"   [{idx}] {layer.name} (overlap: {m['overlap']:.2f})")

        try:
            layer_img = layer.composite()
            if layer_img:
                safe_name = sanitize_filename(layer.name)
                filename = f"{idx:02d}_{safe_name}.png"
                layer_path = panel_output / filename
                layer_img.save(layer_path)

                extracted.append({
                    'id': idx,
                    'name': layer.name,
                    'filename': filename,
                    'x': layer.left,
                    'y': layer.top,
                    'width': layer.width,
                    'height': layer.height
                })
        except Exception as e:
            print(f"      ⚠️ 추출 실패: {e}")

    # 5. 메타데이터 저장
    metadata = {
        'panel': panel_name,
        'width': psd.width,
        'height': psd.height,
        'detected_regions': len(regions),
        'extracted_layers': extracted
    }

    meta_path = panel_output / "metadata.json"
    with open(meta_path, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

    # 6. 시각화
    vis_img = cv2.imread(str(temp_img_path))
    for region in regions:
        cv2.rectangle(vis_img, (region['x'], region['y']),
                     (region['x'] + region['w'], region['y'] + region['h']),
                     (0, 255, 0), 3)
    cv2.imwrite(str(panel_output / "detection_result.png"), vis_img)

    # temp 파일 삭제
    temp_img_path.unlink()

    return metadata


def main():
    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    psd_dir = project_root / "temp_psd_gongsi"
    output_dir = project_root / "public" / "detected_bubbles_gongsi"

    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print("❌ PSD 파일을 찾을 수 없습니다")
        return

    print(f"발견된 PSD 파일: {len(psd_files)}개")

    all_results = []

    for psd_path in psd_files:
        try:
            result = extract_dialogue_layers(str(psd_path), str(output_dir))
            all_results.append(result)
        except Exception as e:
            print(f"❌ 오류 ({psd_path.name}): {e}")
            import traceback
            traceback.print_exc()

    # 전체 요약 저장
    summary_path = output_dir / "detection_summary.json"
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump({
            'total_panels': len(all_results),
            'panels': all_results
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"🎉 완료!")
    print(f"   처리된 패널: {len(all_results)}개")
    print(f"   출력 위치: {output_dir}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

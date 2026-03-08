#!/usr/bin/env python3
"""
EasyOCR 기반 말풍선 검출 + PSD 레이어 매칭
- CRAFT 기반 딥러닝 텍스트 검출 (MSER보다 정확)
- 검출된 영역과 PSD 레이어 좌표 매칭
- 프로젝트별 config.json으로 필터링 설정
"""

import cv2
import numpy as np
from pathlib import Path
from psd_tools import PSDImage
from PIL import Image
import json
import re
import easyocr

# EasyOCR 리더 (전역 - 한 번만 로딩)
reader = None

# 기본 설정 (config.json 없을 때)
DEFAULT_CONFIG = {
    "exclude": {
        "patterns": ["용지", "이펙트", "색칠용", "배경용", "그림자용", "컷", "펜선", "콘티선", "효과선", "자선", "레이어 1", "레이어 2", "캐릭터", "인물", "그림", "배경"],
        "exact": []
    },
    "display_only": {
        "patterns": [],
        "exact": []
    },
    "keep": {
        "patterns": ["@"]
    }
}


def load_config(psd_dir: Path) -> dict:
    """프로젝트 config.json 로드"""
    config_path = psd_dir / "config.json"
    if config_path.exists():
        print(f"📋 설정 파일 로드: {config_path}")
        with open(config_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    print("⚠️  config.json 없음 - 기본 설정 사용")
    return DEFAULT_CONFIG


def classify_layer(name: str, config: dict) -> str:
    """
    레이어 분류
    Returns: "exclude" | "display_only" | "dialogue"
    """
    if not name:
        return "exclude"

    name_stripped = name.strip()

    # 1. keep 패턴 체크 (우선순위 최고)
    keep = config.get("keep", {})
    for pattern in keep.get("patterns", []):
        if pattern in name:
            return "dialogue"

    # 2. exclude exact 체크
    exclude = config.get("exclude", {})
    if name_stripped in exclude.get("exact", []):
        return "exclude"

    # 3. display_only exact 체크
    display_only = config.get("display_only", {})
    if name_stripped in display_only.get("exact", []):
        return "display_only"

    # 4. exclude patterns 체크
    for pattern in exclude.get("patterns", []):
        if pattern in name:
            return "exclude"

    # 5. display_only patterns 체크
    for pattern in display_only.get("patterns", []):
        if pattern in name:
            return "display_only"

    # 6. 기본: 대사로 취급
    return "dialogue"


def init_reader():
    """EasyOCR 리더 초기화"""
    global reader
    if reader is None:
        print("🔄 EasyOCR 초기화 중 (첫 실행 시 모델 로딩)...")
        reader = easyocr.Reader(['ko'], gpu=False, verbose=False)
        print("✅ EasyOCR 준비 완료")
    return reader


def detect_text_easyocr(image_path: str, min_confidence: float = 0.3) -> list:
    """EasyOCR로 텍스트 영역 검출"""
    r = init_reader()

    results = r.readtext(image_path)

    bboxes = []
    for bbox, text, conf in results:
        if conf < min_confidence:
            continue

        # bbox는 4개의 꼭짓점 [[x1,y1], [x2,y2], [x3,y3], [x4,y4]]
        xs = [p[0] for p in bbox]
        ys = [p[1] for p in bbox]
        x, y = int(min(xs)), int(min(ys))
        w, h = int(max(xs) - x), int(max(ys) - y)

        bboxes.append({
            'x': x, 'y': y, 'w': w, 'h': h,
            'text': text,
            'confidence': conf,
            'area': w * h
        })

    return bboxes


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


def extract_dialogue_layers(psd_path: str, output_dir: str, config: dict, overlap_threshold: float = 0.15):
    """PSD에서 대사 레이어만 추출 (EasyOCR 기반)"""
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

    # 2. EasyOCR로 텍스트 영역 검출
    regions = detect_text_easyocr(str(temp_img_path))
    print(f"✅ EasyOCR 검출: {len(regions)}개 텍스트 영역")

    for r in regions:
        print(f"   - '{r['text'][:30]}...' (신뢰도: {r['confidence']:.2f})")

    # 3. 레이어 매칭 및 추출
    matched_layers = []

    for layer in psd.descendants():
        if not layer.visible or layer.kind != 'pixel':
            continue
        if layer.width == 0 or layer.height == 0:
            continue

        # 분류
        layer_type = classify_layer(layer.name, config)
        if layer_type == "exclude":
            continue

        for region in regions:
            overlap = calc_overlap(layer, region)
            if overlap >= overlap_threshold:
                matched_layers.append({
                    'layer': layer,
                    'name': layer.name,
                    'overlap': overlap,
                    'detected_text': region['text'],
                    'confidence': region['confidence'],
                    'display_only': layer_type == "display_only",
                    'position': {
                        'x': layer.left,
                        'y': layer.top,
                        'w': layer.width,
                        'h': layer.height
                    }
                })
                break

    print(f"✅ 매칭된 레이어: {len(matched_layers)}개")

    # 4. 레이어 이미지 추출
    extracted = []
    for idx, m in enumerate(matched_layers):
        layer = m['layer']
        display_tag = " [DISPLAY_ONLY]" if m['display_only'] else ""
        print(f"   [{idx}] {layer.name}{display_tag} (overlap: {m['overlap']:.2f})")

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
                    'height': layer.height,
                    'detected_text': m['detected_text'],
                    'confidence': m['confidence'],
                    'display_only': m['display_only']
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
        # 텍스트 라벨 추가
        label = f"{region['text'][:15]}... ({region['confidence']:.2f})"
        cv2.putText(vis_img, label, (region['x'], region['y'] - 10),
                   cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
    cv2.imwrite(str(panel_output / "detection_result.png"), vis_img)

    # temp 파일 삭제
    temp_img_path.unlink()

    return metadata


def main():
    import sys

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # 명령줄 인자로 프로젝트 폴더 지정 가능
    if len(sys.argv) > 1:
        project_name = sys.argv[1]
        psd_dir = project_root / project_name
        output_dir = project_root / "public" / f"detected_bubbles_{project_name.replace('temp_psd_', '')}"
    else:
        psd_dir = project_root / "temp_psd_gongsi"
        output_dir = project_root / "public" / "detected_bubbles_easyocr"

    # 프로젝트 설정 로드
    config = load_config(psd_dir)

    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print("❌ PSD 파일을 찾을 수 없습니다")
        return

    print(f"발견된 PSD 파일: {len(psd_files)}개")
    print("⚠️  EasyOCR은 CPU에서 패널당 약 10초 소요됩니다...")

    all_results = []

    for i, psd_path in enumerate(psd_files):
        print(f"\n[{i+1}/{len(psd_files)}]", end="")
        try:
            result = extract_dialogue_layers(str(psd_path), str(output_dir), config)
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

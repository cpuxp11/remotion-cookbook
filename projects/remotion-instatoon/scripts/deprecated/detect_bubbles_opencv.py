#!/usr/bin/env python3
"""
OpenCV 기반 말풍선 검출 + PSD 레이어 매칭
- 합성 이미지에서 말풍선 영역 검출
- 검출된 영역과 PSD 레이어 좌표 매칭
- 매칭된 레이어 추출
"""

import cv2
import numpy as np
from pathlib import Path
from psd_tools import PSDImage
from PIL import Image
import json

def detect_bubbles_opencv(image_path: str, min_area: int = 5000) -> list:
    """
    OpenCV로 말풍선/텍스트 영역 검출
    Returns: [{'x': int, 'y': int, 'w': int, 'h': int}, ...]
    """
    # 이미지 로드
    img = cv2.imread(image_path)
    if img is None:
        print(f"❌ 이미지 로드 실패: {image_path}")
        return []

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # 방법 1: 밝은 영역 검출 (말풍선은 보통 흰색/밝은색)
    _, thresh_bright = cv2.threshold(gray, 240, 255, cv2.THRESH_BINARY)

    # 방법 2: Edge 기반 검출
    edges = cv2.Canny(gray, 50, 150)
    kernel = np.ones((5, 5), np.uint8)
    edges_dilated = cv2.dilate(edges, kernel, iterations=2)

    # 두 방법 결합
    combined = cv2.bitwise_or(thresh_bright, edges_dilated)

    # 모폴로지 연산으로 노이즈 제거 및 영역 연결
    kernel_close = np.ones((15, 15), np.uint8)
    closed = cv2.morphologyEx(combined, cv2.MORPH_CLOSE, kernel_close)

    # 컨투어 찾기
    contours, _ = cv2.findContours(closed, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    bubbles = []
    for contour in contours:
        area = cv2.contourArea(contour)
        if area < min_area:
            continue

        x, y, w, h = cv2.boundingRect(contour)

        # 너무 큰 영역 제외 (전체 이미지 크기의 50% 이상)
        img_area = img.shape[0] * img.shape[1]
        if area > img_area * 0.5:
            continue

        # 비율 체크 (너무 얇거나 긴 건 제외)
        aspect_ratio = w / h if h > 0 else 0
        if aspect_ratio < 0.2 or aspect_ratio > 5:
            continue

        bubbles.append({
            'x': x,
            'y': y,
            'w': w,
            'h': h,
            'area': area
        })

    # Y 좌표로 정렬 (위에서 아래로)
    bubbles.sort(key=lambda b: b['y'])

    return bubbles


def calc_overlap(layer, bubble) -> float:
    """레이어와 버블의 겹침 비율 계산 (IoU 기반)"""
    lx1, ly1 = layer.left, layer.top
    lx2, ly2 = lx1 + layer.width, ly1 + layer.height

    bx1, by1 = bubble['x'], bubble['y']
    bx2, by2 = bx1 + bubble['w'], by1 + bubble['h']

    # 교집합 계산
    ix1, iy1 = max(lx1, bx1), max(ly1, by1)
    ix2, iy2 = min(lx2, bx2), min(ly2, by2)

    if ix2 <= ix1 or iy2 <= iy1:
        return 0

    intersection = (ix2 - ix1) * (iy2 - iy1)
    layer_area = layer.width * layer.height

    return intersection / layer_area if layer_area > 0 else 0


def match_layers_to_bubbles(psd_path: str, bubbles: list, overlap_threshold: float = 0.3):
    """
    PSD 레이어와 검출된 버블 매칭
    Returns: matched layers list
    """
    psd = PSDImage.open(psd_path)

    matched_layers = []

    for layer in psd.descendants():
        if not layer.visible:
            continue

        if layer.kind != 'pixel':
            continue

        if layer.width == 0 or layer.height == 0:
            continue

        # 각 버블과 겹침 확인
        for bubble in bubbles:
            overlap = calc_overlap(layer, bubble)
            if overlap >= overlap_threshold:
                matched_layers.append({
                    'layer': layer,
                    'name': layer.name,
                    'overlap': overlap,
                    'bubble': bubble,
                    'position': {
                        'x': layer.left,
                        'y': layer.top,
                        'w': layer.width,
                        'h': layer.height
                    }
                })
                break  # 하나의 버블에만 매칭

    return matched_layers, psd


def test_detection(psd_path: str, output_dir: str):
    """단일 PSD 파일 테스트"""
    psd_path = Path(psd_path)
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"테스트: {psd_path.name}")
    print(f"{'='*60}")

    # 1. PSD 합성 이미지 생성
    psd = PSDImage.open(psd_path)
    composite = psd.composite()

    temp_img_path = output_dir / "temp_composite.png"
    composite.save(temp_img_path)
    print(f"✅ 합성 이미지 저장: {temp_img_path}")

    # 2. OpenCV로 버블 검출
    bubbles = detect_bubbles_opencv(str(temp_img_path))
    print(f"✅ 검출된 버블: {len(bubbles)}개")

    for i, b in enumerate(bubbles):
        print(f"   [{i}] x={b['x']}, y={b['y']}, w={b['w']}, h={b['h']}")

    # 3. PSD 레이어와 매칭
    matched, psd = match_layers_to_bubbles(str(psd_path), bubbles)
    print(f"\n✅ 매칭된 레이어: {len(matched)}개")

    # 4. 매칭된 레이어 추출
    for m in matched:
        layer = m['layer']
        print(f"   - {layer.name} (overlap: {m['overlap']:.2f})")

        try:
            layer_img = layer.composite()
            if layer_img:
                safe_name = layer.name.replace('/', '_').replace(' ', '_')[:50]
                layer_path = output_dir / f"matched_{safe_name}.png"
                layer_img.save(layer_path)
        except Exception as e:
            print(f"     ⚠️ 추출 실패: {e}")

    # 5. 검출 결과 시각화
    vis_img = cv2.imread(str(temp_img_path))
    for b in bubbles:
        cv2.rectangle(vis_img, (b['x'], b['y']),
                     (b['x'] + b['w'], b['y'] + b['h']),
                     (0, 255, 0), 3)

    vis_path = output_dir / "detection_result.png"
    cv2.imwrite(str(vis_path), vis_img)
    print(f"\n✅ 검출 결과 시각화: {vis_path}")

    return {
        'bubbles_detected': len(bubbles),
        'layers_matched': len(matched),
        'matched_names': [m['name'] for m in matched]
    }


def main():
    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # 테스트할 PSD 파일 (002번 - 대사가 있는 패널)
    psd_dir = project_root / "temp_psd_gongsi"
    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print("❌ PSD 파일을 찾을 수 없습니다")
        return

    output_dir = project_root / "public" / "bubble_detection_test"

    # 002번 패널 테스트 (대사가 3개 있음)
    test_psd = [f for f in psd_files if "002" in f.name]
    if test_psd:
        result = test_detection(str(test_psd[0]), str(output_dir))
        print(f"\n📊 결과 요약:")
        print(f"   검출된 버블: {result['bubbles_detected']}개")
        print(f"   매칭된 레이어: {result['layers_matched']}개")
        print(f"   레이어 이름: {result['matched_names']}")


if __name__ == "__main__":
    main()

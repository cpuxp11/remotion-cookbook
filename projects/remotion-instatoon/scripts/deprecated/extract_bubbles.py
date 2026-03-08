import cv2
import numpy as np
from pathlib import Path
import json

def extract_speech_bubbles(image_path, output_dir, panel_name):
    """말풍선 추출 - 윤곽선 기반 감지"""

    # 이미지 로드
    img = cv2.imread(str(image_path))
    if img is None:
        print(f"이미지 로드 실패: {image_path}")
        return []

    original = img.copy()
    height, width = img.shape[:2]

    # 그레이스케일 변환
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # 엣지 검출
    edges = cv2.Canny(gray, 50, 150)

    # 엣지 확장 (말풍선 윤곽 연결)
    kernel = np.ones((3, 3), np.uint8)
    edges = cv2.dilate(edges, kernel, iterations=2)
    edges = cv2.erode(edges, kernel, iterations=1)

    # 컨투어 찾기
    contours, hierarchy = cv2.findContours(edges, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

    bubbles = []

    # 면적 기준 (말풍선은 보통 이미지의 1~10% 정도)
    min_area = (width * height) * 0.005  # 전체의 0.5% 이상
    max_area = (width * height) * 0.12   # 전체의 12% 이하 (캐릭터 몸체 제외)

    for i, contour in enumerate(contours):
        area = cv2.contourArea(contour)
        if min_area < area < max_area:
            # 근사 다각형
            epsilon = 0.02 * cv2.arcLength(contour, True)
            approx = cv2.approxPolyDP(contour, epsilon, True)

            x, y, w, h = cv2.boundingRect(contour)

            # 가로세로 비율 체크
            aspect_ratio = w / h if h > 0 else 0

            # 볼록률 계산 (말풍선은 비교적 둥글거나 볼록)
            hull = cv2.convexHull(contour)
            hull_area = cv2.contourArea(hull)
            solidity = area / hull_area if hull_area > 0 else 0

            # 말풍선 조건: 적당한 비율 + 볼록률
            if 0.5 < aspect_ratio < 3.0 and solidity > 0.6:
                # 해당 영역의 평균 색상 확인 (흰색에 가까운지)
                mask = np.zeros(gray.shape, dtype=np.uint8)
                cv2.drawContours(mask, [contour], -1, 255, -1)
                mean_val = cv2.mean(gray, mask=mask)[0]

                # 밝은 영역만 (말풍선은 보통 흰색)
                if mean_val > 200:
                    # 패딩 추가
                    padding = 3
                    x1 = max(0, x - padding)
                    y1 = max(0, y - padding)
                    x2 = min(width, x + w + padding)
                    y2 = min(height, y + h + padding)

                    bubbles.append({
                        'contour': contour,
                        'bbox': (x1, y1, x2, y2),
                        'area': area,
                        'center_y': y + h // 2,
                        'mean_brightness': mean_val
                    })

    # 겹치는 영역 제거 (큰 것만 유지)
    filtered_bubbles = []
    bubbles.sort(key=lambda b: b['area'], reverse=True)

    for bubble in bubbles:
        x1, y1, x2, y2 = bubble['bbox']
        is_overlapping = False

        for existing in filtered_bubbles:
            ex1, ey1, ex2, ey2 = existing['bbox']
            # 겹침 체크
            if not (x2 < ex1 or x1 > ex2 or y2 < ey1 or y1 > ey2):
                is_overlapping = True
                break

        if not is_overlapping:
            filtered_bubbles.append(bubble)

    # Y 좌표 기준 정렬 (위에서 아래로)
    filtered_bubbles.sort(key=lambda b: b['center_y'])

    # 출력 디렉토리 생성
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)

    bubble_data = []

    # 각 말풍선 저장
    for idx, bubble in enumerate(filtered_bubbles):
        x1, y1, x2, y2 = bubble['bbox']

        # 말풍선 영역 크롭
        bubble_img = original[y1:y2, x1:x2].copy()

        # PNG로 저장
        bubble_filename = f"{panel_name}_bubble_{idx+1}.png"
        bubble_path = output_path / bubble_filename
        cv2.imwrite(str(bubble_path), bubble_img)

        bubble_data.append({
            'id': idx + 1,
            'filename': bubble_filename,
            'x': int(x1),
            'y': int(y1),
            'width': int(x2 - x1),
            'height': int(y2 - y1)
        })

        print(f"  말풍선 {idx+1}: ({x1}, {y1}) - {x2-x1}x{y2-y1} (밝기: {bubble['mean_brightness']:.0f})")

    # 메타데이터 저장
    meta_path = output_path / f"{panel_name}_bubbles.json"
    with open(meta_path, 'w', encoding='utf-8') as f:
        json.dump({
            'panel': panel_name,
            'image_width': width,
            'image_height': height,
            'bubbles': bubble_data
        }, f, ensure_ascii=False, indent=2)

    print(f"\n총 {len(filtered_bubbles)}개 말풍선 추출 완료!")
    print(f"저장 위치: {output_path}")

    # 디버그 이미지 저장
    debug_img = original.copy()
    for bubble in filtered_bubbles:
        x1, y1, x2, y2 = bubble['bbox']
        cv2.rectangle(debug_img, (x1, y1), (x2, y2), (0, 255, 0), 2)
    debug_path = output_path / f"{panel_name}_debug.png"
    cv2.imwrite(str(debug_path), debug_img)
    print(f"디버그 이미지: {debug_path}")

    return bubble_data


if __name__ == "__main__":
    # panel_02 테스트
    panel_path = Path(__file__).parent.parent / "public" / "panels" / "panel_02.png"
    output_dir = Path(__file__).parent.parent / "public" / "bubbles"

    print(f"처리 중: {panel_path}")
    print("-" * 50)

    extract_speech_bubbles(panel_path, output_dir, "panel_02")

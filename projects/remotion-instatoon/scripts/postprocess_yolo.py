#!/usr/bin/env python3
"""
YOLO detection post-processor for comic speech bubbles.

Handles:
1. Overlapping bbox merge (IoU-based)
2. Noise filtering (confidence + white-fill ratio + aspect ratio)
3. Edge/watermark detection
4. SAM fallback flag for non-standard shapes

Usage:
    # As module
    from postprocess_yolo import postprocess_bubbles
    cleaned = postprocess_bubbles(raw_bubbles, image_path, image_size)

    # As CLI
    python postprocess_yolo.py panel_008_yolo.json panel_008.jpg
"""

import json
import sys
from pathlib import Path
from typing import Optional

try:
    from PIL import Image
    import numpy as np
except ImportError:
    print("Requires: pip install Pillow numpy")
    sys.exit(1)


def calc_iou(a: dict, b: dict) -> float:
    """Calculate Intersection over Union between two bboxes."""
    ax1, ay1 = a['x'], a['y']
    ax2, ay2 = ax1 + a['width'], ay1 + a['height']
    bx1, by1 = b['x'], b['y']
    bx2, by2 = bx1 + b['width'], by1 + b['height']

    ix1 = max(ax1, bx1)
    iy1 = max(ay1, by1)
    ix2 = min(ax2, bx2)
    iy2 = min(ay2, by2)

    if ix2 <= ix1 or iy2 <= iy1:
        return 0.0

    inter = (ix2 - ix1) * (iy2 - iy1)
    area_a = a['width'] * a['height']
    area_b = b['width'] * b['height']
    union = area_a + area_b - inter

    return inter / union if union > 0 else 0.0


def calc_overlap_ratio(a: dict, b: dict) -> float:
    """Calculate how much of the smaller bbox is inside the larger one."""
    ax1, ay1 = a['x'], a['y']
    ax2, ay2 = ax1 + a['width'], ay1 + a['height']
    bx1, by1 = b['x'], b['y']
    bx2, by2 = bx1 + b['width'], by1 + b['height']

    ix1 = max(ax1, bx1)
    iy1 = max(ay1, by1)
    ix2 = min(ax2, bx2)
    iy2 = min(ay2, by2)

    if ix2 <= ix1 or iy2 <= iy1:
        return 0.0

    inter = (ix2 - ix1) * (iy2 - iy1)
    smaller_area = min(a['width'] * a['height'], b['width'] * b['height'])

    return inter / smaller_area if smaller_area > 0 else 0.0


def merge_bboxes(a: dict, b: dict) -> dict:
    """Merge two bboxes into one encompassing bbox."""
    ax1, ay1 = a['x'], a['y']
    ax2, ay2 = ax1 + a['width'], ay1 + a['height']
    bx1, by1 = b['x'], b['y']
    bx2, by2 = bx1 + b['width'], by1 + b['height']

    x1 = min(ax1, bx1)
    y1 = min(ay1, by1)
    x2 = max(ax2, bx2)
    y2 = max(ay2, by2)

    return {
        'x': x1,
        'y': y1,
        'width': x2 - x1,
        'height': y2 - y1,
        'confidence': max(a['confidence'], b['confidence']),
        'class': a['class'],
        'merged_from': [a.get('id', -1), b.get('id', -1)],
    }


def merge_overlapping(bubbles: list, iou_threshold: float = 0.15, overlap_threshold: float = 0.5) -> list:
    """
    Merge overlapping bboxes.

    Uses two criteria:
    - IoU >= iou_threshold: standard overlap
    - overlap_ratio >= overlap_threshold: one bbox mostly inside another
    """
    if len(bubbles) <= 1:
        return bubbles

    merged = list(bubbles)
    changed = True

    while changed:
        changed = False
        new_merged = []
        used = set()

        for i in range(len(merged)):
            if i in used:
                continue

            current = merged[i]

            for j in range(i + 1, len(merged)):
                if j in used:
                    continue

                iou = calc_iou(current, merged[j])
                overlap = calc_overlap_ratio(current, merged[j])

                if iou >= iou_threshold or overlap >= overlap_threshold:
                    current = merge_bboxes(current, merged[j])
                    used.add(j)
                    changed = True

            new_merged.append(current)
            used.add(i)

        merged = new_merged

    return merged


def calc_white_fill_ratio(image: Image.Image, bbox: dict, padding: int = 5) -> float:
    """
    Calculate the ratio of white/near-white pixels in the bbox region.
    Speech bubbles typically have high white-fill ratio (>0.3).
    """
    x1 = max(0, bbox['x'] - padding)
    y1 = max(0, bbox['y'] - padding)
    x2 = min(image.width, bbox['x'] + bbox['width'] + padding)
    y2 = min(image.height, bbox['y'] + bbox['height'] + padding)

    crop = image.crop((x1, y1, x2, y2)).convert('RGB')
    arr = np.array(crop)

    # White-ish pixels: R>220, G>220, B>220
    white_mask = (arr[:, :, 0] > 220) & (arr[:, :, 1] > 220) & (arr[:, :, 2] > 220)
    total_pixels = arr.shape[0] * arr.shape[1]

    return float(np.sum(white_mask)) / total_pixels if total_pixels > 0 else 0.0


def is_edge_region(bbox: dict, img_w: int, img_h: int, margin_ratio: float = 0.05) -> bool:
    """Check if bbox is at the very edge of the image (likely watermark/crop artifact)."""
    margin_x = int(img_w * margin_ratio)
    margin_y = int(img_h * margin_ratio)

    cx = bbox['x'] + bbox['width'] // 2
    cy = bbox['y'] + bbox['height'] // 2

    # Bottom 10% is likely watermark zone
    if cy > img_h * 0.9:
        return True

    # Touching edges
    if bbox['x'] < margin_x and bbox['y'] < margin_y:
        return False  # top-left narration boxes are common
    if bbox['x'] + bbox['width'] > img_w - margin_x and bbox['y'] + bbox['height'] > img_h - margin_y:
        return True  # bottom-right is often watermark

    return False


def filter_noise(
    bubbles: list,
    image: Optional[Image.Image] = None,
    img_w: int = 1920,
    img_h: int = 2400,
    min_confidence: float = 0.4,
    min_white_ratio: float = 0.15,
    min_area_ratio: float = 0.002,
    max_area_ratio: float = 0.5,
) -> list:
    """
    Filter noise detections.

    Filters:
    1. Low confidence (<0.4)
    2. Too small or too large relative to image
    3. Low white-fill ratio (not a speech bubble)
    4. Watermark zone detection
    """
    img_area = img_w * img_h
    filtered = []
    removed = []

    for b in bubbles:
        reasons = []
        bbox_area = b['width'] * b['height']
        area_ratio = bbox_area / img_area

        # 1. Confidence check
        if b['confidence'] < min_confidence:
            reasons.append(f"low_conf({b['confidence']:.3f}<{min_confidence})")

        # 2. Area check
        if area_ratio < min_area_ratio:
            reasons.append(f"too_small({area_ratio:.4f})")
        if area_ratio > max_area_ratio:
            reasons.append(f"too_large({area_ratio:.4f})")

        # 3. White-fill check (only if image provided)
        if image is not None and not reasons:
            white_ratio = calc_white_fill_ratio(image, b)
            b['white_ratio'] = round(white_ratio, 3)
            if white_ratio < min_white_ratio:
                reasons.append(f"low_white({white_ratio:.3f}<{min_white_ratio})")

        # 4. Edge/watermark check
        if is_edge_region(b, img_w, img_h):
            reasons.append("edge_watermark")

        if reasons:
            b['filter_reasons'] = reasons
            removed.append(b)
        else:
            filtered.append(b)

    if removed:
        print(f"  [postprocess] Filtered {len(removed)} noise bbox(es):")
        for r in removed:
            print(f"    #{r.get('id', '?')}: {r.get('filter_reasons', [])}")

    return filtered


def reassign_ids(bubbles: list) -> list:
    """Re-sort by Y then X and reassign sequential IDs."""
    bubbles.sort(key=lambda b: (b['y'], b['x']))
    for i, b in enumerate(bubbles):
        b['id'] = i
    return bubbles


def postprocess_bubbles(
    raw_bubbles: list,
    image_path: Optional[str] = None,
    img_w: int = 1920,
    img_h: int = 2400,
    iou_threshold: float = 0.15,
    overlap_threshold: float = 0.5,
    min_confidence: float = 0.4,
    min_white_ratio: float = 0.15,
) -> dict:
    """
    Full post-processing pipeline.

    Returns:
        {
            "bubbles": [...],       # cleaned bubbles
            "removed": [...],       # filtered out
            "merged_count": int,    # how many merges happened
            "flags": [...]          # warnings for human review
        }
    """
    image = None
    if image_path:
        try:
            image = Image.open(image_path).convert('RGB')
            img_w, img_h = image.size
        except Exception as e:
            print(f"  [postprocess] Can't open image: {e}")

    original_count = len(raw_bubbles)
    print(f"  [postprocess] Input: {original_count} raw detections")

    # Step 1: Merge overlapping bboxes
    merged = merge_overlapping(raw_bubbles, iou_threshold, overlap_threshold)
    merge_count = original_count - len(merged)
    if merge_count > 0:
        print(f"  [postprocess] Merged: {merge_count} overlapping bbox(es) → {len(merged)} remaining")

    # Step 2: Filter noise
    cleaned = filter_noise(
        merged,
        image=image,
        img_w=img_w,
        img_h=img_h,
        min_confidence=min_confidence,
        min_white_ratio=min_white_ratio,
    )

    # Step 3: Reassign IDs
    cleaned = reassign_ids(cleaned)

    # Step 4: Generate flags for human review
    flags = []
    if len(cleaned) == 0:
        flags.append("NO_BUBBLES_DETECTED")
    if len(cleaned) > 6:
        flags.append(f"HIGH_COUNT({len(cleaned)})")
    for b in cleaned:
        aspect = b['width'] / b['height'] if b['height'] > 0 else 0
        if aspect > 8 or aspect < 0.1:
            flags.append(f"EXTREME_ASPECT(#{b['id']}, {aspect:.1f})")
        if b.get('merged_from'):
            flags.append(f"MERGED(#{b['id']} from {b['merged_from']})")

    removed = [b for b in merged if b not in cleaned]

    print(f"  [postprocess] Output: {len(cleaned)} valid bubbles")
    if flags:
        print(f"  [postprocess] Flags: {flags}")

    return {
        "bubbles": cleaned,
        "removed": removed,
        "merged_count": merge_count,
        "flags": flags,
    }


# --- CLI ---
def main():
    if len(sys.argv) < 2:
        print("Usage: python postprocess_yolo.py <yolo_json> [image_path]")
        print("       python postprocess_yolo.py test_ocheol/panel_008_yolo.json test_ocheol/panel_008.jpg")
        sys.exit(1)

    json_path = Path(sys.argv[1])
    image_path = sys.argv[2] if len(sys.argv) > 2 else None

    with open(json_path, 'r') as f:
        data = json.load(f)

    raw_bubbles = data.get('bubbles', [])
    img_w = data.get('width', 1920)
    img_h = data.get('height', 2400)

    result = postprocess_bubbles(
        raw_bubbles,
        image_path=image_path,
        img_w=img_w,
        img_h=img_h,
    )

    # Save result
    output_path = json_path.parent / f"{json_path.stem}_cleaned.json"
    output_data = {
        "bubbles": result["bubbles"],
        "width": img_w,
        "height": img_h,
        "postprocess": {
            "original_count": len(raw_bubbles),
            "merged_count": result["merged_count"],
            "removed_count": len(result["removed"]),
            "final_count": len(result["bubbles"]),
            "flags": result["flags"],
        }
    }

    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)

    print(f"\n  Saved: {output_path}")


if __name__ == "__main__":
    main()

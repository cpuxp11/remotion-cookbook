#!/usr/bin/env python3
"""
CTD (comic-text-detector) wrapper for the pipeline.

Uses CTD for bbox detection only (narration + speech bubbles).
Mask generation is handled by SAM separately.

Usage:
    python detect_ctd.py test_ocheol/panel_008.jpg
    python detect_ctd.py test_ocheol/panel_008.jpg --output test_ocheol/panel_008_pipeline

Requires:
    CTD repo cloned at /tmp/comic-text-detector (or set CTD_DIR env var)
    Model at CTD_DIR/data/comictextdetector.pt
"""

import json
import sys
import os
import argparse
from pathlib import Path

import cv2
import numpy as np

# CTD repo path
CTD_DIR = Path(os.getenv('CTD_DIR', '/tmp/comic-text-detector'))
sys.path.insert(0, str(CTD_DIR))

_detector = None


def _load_detector(conf_thresh=0.3):
    """Lazy-load CTD model (singleton)."""
    global _detector
    if _detector is not None:
        return _detector

    from inference import TextDetector

    model_path = str(CTD_DIR / "data" / "comictextdetector.pt")
    if not Path(model_path).exists():
        raise FileNotFoundError(f"CTD model not found: {model_path}")

    import torch
    device = 'cuda' if torch.cuda.is_available() else 'cpu'

    _detector = TextDetector(
        model_path=model_path,
        input_size=1024,
        device=device,
        conf_thresh=conf_thresh,
        nms_thresh=0.35,
    )
    print(f"  [CTD] Loaded model (device: {device})")
    return _detector


def _remove_contained_boxes(bubbles: list, iou_thresh: float = 0.3) -> list:
    """Remove smaller boxes that are largely contained within larger ones."""
    if len(bubbles) <= 1:
        return bubbles

    keep = [True] * len(bubbles)

    for i in range(len(bubbles)):
        if not keep[i]:
            continue
        bi = bubbles[i]
        ai = bi['width'] * bi['height']

        for j in range(len(bubbles)):
            if i == j or not keep[j]:
                continue
            bj = bubbles[j]
            aj = bj['width'] * bj['height']

            # Calculate intersection
            ix1 = max(bi['x'], bj['x'])
            iy1 = max(bi['y'], bj['y'])
            ix2 = min(bi['x'] + bi['width'], bj['x'] + bj['width'])
            iy2 = min(bi['y'] + bi['height'], bj['y'] + bj['height'])

            if ix1 >= ix2 or iy1 >= iy2:
                continue

            intersection = (ix2 - ix1) * (iy2 - iy1)
            smaller_area = min(ai, aj)

            # If intersection covers most of the smaller box, remove smaller
            if intersection / smaller_area > iou_thresh:
                if ai >= aj:
                    keep[j] = False
                else:
                    keep[i] = False
                    break

    removed = [b for b, k in zip(bubbles, keep) if not k]
    kept = [b for b, k in zip(bubbles, keep) if k]
    if removed:
        print(f"  [CTD] Removed {len(removed)} overlapping boxes")
    return kept


def detect_text_blocks(image_path: str, conf_thresh: float = 0.3,
                       min_area: int = 500, filter_narrow: bool = True) -> dict:
    """
    Detect text regions (speech bubbles + narration) using CTD.

    Returns dict with 'bubbles' list in same format as YOLO pipeline.
    """
    detector = _load_detector(conf_thresh)

    img = cv2.imread(image_path)
    if img is None:
        raise ValueError(f"Cannot read image: {image_path}")

    im_h, im_w = img.shape[:2]

    from utils.textmask import REFINEMASK_INPAINT
    mask, mask_refined, blk_list = detector(
        img, refine_mode=REFINEMASK_INPAINT, keep_undetected_mask=True
    )

    bubbles = []
    filtered = []

    for i, blk in enumerate(blk_list):
        x1, y1, x2, y2 = map(int, blk.xyxy)
        w = x2 - x1
        h = y2 - y1
        area = w * h

        # Filter tiny detections
        if area < min_area:
            filtered.append({'id': i, 'reason': 'too_small', 'area': area})
            continue

        # Filter very narrow strips (likely vertical lines/edges, not text)
        if filter_narrow and (w < 60 or h < 40):
            filtered.append({'id': i, 'reason': 'too_narrow', 'w': w, 'h': h})
            continue

        lang = blk.language if hasattr(blk, 'language') else 'unknown'

        # Classify as narration or dialogue based on aspect ratio and position
        aspect = w / max(h, 1)
        is_narration = (
            aspect > 3.0 or  # very wide box
            (y1 < im_h * 0.15 and aspect > 2.0) or  # top area + wide
            (y1 > im_h * 0.85 and aspect > 2.0)  # bottom area + wide
        )

        bubbles.append({
            'id': len(bubbles),
            'x': x1, 'y': y1,
            'width': w, 'height': h,
            'confidence': 0.8,  # CTD doesn't expose per-box confidence
            'class': 'narration' if is_narration else 'text_bubble',
            'language': lang,
            'type': 'narration' if is_narration else 'dialogue',
        })

    # Remove overlapping/contained boxes (keep larger one)
    bubbles = _remove_contained_boxes(bubbles)

    # Sort by y then x (reading order)
    bubbles.sort(key=lambda b: (b['y'], b['x']))
    for i, b in enumerate(bubbles):
        b['id'] = i

    return {
        'bubbles': bubbles,
        'width': im_w,
        'height': im_h,
        'detector': 'ctd',
        'raw_count': len(blk_list),
        'filtered_count': len(filtered),
        'filtered': filtered,
    }


def main():
    parser = argparse.ArgumentParser(description="CTD text detector for pipeline")
    parser.add_argument('image', help='Panel image')
    parser.add_argument('--output', type=str, help='Output directory')
    parser.add_argument('--conf', type=float, default=0.3, help='Confidence threshold')
    args = parser.parse_args()

    image_path = Path(args.image)
    if not image_path.exists():
        print(f"Not found: {image_path}")
        sys.exit(1)

    result = detect_text_blocks(str(image_path), conf_thresh=args.conf)

    print(f"\nPanel: {image_path.name}")
    print(f"  Raw: {result['raw_count']} → Filtered: {len(result['bubbles'])}")
    for b in result['bubbles']:
        print(f"    #{b['id']}: ({b['x']},{b['y']}) {b['width']}x{b['height']} "
              f"type={b['type']} lang={b['language']}")

    # Save output
    if args.output:
        out_dir = Path(args.output)
    else:
        out_dir = image_path.parent / f"{image_path.stem}_pipeline"
    out_dir.mkdir(parents=True, exist_ok=True)

    out_path = out_dir / "ctd_detected.json"
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print(f"  Saved: {out_path}")


if __name__ == "__main__":
    main()

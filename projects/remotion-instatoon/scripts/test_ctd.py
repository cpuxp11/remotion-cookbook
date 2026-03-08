#!/usr/bin/env python3
"""
Test CTD (comic-text-detector) on our 3 webtoon panels.
Compare with current YOLO model results.
"""

import sys
import json
import os
from pathlib import Path

# Add CTD repo to path
CTD_DIR = Path("/tmp/comic-text-detector")
sys.path.insert(0, str(CTD_DIR))

import cv2
import numpy as np
from PIL import Image

# Import CTD
from inference import TextDetector
from utils.textmask import REFINEMASK_INPAINT

def test_ctd_on_panels():
    project_root = Path(__file__).parent.parent
    test_dir = project_root / "test_ocheol"

    panels = ["panel_008.jpg", "panel_028.jpg", "panel_030.jpg"]
    model_path = str(CTD_DIR / "data" / "comictextdetector.pt")

    # Use MPS if available, else CPU
    import torch
    device = 'cuda' if torch.cuda.is_available() else 'cpu'
    # CTD doesn't support MPS well, use CPU
    device = 'cpu'

    print(f"Loading CTD model: {model_path}")
    print(f"Device: {device}")

    detector = TextDetector(
        model_path=model_path,
        input_size=1024,
        device=device,
        conf_thresh=0.3,
        nms_thresh=0.35,
    )

    for panel_name in panels:
        panel_path = test_dir / panel_name
        if not panel_path.exists():
            print(f"\nSkipping {panel_name} (not found)")
            continue

        print(f"\n{'='*60}")
        print(f"Panel: {panel_name}")
        print(f"{'='*60}")

        # Read image with OpenCV (CTD expects BGR)
        img = cv2.imread(str(panel_path))
        im_h, im_w = img.shape[:2]
        print(f"  Size: {im_w}x{im_h}")

        # Run CTD
        mask, mask_refined, blk_list = detector(img, refine_mode=REFINEMASK_INPAINT, keep_undetected_mask=True)

        print(f"  Detected blocks: {len(blk_list)}")

        # Output dir
        out_dir = test_dir / f"{Path(panel_name).stem}_ctd"
        out_dir.mkdir(exist_ok=True)

        # Save mask
        cv2.imwrite(str(out_dir / "mask_raw.png"), mask)
        cv2.imwrite(str(out_dir / "mask_refined.png"), mask_refined)

        # Process each text block
        blocks = []
        for i, blk in enumerate(blk_list):
            xyxy = blk.xyxy
            x1, y1, x2, y2 = map(int, xyxy)

            block_info = {
                'id': i,
                'x': x1,
                'y': y1,
                'width': x2 - x1,
                'height': y2 - y1,
                'language': blk.language if hasattr(blk, 'language') else 'unknown',
            }
            blocks.append(block_info)

            print(f"    #{i}: ({x1},{y1}) {x2-x1}x{y2-y1} lang={block_info['language']}")

        # Save visualization
        vis_img = img.copy()
        for blk in blk_list:
            x1, y1, x2, y2 = map(int, blk.xyxy)
            cv2.rectangle(vis_img, (x1, y1), (x2, y2), (0, 255, 0), 3)
            # Draw text lines if available
            if hasattr(blk, 'lines') and blk.lines is not None:
                for line in blk.lines:
                    try:
                        pts = np.array(line).reshape(-1, 2).astype(np.int32)
                        cv2.polylines(vis_img, [pts], True, (0, 0, 255), 2)
                    except Exception:
                        pass

        vis_path = out_dir / "detection_result.png"
        cv2.imwrite(str(vis_path), vis_img)

        # Save metadata
        result = {
            'panel': panel_name,
            'width': im_w,
            'height': im_h,
            'block_count': len(blocks),
            'blocks': blocks,
        }

        meta_path = out_dir / "ctd_result.json"
        with open(meta_path, 'w', encoding='utf-8') as f:
            json.dump(result, f, ensure_ascii=False, indent=2)

        print(f"  Output: {out_dir}")

        # Compare with YOLO results
        yolo_path = test_dir / f"{Path(panel_name).stem}_pipeline" / "yolo_cleaned.json"
        if yolo_path.exists():
            with open(yolo_path) as f:
                yolo_data = json.load(f)
            yolo_count = len(yolo_data.get('bubbles', []))
            print(f"\n  Comparison:")
            print(f"    YOLO (current): {yolo_count} bubbles")
            print(f"    CTD:            {len(blocks)} text blocks")

        # Also compare with raw YOLO
        yolo_raw_path = test_dir / f"{Path(panel_name).stem}_pipeline" / "yolo_raw.json"
        if yolo_raw_path.exists():
            with open(yolo_raw_path) as f:
                yolo_raw = json.load(f)
            print(f"    YOLO raw:       {len(yolo_raw.get('bubbles', []))} detections")


if __name__ == "__main__":
    test_ctd_on_panels()

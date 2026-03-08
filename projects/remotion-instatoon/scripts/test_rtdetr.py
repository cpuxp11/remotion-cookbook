#!/usr/bin/env python3
"""
Test RT-DETR-v2 (comic-translate) on our 3 webtoon panels.
Uses ONNX runtime for inference.
"""

import json
import sys
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort
from PIL import Image

# Classes from config.json
ID2LABEL = {0: "bubble", 1: "text_bubble", 2: "text_free"}


def preprocess(image: np.ndarray, input_size: int = 640) -> tuple:
    """Preprocess image for RT-DETR: resize + normalize."""
    h, w = image.shape[:2]
    img = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    img = cv2.resize(img, (input_size, input_size))
    img = img.astype(np.float32) / 255.0
    # Normalize with ImageNet mean/std
    mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
    std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
    img = (img - mean) / std
    # HWC -> CHW -> NCHW
    img = img.transpose(2, 0, 1)
    img = np.expand_dims(img, 0)
    return img, (h, w)


def postprocess(outputs, orig_size, conf_thresh=0.3):
    """Parse ONNX outputs into detections.

    This ONNX model outputs post-processed results directly:
    - labels: [1, 300] class indices
    - boxes: [1, 300, 4] in (cx, cy, w, h) normalized or (x1, y1, x2, y2)
    - scores: [1, 300] confidence scores
    """
    labels = outputs[0]   # [1, 300]
    boxes = outputs[1]    # [1, 300, 4]
    scores = outputs[2]   # [1, 300]

    h, w = orig_size

    detections = []
    for i in range(scores.shape[1]):
        score = float(scores[0, i])
        if score < conf_thresh:
            continue

        cls_id = int(labels[0, i])
        b = boxes[0, i]

        # Detect box format: if values > 1, they're absolute coords
        if b.max() > 2.0:
            # Absolute coords (x1, y1, x2, y2)
            x1, y1, x2, y2 = map(int, b)
        else:
            # Normalized (cx, cy, bw, bh) or (x1, y1, x2, y2)
            if b[2] > b[0] and b[3] > b[1]:
                # (x1, y1, x2, y2) normalized
                x1 = int(b[0] * w)
                y1 = int(b[1] * h)
                x2 = int(b[2] * w)
                y2 = int(b[3] * h)
            else:
                # (cx, cy, bw, bh) normalized
                cx, cy, bw, bh = b
                x1 = int((cx - bw / 2) * w)
                y1 = int((cy - bh / 2) * h)
                x2 = int((cx + bw / 2) * w)
                y2 = int((cy + bh / 2) * h)

        x1 = max(0, x1)
        y1 = max(0, y1)
        x2 = min(w, x2)
        y2 = min(h, y2)

        detections.append({
            'id': len(detections),
            'x': x1, 'y': y1,
            'width': x2 - x1, 'height': y2 - y1,
            'confidence': round(score, 3),
            'class': ID2LABEL.get(cls_id, str(cls_id)),
            'class_id': cls_id,
        })

    # Sort by y then x (reading order)
    detections.sort(key=lambda d: (d['y'], d['x']))
    for i, d in enumerate(detections):
        d['id'] = i

    return detections


def test_rtdetr():
    project_root = Path(__file__).parent.parent
    test_dir = project_root / "test_ocheol"
    model_path = project_root / "models" / "rt-detr" / "detector.onnx"

    panels = ["panel_008.jpg", "panel_028.jpg", "panel_030.jpg"]

    print(f"Loading RT-DETR-v2 ONNX: {model_path}")
    session = ort.InferenceSession(str(model_path))

    # Check input/output names
    inputs = session.get_inputs()
    outputs = session.get_outputs()
    print(f"  Inputs: {[(i.name, i.shape) for i in inputs]}")
    print(f"  Outputs: {[(o.name, o.shape) for o in outputs]}")

    input_name = inputs[0].name

    for panel_name in panels:
        panel_path = test_dir / panel_name
        if not panel_path.exists():
            print(f"\nSkipping {panel_name} (not found)")
            continue

        print(f"\n{'='*60}")
        print(f"Panel: {panel_name}")
        print(f"{'='*60}")

        img = cv2.imread(str(panel_path))
        im_h, im_w = img.shape[:2]
        print(f"  Size: {im_w}x{im_h}")

        # Preprocess
        img_input, orig_size = preprocess(img, input_size=640)

        # Build feed dict - model expects orig_target_sizes for box rescaling
        feed = {input_name: img_input}
        for inp in inputs[1:]:
            feed[inp.name] = np.array([[im_h, im_w]], dtype=np.int64)

        # Run inference
        results = session.run(None, feed)

        # Parse results
        detections = postprocess(results, orig_size, conf_thresh=0.3)

        print(f"  Detected: {len(detections)} objects")

        # Output dir
        out_dir = test_dir / f"{Path(panel_name).stem}_rtdetr"
        out_dir.mkdir(exist_ok=True)

        # Count by class
        class_counts = {}
        for d in detections:
            cls = d['class']
            class_counts[cls] = class_counts.get(cls, 0) + 1
            print(f"    #{d['id']}: ({d['x']},{d['y']}) {d['width']}x{d['height']} "
                  f"conf={d['confidence']} cls={cls}")

        print(f"  Class counts: {class_counts}")

        # Save visualization
        vis_img = img.copy()
        colors = {
            'bubble': (255, 200, 0),      # cyan
            'text_bubble': (0, 255, 0),    # green
            'text_free': (0, 0, 255),      # red (narration!)
        }
        for d in detections:
            x1, y1 = d['x'], d['y']
            x2, y2 = x1 + d['width'], y1 + d['height']
            color = colors.get(d['class'], (255, 255, 255))
            cv2.rectangle(vis_img, (x1, y1), (x2, y2), color, 3)
            label = f"#{d['id']} {d['class']} ({d['confidence']:.2f})"
            cv2.putText(vis_img, label, (x1, max(15, y1 - 8)),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)

        vis_path = out_dir / "detection_result.png"
        cv2.imwrite(str(vis_path), vis_img)

        # Save metadata
        result = {
            'panel': panel_name,
            'width': im_w,
            'height': im_h,
            'detection_count': len(detections),
            'class_counts': class_counts,
            'detections': detections,
        }

        meta_path = out_dir / "rtdetr_result.json"
        with open(meta_path, 'w', encoding='utf-8') as f:
            json.dump(result, f, ensure_ascii=False, indent=2)

        print(f"  Output: {out_dir}")

        # Compare with others
        yolo_path = test_dir / f"{Path(panel_name).stem}_pipeline" / "yolo_cleaned.json"
        ctd_path = test_dir / f"{Path(panel_name).stem}_ctd" / "ctd_result.json"

        print(f"\n  Comparison:")
        if yolo_path.exists():
            with open(yolo_path) as f:
                yolo_count = len(json.load(f).get('bubbles', []))
            print(f"    YOLO (current):  {yolo_count} bubbles")
        if ctd_path.exists():
            with open(ctd_path) as f:
                ctd_count = len(json.load(f).get('blocks', []))
            print(f"    CTD:             {ctd_count} text blocks")
        print(f"    RT-DETR-v2:      {len(detections)} detections ({class_counts})")


if __name__ == "__main__":
    test_rtdetr()

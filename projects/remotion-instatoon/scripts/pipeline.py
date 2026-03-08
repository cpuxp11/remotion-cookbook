#!/usr/bin/env python3
"""
Webtoon-to-Video full pipeline.

Runs: YOLO detect → postprocess → SAM extract → Gemini inpaint
Remaining steps (OCR, TTS, Remotion) handled separately.

Usage:
    # Single panel
    python pipeline.py test_ocheol/panel_008.jpg

    # Multiple panels
    python pipeline.py test_ocheol/panel_008.jpg test_ocheol/panel_028.jpg test_ocheol/panel_030.jpg

    # Directory of images
    python pipeline.py --dir test_ocheol/ --pattern "panel_0*.jpg"

    # Skip SAM (bbox crop only)
    python pipeline.py panel.jpg --bbox-only

    # Skip Gemini inpainting
    python pipeline.py panel.jpg --no-inpaint

Output structure:
    <image_stem>_pipeline/
        yolo_raw.json           # raw YOLO detections
        yolo_cleaned.json       # post-processed bboxes
        combined_mask.png       # SAM combined mask
        bubble_0_dialogue.png   # individual bubbles
        bubble_1_dialogue.png
        metadata.json           # bubble metadata
        background.png          # Gemini inpainted background
        validation.json         # inpaint quality report
"""

import json
import sys
import os
import glob
import argparse
from pathlib import Path

# Add scripts dir to path for imports
SCRIPT_DIR = Path(__file__).parent
sys.path.insert(0, str(SCRIPT_DIR))


def load_env():
    """Load .env from project root."""
    env_path = SCRIPT_DIR.parent / ".env"
    if env_path.exists():
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if '=' in line and not line.startswith('#'):
                    key, val = line.split('=', 1)
                    os.environ.setdefault(key.strip(), val.strip())


def step_ctd_detect(image_path: str, output_dir: Path, conf: float = 0.3) -> dict:
    """Step 1 (CTD): Text detection using comic-text-detector."""
    from detect_ctd import detect_text_blocks

    print(f"  [CTD] Detecting text blocks...")
    result = detect_text_blocks(image_path, conf_thresh=conf)

    # Save detection result
    detected_path = output_dir / "ctd_detected.json"
    with open(detected_path, 'w', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=2)

    print(f"  [CTD] Raw: {result['raw_count']} → Final: {len(result['bubbles'])} "
          f"(filtered: {result['filtered_count']})")
    for b in result['bubbles']:
        print(f"    #{b['id']}: {b['type']} ({b['x']},{b['y']}) {b['width']}x{b['height']}")

    return result


def step_yolo_detect(image_path: str, output_dir: Path, conf: float = 0.3) -> dict:
    """Step 1: YOLO detection + post-processing."""
    from ultralytics import YOLO
    from postprocess_yolo import postprocess_bubbles

    model_path = SCRIPT_DIR.parent / "models" / "comic-speech-bubble-detector.pt"
    if not model_path.exists():
        print(f"  [YOLO] Model not found: {model_path}")
        return {}

    model = YOLO(str(model_path))
    results = model(image_path, conf=conf, verbose=False)

    # Extract raw bubbles
    raw_bubbles = []
    if results and results[0].boxes is not None:
        for i, box in enumerate(results[0].boxes):
            x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
            raw_bubbles.append({
                'id': i,
                'x': x1, 'y': y1,
                'width': x2 - x1, 'height': y2 - y1,
                'confidence': round(float(box.conf[0]), 3),
                'class': results[0].names.get(int(box.cls[0]), 'unknown'),
            })

    from PIL import Image
    img = Image.open(image_path)
    img_w, img_h = img.size

    # Save raw
    raw_path = output_dir / "yolo_raw.json"
    with open(raw_path, 'w') as f:
        json.dump({'bubbles': raw_bubbles, 'width': img_w, 'height': img_h}, f, indent=2)
    print(f"  [YOLO] Raw: {len(raw_bubbles)} detections → {raw_path}")

    # Post-process
    result = postprocess_bubbles(raw_bubbles, image_path=image_path, img_w=img_w, img_h=img_h)

    cleaned_path = output_dir / "yolo_cleaned.json"
    cleaned_data = {
        'bubbles': result['bubbles'],
        'width': img_w,
        'height': img_h,
        'postprocess': {
            'original_count': len(raw_bubbles),
            'merged_count': result['merged_count'],
            'removed_count': len(result['removed']),
            'final_count': len(result['bubbles']),
            'flags': result['flags'],
        }
    }
    with open(cleaned_path, 'w') as f:
        json.dump(cleaned_data, f, ensure_ascii=False, indent=2)
    print(f"  [YOLO] Cleaned: {len(result['bubbles'])} bubbles → {cleaned_path}")

    return cleaned_data


def step_sam_extract(image_path: str, cleaned_json: Path, output_dir: Path, bbox_only: bool = False) -> dict:
    """Step 2: SAM mask + bubble extraction."""
    from sam_extract import process_panel, find_sam_model

    sam_path = "" if bbox_only else find_sam_model(SCRIPT_DIR)

    metadata = process_panel(
        image_path=image_path,
        bubbles_json=str(cleaned_json),
        output_dir=str(output_dir),
        bbox_only=bbox_only,
        sam_checkpoint=sam_path,
    )
    return metadata


def step_gemini_inpaint(image_path: str, mask_path: str, output_path: str, validate: bool = True) -> dict:
    """Step 3: Gemini background inpainting."""
    from gemini_inpaint import inpaint_with_gemini, validate_inpaint

    result_path = inpaint_with_gemini(
        image_path=image_path,
        mask_path=mask_path,
        output_path=output_path,
        upscale=True,
    )

    report = {}
    if result_path and validate:
        try:
            report = validate_inpaint(image_path, result_path, mask_path)
        except Exception as e:
            print(f"  [validate] Error: {e}")
            report = {'quality': 'unknown', 'error': str(e)}

    return report


def process_panel(
    image_path: str,
    output_base: str = "",
    conf: float = 0.3,
    bbox_only: bool = False,
    skip_inpaint: bool = False,
    detector: str = "ctd",
) -> dict:
    """Run full pipeline on a single panel."""
    img_path = Path(image_path)
    panel_name = img_path.stem

    if output_base:
        output_dir = Path(output_base)
    else:
        output_dir = img_path.parent / f"{panel_name}_pipeline"

    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"  PIPELINE: {panel_name} (detector: {detector})")
    print(f"  Output: {output_dir}")
    print(f"{'='*60}")

    # Step 1: Detection
    if detector == "ctd":
        print(f"\n--- Step 1: CTD Detection ---")
        detect_result = step_ctd_detect(image_path, output_dir, conf)
    else:
        print(f"\n--- Step 1: YOLO Detection ---")
        detect_result = step_yolo_detect(image_path, output_dir, conf)

    if not detect_result or not detect_result.get('bubbles'):
        print(f"  No bubbles detected, skipping remaining steps")
        return {'panel': panel_name, 'status': 'no_bubbles'}

    # Write bubbles to cleaned json for SAM (same format regardless of detector)
    cleaned_path = output_dir / "detected_cleaned.json"
    with open(cleaned_path, 'w', encoding='utf-8') as f:
        json.dump({
            'bubbles': detect_result['bubbles'],
            'width': detect_result['width'],
            'height': detect_result['height'],
        }, f, ensure_ascii=False, indent=2)

    # Step 2: SAM Extract
    print(f"\n--- Step 2: SAM Extraction ---")
    sam_metadata = step_sam_extract(image_path, cleaned_path, output_dir, bbox_only)

    # Step 3: Gemini Inpaint
    validation = {}
    if not skip_inpaint:
        mask_path = output_dir / "combined_mask.png"
        bg_path = output_dir / "background.png"

        if mask_path.exists():
            print(f"\n--- Step 3: Gemini Inpainting ---")
            validation = step_gemini_inpaint(
                image_path=image_path,
                mask_path=str(mask_path),
                output_path=str(bg_path),
            )
        else:
            print(f"\n--- Step 3: Skipped (no mask) ---")
    else:
        print(f"\n--- Step 3: Skipped (--no-inpaint) ---")

    # Save pipeline summary
    summary = {
        'panel': panel_name,
        'status': 'complete',
        'detector': detector,
        'detection': {
            'raw_count': detect_result.get('raw_count', detect_result.get('postprocess', {}).get('original_count', 0)),
            'final_count': len(detect_result['bubbles']),
        },
        'sam': {
            'bubble_count': sam_metadata.get('bubble_count', 0),
            'used_sam': sam_metadata.get('used_sam', False),
        },
        'inpaint': validation,
    }

    summary_path = output_dir / "pipeline_summary.json"
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"  DONE: {panel_name}")
    print(f"  Bubbles: {summary['sam']['bubble_count']}")
    print(f"  Summary: {summary_path}")
    print(f"{'='*60}")

    return summary


def main():
    parser = argparse.ArgumentParser(description="Webtoon-to-Video pipeline")
    parser.add_argument('images', nargs='*', help='Panel images')
    parser.add_argument('--dir', type=str, help='Directory of images')
    parser.add_argument('--pattern', type=str, default='*.jpg', help='Glob pattern for --dir')
    parser.add_argument('--output', type=str, help='Base output directory')
    parser.add_argument('--conf', type=float, default=0.3, help='YOLO confidence')
    parser.add_argument('--bbox-only', action='store_true', help='Skip SAM')
    parser.add_argument('--no-inpaint', action='store_true', help='Skip Gemini inpainting')
    parser.add_argument('--detector', choices=['ctd', 'yolo'], default='ctd',
                        help='Detection model (default: ctd)')
    args = parser.parse_args()

    load_env()

    # Collect image paths
    images = []
    if args.images:
        images = args.images
    elif args.dir:
        images = sorted(glob.glob(os.path.join(args.dir, args.pattern)))

    if not images:
        parser.print_help()
        sys.exit(1)

    print(f"Pipeline: {len(images)} panel(s)")

    all_results = []
    for img_path in images:
        if not Path(img_path).exists():
            print(f"  Skipping (not found): {img_path}")
            continue

        output_base = ""
        if args.output:
            panel_name = Path(img_path).stem
            output_base = os.path.join(args.output, f"{panel_name}_pipeline")

        result = process_panel(
            image_path=img_path,
            output_base=output_base,
            conf=args.conf,
            bbox_only=args.bbox_only,
            skip_inpaint=args.no_inpaint,
            detector=args.detector,
        )
        all_results.append(result)

    # Print final summary
    print(f"\n{'='*60}")
    print(f"  ALL DONE: {len(all_results)} panels processed")
    for r in all_results:
        status = r.get('status', 'unknown')
        flags = r.get('flags', [])
        flag_str = f" ⚠ {flags}" if flags else ""
        print(f"    {r['panel']}: {status}{flag_str}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

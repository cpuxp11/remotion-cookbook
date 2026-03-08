#!/usr/bin/env python3
"""
Bridge script: converts image-based bubble detection output
to the format expected by existing TTS + Remotion pipeline.

Steps:
1. OCR each bubble image (EasyOCR)
2. Generate detection_summary.json (for Remotion)
3. Generate tts_script.json (for TTS)
4. Copy files to expected directory structure

Usage:
    python bridge_image_pipeline.py <project_name> \
        --bubbles <panel_split_dir> \
        --background <background_image>

Example:
    python bridge_image_pipeline.py test_comic \
        --bubbles test_images_yolo/panel_003_split \
        --background test_images_yolo/qwen_layers_7/merged_no_bubbles.png
"""

import json
import sys
import os
import re
import shutil
import argparse
from pathlib import Path

try:
    import easyocr
except ImportError:
    print("easyocr not installed. Run: pip install easyocr")
    sys.exit(1)

try:
    from PIL import Image
except ImportError:
    print("Pillow not installed. Run: pip install Pillow")
    sys.exit(1)


def ocr_bubble(reader, image_path: Path) -> str:
    """OCR a single bubble image and return extracted text."""
    results = reader.readtext(str(image_path))
    if not results:
        return ""
    # Combine all detected text blocks, sorted by Y position
    results.sort(key=lambda r: r[0][0][1])  # sort by top-left Y
    texts = [r[1] for r in results]
    return " ".join(texts).strip()


def main():
    parser = argparse.ArgumentParser(
        description="Bridge image pipeline output to existing TTS/Remotion format"
    )
    parser.add_argument("project_name", help="Project name for output directories")
    parser.add_argument("--bubbles", required=True, help="Panel split directory with bubble PNGs + metadata.json")
    parser.add_argument("--background", required=True, help="Background image (no bubbles)")
    parser.add_argument("--lang", default="ko,en", help="OCR languages (comma-separated, default: ko,en)")
    parser.add_argument("--skip-ocr", action="store_true", help="Skip OCR (use placeholder text)")
    args = parser.parse_args()

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    bubbles_dir = Path(args.bubbles)
    if not bubbles_dir.is_absolute():
        bubbles_dir = project_root / args.bubbles

    bg_path = Path(args.background)
    if not bg_path.is_absolute():
        bg_path = project_root / args.background

    project_name = args.project_name

    # Validate inputs
    metadata_path = bubbles_dir / "metadata.json"
    if not metadata_path.exists():
        print(f"metadata.json not found in {bubbles_dir}")
        sys.exit(1)
    if not bg_path.exists():
        print(f"Background image not found: {bg_path}")
        sys.exit(1)

    # Load metadata
    with open(metadata_path, "r", encoding="utf-8") as f:
        metadata = json.load(f)

    panel_name = metadata["panel"]
    bubbles = metadata["bubbles"]
    panel_width = metadata["width"]
    panel_height = metadata["height"]

    print(f"{'='*60}")
    print(f"Bridge Pipeline: {project_name}")
    print(f"  Panel: {panel_name}")
    print(f"  Bubbles: {len(bubbles)}")
    print(f"  Size: {panel_width}x{panel_height}")
    print(f"{'='*60}")

    # ── Step 1: OCR ──
    ocr_texts = {}
    if not args.skip_ocr:
        print(f"\n[1/4] OCR - extracting text from bubbles...")
        langs = args.lang.split(",")
        reader = easyocr.Reader(langs, gpu=False)

        for bubble in bubbles:
            img_path = bubbles_dir / bubble["filename"]
            if not img_path.exists():
                print(f"  Warning: {bubble['filename']} not found")
                ocr_texts[bubble["id"]] = f"bubble_{bubble['id']}"
                continue

            text = ocr_bubble(reader, img_path)
            ocr_texts[bubble["id"]] = text
            btype = bubble.get("type", "unknown")
            print(f"  #{bubble['id']} [{btype}]: {text[:60]}{'...' if len(text)>60 else ''}")
    else:
        print(f"\n[1/4] OCR skipped - using placeholder text")
        for bubble in bubbles:
            ocr_texts[bubble["id"]] = f"bubble_{bubble['id']}"

    # ── Step 2: Create directory structure ──
    print(f"\n[2/4] Creating directory structure...")

    # detected_bubbles_<project>/<panel>/ - bubble PNGs + detection_summary.json
    det_dir = project_root / "public" / f"detected_bubbles_{project_name}"
    panel_det_dir = det_dir / panel_name
    panel_det_dir.mkdir(parents=True, exist_ok=True)

    # psd_layers_<project>/<panel>/ - background image
    layers_dir = project_root / "public" / f"psd_layers_{project_name}"
    panel_layers_dir = layers_dir / panel_name
    panel_layers_dir.mkdir(parents=True, exist_ok=True)

    # text_layers_<project>/ - tts_script.json
    text_dir = project_root / "public" / f"text_layers_{project_name}"
    text_dir.mkdir(parents=True, exist_ok=True)

    # Copy bubble PNGs
    for bubble in bubbles:
        src = bubbles_dir / bubble["filename"]
        if src.exists():
            shutil.copy2(src, panel_det_dir / bubble["filename"])

    # Copy background
    bg_dest = panel_layers_dir / "background_no_bubbles.png"
    shutil.copy2(bg_path, bg_dest)
    print(f"  Background: {bg_dest}")

    # ── Step 3: Generate detection_summary.json ──
    print(f"\n[3/4] Generating detection_summary.json...")

    extracted_layers = []
    for bubble in bubbles:
        text = ocr_texts.get(bubble["id"], "")
        extracted_layers.append({
            "id": bubble["id"],
            "name": text,  # name = OCR text (used for TTS matching)
            "filename": bubble["filename"],
            "x": bubble["x"],
            "y": bubble["y"],
            "width": bubble["width"],
            "height": bubble["height"],
            "confidence": bubble.get("confidence", 0.9),
            "detected_text": text,
            "display_only": False,
        })

    detection_summary = {
        "total_panels": 1,
        "panels": [
            {
                "panel": panel_name,
                "width": panel_width,
                "height": panel_height,
                "detected_regions": len(extracted_layers),
                "extracted_layers": extracted_layers,
            }
        ],
    }

    det_summary_path = det_dir / "detection_summary.json"
    with open(det_summary_path, "w", encoding="utf-8") as f:
        json.dump(detection_summary, f, ensure_ascii=False, indent=2)
    print(f"  Saved: {det_summary_path}")

    # ── Step 4: Generate tts_script.json ──
    print(f"\n[4/4] Generating tts_script.json...")

    dialogues = []
    for bubble in bubbles:
        text = ocr_texts.get(bubble["id"], "")
        if not text:
            continue
        dialogues.append({
            "id": bubble["id"],
            "text": text,
            "type": bubble.get("type", "dialogue"),
        })

    tts_script = {
        "project": project_name,
        "total_panels": 1,
        "total_dialogues": len(dialogues),
        "panels": [
            {
                "panel_id": panel_name,
                "is_static": False,
                "is_skipped": False,
                "dialogues": dialogues,
            }
        ],
    }

    tts_path = text_dir / "tts_script.json"
    with open(tts_path, "w", encoding="utf-8") as f:
        json.dump(tts_script, f, ensure_ascii=False, indent=2)
    print(f"  Saved: {tts_path}")

    # ── Summary ──
    print(f"\n{'='*60}")
    print(f"Bridge complete!")
    print(f"  detection_summary: {det_summary_path}")
    print(f"  tts_script:        {tts_path}")
    print(f"  bubble images:     {panel_det_dir}/")
    print(f"  background:        {bg_dest}")
    print(f"\nNext steps:")
    print(f"  1. TTS:      python scripts/generate_tts.py {project_name}")
    print(f"  2. Remotion: python scripts/generate_remotion_component.py {project_name}")
    print(f"  3. Render:   npx remotion render src/index.ts <ComponentName>")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

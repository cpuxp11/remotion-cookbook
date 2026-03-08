#!/usr/bin/env python3
"""
SAM-based bubble mask generator and extractor.

Takes YOLO cleaned bboxes → generates SAM masks → extracts individual bubbles as transparent PNGs.

Usage:
    # Single panel
    python sam_extract.py test_ocheol/panel_008.jpg test_ocheol/panel_008_yolo_cleaned.json

    # With custom output dir
    python sam_extract.py panel.jpg panel_cleaned.json --output test_ocheol/panel_split

    # Skip SAM, use bbox crop only (fallback mode)
    python sam_extract.py panel.jpg panel_cleaned.json --bbox-only

Output:
    <output_dir>/
        combined_mask.png          # all bubbles merged mask
        bubble_0_dialogue.png      # individual bubble (transparent)
        bubble_1_dialogue.png
        ...
        metadata.json              # bubble coords + filenames
"""

import json
import sys
import argparse
from pathlib import Path

try:
    from PIL import Image
    import numpy as np
except ImportError:
    print("Requires: pip install Pillow numpy")
    sys.exit(1)

try:
    import torch
    from segment_anything import sam_model_registry, SamPredictor
    HAS_SAM = True
except ImportError:
    HAS_SAM = False


def find_sam_model(script_dir: Path) -> str:
    """Find SAM model checkpoint."""
    candidates = [
        script_dir.parent / "models" / "sam_vit_b.pth",
        script_dir.parent / "models" / "sam" / "model.safetensors",
        Path.home() / ".cache" / "sam" / "sam_vit_b.pth",
    ]
    for p in candidates:
        if p.exists():
            return str(p)
    return ""


def generate_sam_mask(image: Image.Image, bbox: dict, predictor, box_padding: int = 60) -> np.ndarray:
    """Generate SAM mask for a single bbox with padding for tails/edges."""
    img_w, img_h = image.size
    x1 = max(0, bbox['x'] - box_padding)
    y1 = max(0, bbox['y'] - box_padding)
    x2 = min(img_w, bbox['x'] + bbox['width'] + box_padding)
    y2 = min(img_h, bbox['y'] + bbox['height'] + box_padding)

    box = np.array([x1, y1, x2, y2])
    masks, scores, _ = predictor.predict(
        box=box,
        multimask_output=True,
    )

    # Pick best mask
    best_idx = scores.argmax()
    return masks[best_idx]


def generate_bbox_mask(img_w: int, img_h: int, bbox: dict) -> np.ndarray:
    """Fallback: simple rectangular mask from bbox."""
    mask = np.zeros((img_h, img_w), dtype=bool)
    x1 = max(0, bbox['x'])
    y1 = max(0, bbox['y'])
    x2 = min(img_w, bbox['x'] + bbox['width'])
    y2 = min(img_h, bbox['y'] + bbox['height'])
    mask[y1:y2, x1:x2] = True
    return mask


def extract_bubble_png(image: Image.Image, mask: np.ndarray, bbox: dict, padding: int = 15) -> Image.Image:
    """Extract bubble as transparent PNG using SAM mask's actual bounds."""
    img_arr = np.array(image.convert('RGBA'))

    # Apply mask as alpha
    alpha = (mask.astype(np.uint8) * 255)
    result = img_arr.copy()
    result[:, :, 3] = alpha

    # Use SAM mask's actual bounding box instead of YOLO bbox
    rows = np.any(mask, axis=1)
    cols = np.any(mask, axis=0)
    if rows.any() and cols.any():
        my1, my2 = np.where(rows)[0][[0, -1]]
        mx1, mx2 = np.where(cols)[0][[0, -1]]
        x1 = max(0, mx1 - padding)
        y1 = max(0, my1 - padding)
        x2 = min(image.width, mx2 + padding)
        y2 = min(image.height, my2 + padding)
    else:
        # Fallback to bbox
        x1 = max(0, bbox['x'] - padding)
        y1 = max(0, bbox['y'] - padding)
        x2 = min(image.width, bbox['x'] + bbox['width'] + padding)
        y2 = min(image.height, bbox['y'] + bbox['height'] + padding)

    cropped = result[y1:y2, x1:x2]
    return Image.fromarray(cropped)


def process_panel(
    image_path: str,
    bubbles_json: str,
    output_dir: str,
    bbox_only: bool = False,
    sam_checkpoint: str = "",
) -> dict:
    """
    Full SAM extraction pipeline for one panel.

    Returns metadata dict.
    """
    img = Image.open(image_path).convert('RGB')
    img_w, img_h = img.size

    with open(bubbles_json, 'r') as f:
        data = json.load(f)

    bubbles = data.get('bubbles', [])
    panel_name = Path(image_path).stem
    out = Path(output_dir)
    out.mkdir(parents=True, exist_ok=True)

    print(f"\n  [sam_extract] Panel: {panel_name}")
    print(f"  [sam_extract] Bubbles: {len(bubbles)}")

    # Initialize SAM if available and not bbox-only
    predictor = None
    use_sam = HAS_SAM and not bbox_only and sam_checkpoint

    if use_sam:
        print(f"  [sam_extract] Loading SAM: {Path(sam_checkpoint).name}")
        device = 'mps' if torch.backends.mps.is_available() else 'cpu'
        sam = sam_model_registry['vit_b'](checkpoint=sam_checkpoint)
        sam.to(device)
        predictor = SamPredictor(sam)
        predictor.set_image(np.array(img))
        print(f"  [sam_extract] SAM ready (device: {device})")
    elif not bbox_only:
        print(f"  [sam_extract] SAM not available, using bbox crop fallback")

    # Generate masks and extract bubbles
    combined_mask = np.zeros((img_h, img_w), dtype=bool)
    extracted = []

    for b in bubbles:
        bid = b['id']
        b_type = b.get('type', 'dialogue')
        is_narration = b_type == 'narration'

        # Narration boxes: always use bbox crop (SAM grabs too much background)
        # Dialogue bubbles: use SAM for accurate mask
        if is_narration:
            mask = generate_bbox_mask(img_w, img_h, b)
            used_sam_for_this = False
        elif use_sam:
            try:
                mask = generate_sam_mask(img, b, predictor)
                used_sam_for_this = True
            except Exception as e:
                print(f"  [sam_extract] SAM failed for #{bid}: {e}, using bbox fallback")
                mask = generate_bbox_mask(img_w, img_h, b)
                used_sam_for_this = False
        else:
            mask = generate_bbox_mask(img_w, img_h, b)
            used_sam_for_this = False

        # Add to combined mask
        combined_mask |= mask

        # Extract as transparent PNG
        bubble_png = extract_bubble_png(img, mask, b)
        suffix = 'narration' if is_narration else 'dialogue'
        filename = f"bubble_{bid}_{suffix}.png"
        bubble_png.save(out / filename)

        extracted.append({
            'id': bid,
            'filename': filename,
            'x': b['x'],
            'y': b['y'],
            'width': b['width'],
            'height': b['height'],
            'confidence': b.get('confidence', 0),
            'class': b.get('class', 'text_bubble'),
            'type': b_type,
            'merged_from': b.get('merged_from'),
            'used_sam': used_sam_for_this,
        })

        sam_label = "SAM" if used_sam_for_this else "bbox"
        print(f"    #{bid}: {filename} ({bubble_png.size[0]}x{bubble_png.size[1]}) [{sam_label}]")

    # Save combined mask
    mask_img = Image.fromarray((combined_mask.astype(np.uint8) * 255))
    mask_path = out / "combined_mask.png"
    mask_img.save(mask_path)
    print(f"  [sam_extract] Combined mask: {mask_path}")

    # Save metadata
    metadata = {
        'panel': panel_name,
        'width': img_w,
        'height': img_h,
        'bubble_count': len(extracted),
        'used_sam': use_sam,
        'bubbles': extracted,
    }

    meta_path = out / "metadata.json"
    with open(meta_path, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

    print(f"  [sam_extract] Metadata: {meta_path}")
    return metadata


def main():
    parser = argparse.ArgumentParser(description="SAM bubble extractor")
    parser.add_argument('image', help='Panel image (jpg/png)')
    parser.add_argument('bubbles_json', help='Cleaned YOLO JSON')
    parser.add_argument('--output', type=str, help='Output directory')
    parser.add_argument('--bbox-only', action='store_true', help='Skip SAM, use bbox crop')
    parser.add_argument('--sam-model', type=str, help='SAM checkpoint path')
    args = parser.parse_args()

    script_dir = Path(__file__).parent

    # Determine SAM model path
    sam_path = args.sam_model or find_sam_model(script_dir)

    # Determine output dir
    image_path = Path(args.image)
    if args.output:
        output_dir = args.output
    else:
        output_dir = str(image_path.parent / f"{image_path.stem}_split")

    process_panel(
        image_path=args.image,
        bubbles_json=args.bubbles_json,
        output_dir=output_dir,
        bbox_only=args.bbox_only,
        sam_checkpoint=sam_path,
    )

    print(f"\n  Done! Output: {output_dir}")


if __name__ == "__main__":
    main()

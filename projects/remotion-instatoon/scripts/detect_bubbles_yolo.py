#!/usr/bin/env python3
"""
YOLO-based speech bubble detector for comic/webtoon images.

Works with general images (PNG/JPG) - no PSD required.
Optionally removes bubbles via inpainting API (fal.ai).

Usage:
    # Detect only
    python detect_bubbles_yolo.py <image_dir>

    # Detect + inpaint (remove bubbles)
    python detect_bubbles_yolo.py <image_dir> --inpaint

    # Custom model
    python detect_bubbles_yolo.py <image_dir> --model path/to/best.pt

    # Single image
    python detect_bubbles_yolo.py --single image.png

Output format matches existing pipeline (detection_summary.json).
"""

import json
import sys
import os
import re
import base64
import argparse
from pathlib import Path
from io import BytesIO

try:
    from ultralytics import YOLO
except ImportError:
    print("ultralytics not installed. Run: pip install ultralytics")
    sys.exit(1)

try:
    from PIL import Image, ImageDraw
except ImportError:
    print("Pillow not installed. Run: pip install Pillow")
    sys.exit(1)

try:
    from postprocess_yolo import postprocess_bubbles
    HAS_POSTPROCESS = True
except ImportError:
    HAS_POSTPROCESS = False


# Default YOLO model for comic bubble detection
# Users can train custom model or use pretrained weights
DEFAULT_MODEL = "yolov8n.pt"  # Will be replaced with bubble-specific model

# Inpainting API config
INPAINT_API_URL = os.getenv("INPAINT_API_URL", "https://fal.run/fal-ai/fast-turbo-diffusion/image-to-image")
INPAINT_API_KEY = os.getenv("FAL_KEY", "")


def sanitize_filename(name: str) -> str:
    sanitized = re.sub(r'[<>:"/\\|?*]', '_', name)
    sanitized = sanitized.replace(' ', '_')
    sanitized = re.sub(r'_+', '_', sanitized)
    return sanitized[:80]


def detect_bubbles(image_path: Path, model: YOLO, conf: float = 0.3) -> list:
    """
    Detect speech bubbles in an image using YOLO.
    Returns list of bubble bounding boxes.
    """
    results = model(str(image_path), conf=conf, verbose=False)

    bubbles = []
    if not results or len(results) == 0:
        return bubbles

    result = results[0]
    if result.boxes is None:
        return bubbles

    for i, box in enumerate(result.boxes):
        x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
        conf_val = float(box.conf[0])
        cls_id = int(box.cls[0])
        cls_name = result.names.get(cls_id, str(cls_id))

        bubbles.append({
            'id': i,
            'x': x1,
            'y': y1,
            'width': x2 - x1,
            'height': y2 - y1,
            'confidence': round(conf_val, 3),
            'class': cls_name,
        })

    # Sort by Y then X (reading order)
    bubbles.sort(key=lambda b: (b['y'], b['x']))
    for idx, b in enumerate(bubbles):
        b['id'] = idx

    # Post-process: merge overlapping + filter noise
    if HAS_POSTPROCESS and not getattr(detect_bubbles, '_skip_postprocess', False):
        result = postprocess_bubbles(
            bubbles,
            image_path=str(image_path),
        )
        bubbles = result['bubbles']

    return bubbles


def crop_bubble(image: Image.Image, bubble: dict, padding: int = 10) -> Image.Image:
    """Crop a bubble region from the image with optional padding."""
    x1 = max(0, bubble['x'] - padding)
    y1 = max(0, bubble['y'] - padding)
    x2 = min(image.width, bubble['x'] + bubble['width'] + padding)
    y2 = min(image.height, bubble['y'] + bubble['height'] + padding)
    return image.crop((x1, y1, x2, y2))


def create_bubble_mask(image_size: tuple, bubble: dict, padding: int = 10) -> Image.Image:
    """Create a binary mask for the bubble region."""
    mask = Image.new('L', image_size, 0)
    draw = ImageDraw.Draw(mask)
    x1 = max(0, bubble['x'] - padding)
    y1 = max(0, bubble['y'] - padding)
    x2 = min(image_size[0], bubble['x'] + bubble['width'] + padding)
    y2 = min(image_size[1], bubble['y'] + bubble['height'] + padding)
    draw.rectangle([x1, y1, x2, y2], fill=255)
    return mask


def inpaint_bubble_local(image: Image.Image, bubble: dict, padding: int = 10) -> Image.Image:
    """
    Simple local inpainting using PIL (no API needed).
    Fills bubble region with surrounding color average.
    Good enough for testing; use API for production quality.
    """
    x1 = max(0, bubble['x'] - padding)
    y1 = max(0, bubble['y'] - padding)
    x2 = min(image.width, bubble['x'] + bubble['width'] + padding)
    y2 = min(image.height, bubble['y'] + bubble['height'] + padding)

    # Sample border pixels for average color
    border_pixels = []
    border_w = 5

    # Top border
    for x in range(x1, x2):
        for y in range(max(0, y1 - border_w), y1):
            border_pixels.append(image.getpixel((x, y)))
    # Bottom border
    for x in range(x1, x2):
        for y in range(y2, min(image.height, y2 + border_w)):
            border_pixels.append(image.getpixel((x, y)))

    if border_pixels:
        # Average color
        if isinstance(border_pixels[0], tuple):
            channels = len(border_pixels[0])
            avg = tuple(
                int(sum(p[c] for p in border_pixels) / len(border_pixels))
                for c in range(channels)
            )
        else:
            avg = int(sum(border_pixels) / len(border_pixels))

        result = image.copy()
        draw = ImageDraw.Draw(result)
        draw.rectangle([x1, y1, x2, y2], fill=avg)
        return result

    return image


def inpaint_bubble_api(image: Image.Image, bubble: dict, padding: int = 10) -> Image.Image:
    """
    Inpaint bubble using fal.ai API.
    Requires FAL_KEY environment variable.
    """
    try:
        import requests
    except ImportError:
        print("requests not installed for API inpainting, falling back to local")
        return inpaint_bubble_local(image, bubble, padding)

    if not INPAINT_API_KEY:
        print("FAL_KEY not set, falling back to local inpainting")
        return inpaint_bubble_local(image, bubble, padding)

    # Encode image
    buf = BytesIO()
    image.save(buf, format='PNG')
    img_b64 = base64.b64encode(buf.getvalue()).decode()

    # Create mask
    mask = create_bubble_mask((image.width, image.height), bubble, padding)
    mask_buf = BytesIO()
    mask.save(mask_buf, format='PNG')
    mask_b64 = base64.b64encode(mask_buf.getvalue()).decode()

    headers = {
        'Authorization': f'Key {INPAINT_API_KEY}',
        'Content-Type': 'application/json',
    }

    payload = {
        'image_url': f'data:image/png;base64,{img_b64}',
        'mask_url': f'data:image/png;base64,{mask_b64}',
        'prompt': 'clean webtoon background, no text, no speech bubble',
        'strength': 0.85,
    }

    try:
        resp = requests.post(INPAINT_API_URL, json=payload, headers=headers, timeout=30)
        resp.raise_for_status()
        result_data = resp.json()

        # fal.ai returns image URL
        if 'images' in result_data and result_data['images']:
            img_url = result_data['images'][0]['url']
            img_resp = requests.get(img_url, timeout=15)
            return Image.open(BytesIO(img_resp.content))

    except Exception as e:
        print(f"    API inpaint failed: {e}, falling back to local")

    return inpaint_bubble_local(image, bubble, padding)


def save_visualization(image_path: Path, bubbles: list, output_path: Path):
    """Save image with bubble bounding boxes drawn."""
    img = Image.open(image_path).convert('RGB')
    draw = ImageDraw.Draw(img)

    for b in bubbles:
        x1, y1 = b['x'], b['y']
        x2, y2 = x1 + b['width'], y1 + b['height']
        draw.rectangle([x1, y1, x2, y2], outline='lime', width=3)
        label = f"#{b['id']} ({b['confidence']:.2f})"
        draw.text((x1, max(0, y1 - 15)), label, fill='lime')

    img.save(output_path)


def process_single_image(
    image_path: Path,
    model: YOLO,
    output_dir: Path,
    conf: float = 0.3,
    do_inpaint: bool = False,
    use_api: bool = False,
) -> dict:
    """Process a single image: detect bubbles, optionally inpaint."""
    panel_name = image_path.stem
    panel_output = output_dir / sanitize_filename(panel_name)
    panel_output.mkdir(parents=True, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"Processing: {image_path.name}")
    print(f"{'='*60}")

    # 1. Detect bubbles
    bubbles = detect_bubbles(image_path, model, conf)
    print(f"  Detected: {len(bubbles)} bubbles")

    for b in bubbles:
        print(f"    #{b['id']}: ({b['x']},{b['y']}) {b['width']}x{b['height']} "
              f"conf={b['confidence']} cls={b['class']}")

    # 2. Save visualization
    vis_path = panel_output / "detection_result.png"
    save_visualization(image_path, bubbles, vis_path)

    # 3. Extract bubble crops
    img = Image.open(image_path).convert('RGBA')
    extracted = []

    for b in bubbles:
        crop = crop_bubble(img, b)
        crop_filename = f"{b['id']:02d}_bubble.png"
        crop.save(panel_output / crop_filename)

        extracted.append({
            'id': b['id'],
            'filename': crop_filename,
            'x': b['x'],
            'y': b['y'],
            'width': b['width'],
            'height': b['height'],
            'confidence': b['confidence'],
            'class': b['class'],
            'display_only': False,
        })

    # 4. Inpaint (optional)
    if do_inpaint and bubbles:
        print(f"  Inpainting {len(bubbles)} bubbles...")
        clean_img = img.copy().convert('RGB')

        for b in bubbles:
            if use_api:
                clean_img = inpaint_bubble_api(clean_img, b)
            else:
                clean_img = inpaint_bubble_local(clean_img, b)

        bg_path = panel_output / "background_no_bubbles.png"
        clean_img.save(bg_path)
        print(f"  Saved clean background: {bg_path}")

    # 5. Save metadata
    metadata = {
        'panel': panel_name,
        'width': img.width,
        'height': img.height,
        'detected_regions': len(bubbles),
        'extracted_layers': extracted,
    }

    meta_path = panel_output / "metadata.json"
    with open(meta_path, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

    return metadata


def main():
    parser = argparse.ArgumentParser(description="YOLO speech bubble detector for comics/webtoons")
    parser.add_argument('input_dir', nargs='?', help='Directory containing images')
    parser.add_argument('--single', type=str, help='Process a single image')
    parser.add_argument('--model', type=str, default=DEFAULT_MODEL, help='YOLO model path')
    parser.add_argument('--conf', type=float, default=0.3, help='Detection confidence threshold')
    parser.add_argument('--inpaint', action='store_true', help='Enable bubble removal via inpainting')
    parser.add_argument('--api', action='store_true', help='Use API for inpainting (requires FAL_KEY)')
    parser.add_argument('--output', type=str, help='Output directory (default: auto)')
    parser.add_argument('--no-postprocess', action='store_true', help='Skip post-processing (merge/filter)')
    args = parser.parse_args()

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # Load YOLO model
    print(f"Loading YOLO model: {args.model}")
    model = YOLO(args.model)

    # Disable postprocess if requested
    if args.no_postprocess:
        detect_bubbles._skip_postprocess = True

    if args.single:
        # Single image mode
        image_path = Path(args.single)
        if not image_path.exists():
            print(f"Image not found: {image_path}")
            sys.exit(1)

        output_dir = Path(args.output) if args.output else project_root / "public" / "detected_bubbles_single"
        output_dir.mkdir(parents=True, exist_ok=True)

        result = process_single_image(image_path, model, output_dir, args.conf, args.inpaint, args.api)

        summary = {'total_panels': 1, 'panels': [result]}
        summary_path = output_dir / "detection_summary.json"
        with open(summary_path, 'w', encoding='utf-8') as f:
            json.dump(summary, f, ensure_ascii=False, indent=2)

        print(f"\nDone! Output: {output_dir}")
        return

    if not args.input_dir:
        parser.print_help()
        sys.exit(1)

    # Directory mode
    input_dir = Path(args.input_dir)
    if not input_dir.is_absolute():
        input_dir = project_root / args.input_dir

    if not input_dir.exists():
        print(f"Directory not found: {input_dir}")
        sys.exit(1)

    # Find images
    extensions = {'.png', '.jpg', '.jpeg', '.webp', '.bmp'}
    images = sorted([
        f for f in input_dir.iterdir()
        if f.suffix.lower() in extensions and not f.name.startswith('.')
    ])

    if not images:
        print(f"No images found in {input_dir}")
        sys.exit(1)

    # Output directory
    dir_name = sanitize_filename(input_dir.name)
    output_dir = Path(args.output) if args.output else project_root / "public" / f"detected_bubbles_{dir_name}"
    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"Found {len(images)} images")
    print(f"Output: {output_dir}")
    if args.inpaint:
        mode = "API" if args.api else "local"
        print(f"Inpainting: enabled ({mode})")

    all_results = []

    for i, img_path in enumerate(images):
        print(f"\n[{i+1}/{len(images)}]", end="")
        try:
            result = process_single_image(
                img_path, model, output_dir, args.conf, args.inpaint, args.api
            )
            all_results.append(result)
        except Exception as e:
            print(f"Error ({img_path.name}): {e}")
            import traceback
            traceback.print_exc()

    # Save summary (same format as existing pipeline)
    summary = {
        'total_panels': len(all_results),
        'panels': all_results,
    }

    summary_path = output_dir / "detection_summary.json"
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    total_bubbles = sum(r['detected_regions'] for r in all_results)

    print(f"\n{'='*60}")
    print(f"Done!")
    print(f"  Panels processed: {len(all_results)}")
    print(f"  Total bubbles detected: {total_bubbles}")
    print(f"  Output: {output_dir}")
    print(f"  Summary: {summary_path}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

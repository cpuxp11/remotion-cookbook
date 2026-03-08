#!/usr/bin/env python3
"""
Gemini-based background inpainting for webtoon panels.

Takes original image + SAM combined mask → generates clean background (bubbles removed).

Usage:
    # Single panel
    python gemini_inpaint.py test_ocheol/panel_008.jpg test_ocheol/panel_008_split/combined_mask.png

    # Custom output
    python gemini_inpaint.py panel.jpg mask.png --output panel_bg.png

    # With upscale to original size
    python gemini_inpaint.py panel.jpg mask.png --upscale

Requires:
    GEMINI_API_KEY environment variable (or .env file)
"""

import sys
import os
import argparse
import base64
from pathlib import Path
from io import BytesIO

try:
    from PIL import Image
except ImportError:
    print("Requires: pip install Pillow")
    sys.exit(1)

try:
    from google import genai
    from google.genai import types
    HAS_GENAI = True
except ImportError:
    HAS_GENAI = False


def load_env(script_dir: Path):
    """Load .env from project root."""
    env_path = script_dir.parent / ".env"
    if env_path.exists():
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if '=' in line and not line.startswith('#'):
                    key, val = line.split('=', 1)
                    os.environ.setdefault(key.strip(), val.strip())


def inpaint_with_gemini(
    image_path: str,
    mask_path: str,
    output_path: str,
    upscale: bool = True,
) -> str:
    """
    Use Gemini 2.5 Flash to inpaint masked regions.

    Returns output path.
    """
    if not HAS_GENAI:
        print("  [gemini] google-genai not installed. Run: pip install google-genai")
        sys.exit(1)

    api_key = os.getenv('GEMINI_API_KEY')
    if not api_key:
        print("  [gemini] GEMINI_API_KEY not set")
        sys.exit(1)

    img = Image.open(image_path).convert('RGB')
    mask = Image.open(mask_path).convert('L')
    orig_w, orig_h = img.size

    print(f"  [gemini] Image: {orig_w}x{orig_h}")
    print(f"  [gemini] Mask: {mask.size[0]}x{mask.size[1]}")

    # Resize mask to match image if needed
    if mask.size != img.size:
        mask = mask.resize(img.size, Image.NEAREST)

    # Prepare for Gemini (needs PIL images)
    client = genai.Client(api_key=api_key)

    prompt = (
        "This is a Korean webtoon panel image with a mask overlay. "
        "The white areas in the mask indicate speech bubbles and text that need to be removed. "
        "Please regenerate ONLY the masked areas to seamlessly blend with the surrounding background. "
        "Keep all characters, objects, and non-masked areas EXACTLY as they are. "
        "Do not add any new elements. Match the art style perfectly."
    )

    print(f"  [gemini] Sending to Gemini 2.5 Flash...")

    response = client.models.generate_content(
        model='gemini-2.0-flash-exp-image-generation',
        contents=[prompt, img, mask],
        config=types.GenerateContentConfig(
            response_modalities=['TEXT', 'IMAGE'],
        ),
    )

    # Extract generated image
    result_img = None
    for part in response.candidates[0].content.parts:
        if part.inline_data and part.inline_data.mime_type.startswith('image/'):
            img_bytes = part.inline_data.data
            result_img = Image.open(BytesIO(img_bytes))
            break

    if result_img is None:
        # Check for text response
        for part in response.candidates[0].content.parts:
            if part.text:
                print(f"  [gemini] Text response: {part.text[:200]}")
        print("  [gemini] ERROR: No image in response")
        return ""

    gen_w, gen_h = result_img.size
    print(f"  [gemini] Generated: {gen_w}x{gen_h}")

    # Upscale if needed
    if upscale and (gen_w < orig_w or gen_h < orig_h):
        result_img = result_img.resize((orig_w, orig_h), Image.LANCZOS)
        print(f"  [gemini] Upscaled: {orig_w}x{orig_h}")

    result_img.save(output_path)
    print(f"  [gemini] Saved: {output_path}")
    return output_path


def validate_inpaint(original_path: str, inpainted_path: str, mask_path: str) -> dict:
    """
    Validate inpainting quality by checking if masked regions were properly filled.

    Returns validation report.
    """
    import numpy as np

    orig = np.array(Image.open(original_path).convert('RGB'))
    result = np.array(Image.open(inpainted_path).convert('RGB').resize(
        (orig.shape[1], orig.shape[0]), Image.LANCZOS
    ))
    mask = np.array(Image.open(mask_path).convert('L').resize(
        (orig.shape[1], orig.shape[0]), Image.NEAREST
    ))

    masked_region = mask > 128
    unmasked_region = ~masked_region

    # Check unmasked region preservation (should be very similar)
    if unmasked_region.sum() > 0:
        diff_unmasked = np.abs(orig[unmasked_region].astype(float) - result[unmasked_region].astype(float))
        avg_diff_unmasked = diff_unmasked.mean()
    else:
        avg_diff_unmasked = 0

    # Check masked region change (should be different from original)
    if masked_region.sum() > 0:
        diff_masked = np.abs(orig[masked_region].astype(float) - result[masked_region].astype(float))
        avg_diff_masked = diff_masked.mean()

        # Check white ratio in result's masked area (should be low = bubbles removed)
        result_masked = result[masked_region]
        white_in_result = ((result_masked > 220).all(axis=-1)).sum()
        white_ratio = white_in_result / masked_region.sum()
    else:
        avg_diff_masked = 0
        white_ratio = 0

    report = {
        'unmasked_preservation': round(float(avg_diff_unmasked), 2),
        'masked_change': round(float(avg_diff_masked), 2),
        'remaining_white_ratio': round(float(white_ratio), 4),
        'quality': 'good' if avg_diff_unmasked < 30 and white_ratio < 0.3 else 'check',
    }

    print(f"  [validate] Unmasked diff: {report['unmasked_preservation']:.1f} (lower=better)")
    print(f"  [validate] Masked change: {report['masked_change']:.1f} (higher=better)")
    print(f"  [validate] Remaining white: {report['remaining_white_ratio']:.3f} (lower=better)")
    print(f"  [validate] Quality: {report['quality']}")

    return report


def main():
    parser = argparse.ArgumentParser(description="Gemini background inpainter")
    parser.add_argument('image', help='Panel image (jpg/png)')
    parser.add_argument('mask', help='Combined SAM mask (png)')
    parser.add_argument('--output', type=str, help='Output path (default: <panel>_bg.png)')
    parser.add_argument('--upscale', action='store_true', default=True, help='Upscale to original size')
    parser.add_argument('--no-upscale', action='store_true', help='Keep Gemini output size')
    parser.add_argument('--validate', action='store_true', help='Run quality validation after inpainting')
    args = parser.parse_args()

    script_dir = Path(__file__).parent
    load_env(script_dir)

    image_path = Path(args.image)

    if args.output:
        output_path = args.output
    else:
        output_path = str(image_path.parent / f"{image_path.stem}_bg.png")

    upscale = not args.no_upscale

    result = inpaint_with_gemini(
        image_path=str(image_path),
        mask_path=args.mask,
        output_path=output_path,
        upscale=upscale,
    )

    if result and args.validate:
        validate_inpaint(str(image_path), output_path, args.mask)

    print(f"\n  Done!")


if __name__ == "__main__":
    main()

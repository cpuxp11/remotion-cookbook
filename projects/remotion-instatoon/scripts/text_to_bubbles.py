#!/usr/bin/env python3
"""
Text-to-Bubbles: Simple text input → project.json

Converts a minimal input format (text + position preset) into a full project.json
with auto-calculated bubble sizes based on character count.

Usage:
  python text_to_bubbles.py input.json [--output-dir DIR]

Input format:
{
  "project": "my_episode",
  "panels": [
    {
      "background": "panels/panel_001/background.png",
      "static": true,
      "bubbles": [
        {"text": "제목 텍스트", "pos": "center"},
      ]
    },
    {
      "background": "panels/panel_002/background.png",
      "bubbles": [
        {"text": "나레이션 텍스트", "pos": "top"},
        {"text": "대사1", "pos": "top-right"},
        {"text": "대사2", "pos": "bottom-left"},
        {"text": "하단 나레이션", "pos": "bottom"}
      ]
    }
  ]
}

Position presets: top, bottom, top-right, bottom-left, center
Or provide custom: {"text": "...", "x": 500, "y": 300, "type": "dialogue"}
"""

import argparse
import json
import math
import sys
from datetime import datetime
from pathlib import Path


# ── Canvas & Font Config ────────────────────────────────────────────────────

CANVAS_W = 1920
CANVAS_H = 2400

FONT_CONFIG = {
    "narration": {"font": "SeoulNamsanCL", "font_size": 96.0},
    "dialogue": {"font": "KoPubWorldDotumBold", "font_size": 83.0},
    "emphasis": {"font": "Cafe24Ssurround", "font_size": 285.0},
}

# ── Position Presets (based on existing comic data analysis) ────────────────

POSITION_PRESETS = {
    "top": {
        "x": 90,
        "y": 100,
        "max_width": 1500,
        "type": "narration",
        "tail": "none",
        "bubble_style": "normal",
    },
    "bottom": {
        "x": 250,
        "y": None,  # calculated after height is known
        "max_width": 1500,
        "type": "narration",
        "tail": "none",
        "bubble_style": "normal",
    },
    "top-right": {
        "x": 900,
        "y": 450,
        "max_width": 900,
        "type": "dialogue",
        "tail": "bottom-left",
        "bubble_style": "normal",
    },
    "bottom-left": {
        "x": 100,
        "y": 1600,
        "max_width": 900,
        "type": "dialogue",
        "tail": "bottom-right",
        "bubble_style": "normal",
    },
    "center": {
        "x": 150,
        "y": 300,
        "max_width": 1600,
        "type": "emphasis",
        "tail": "none",
        "bubble_style": "normal",
    },
}


def measure_text_width(text: str, font_size: float) -> list:
    """Calculate per-character pixel widths based on font size.

    Korean CJK = 1.0em, space = 0.33em, ASCII digits/latin = 0.6em.
    """
    widths = []
    for ch in text:
        if ch == " ":
            widths.append(font_size * 0.33)
        elif ch.isascii():
            widths.append(font_size * 0.6)
        else:
            widths.append(font_size * 1.0)
    return widths


def wrap_lines(char_widths: list, inner_width: float) -> list:
    """Wrap characters into lines that fit within inner_width."""
    lines = []
    current_line = 0.0

    for w in char_widths:
        if current_line + w > inner_width and current_line > 0:
            lines.append(current_line)
            current_line = w
        else:
            current_line += w
    if current_line > 0:
        lines.append(current_line)

    return lines


def auto_scale_font(text: str, base_size: float, max_width: int, max_lines: int = 3) -> float:
    """Auto-scale font size down until text fits within max_lines."""
    for size in range(int(base_size), 80, -10):
        pad = size * 0.8
        inner = max_width - pad * 2
        if inner <= 0:
            continue
        cw = measure_text_width(text, float(size))
        lines = wrap_lines(cw, inner)
        if len(lines) <= max_lines:
            return float(size)
    return 80.0


def calculate_bubble_size(text: str, bubble_type: str, max_width: int) -> tuple:
    """Calculate bubble size from actual font metrics.

    font_size → char widths → line wrapping → bubble dimensions.
    For emphasis type, auto-scales font size to fit within 2 lines.
    Returns (width, height, actual_font_size).
    """
    base_font_size = FONT_CONFIG[bubble_type]["font_size"]

    # Emphasis: auto-scale to fit within 2 lines
    if bubble_type == "emphasis":
        font_size = auto_scale_font(text, base_font_size, max_width, max_lines=2)
    else:
        font_size = base_font_size

    # Padding proportional to font size
    pad = font_size * 0.8  # padding on each side
    line_height = font_size * 1.5

    # Measure text
    char_widths = measure_text_width(text, font_size)

    # Available inner width
    inner_width = max_width - pad * 2

    # Wrap lines
    lines = wrap_lines(char_widths, inner_width)
    num_lines = len(lines)
    max_line_width = max(lines) if lines else 0

    # Bubble dimensions: tight to text + padding
    width = max_line_width + pad * 2
    height = num_lines * line_height + pad * 2

    # Clamp
    width = min(int(width), max_width)
    width = max(width, 300)
    height = max(int(height), 200)

    return width, height, font_size


def process_bubble(bubble_input: dict, bubble_id: int) -> dict:
    """Convert simple bubble input to full bubble data."""
    text = bubble_input["text"]

    # Determine position preset or custom coords
    if "pos" in bubble_input:
        preset = POSITION_PRESETS[bubble_input["pos"]]
        bubble_type = bubble_input.get("type", preset["type"])
        max_width = preset["max_width"]
        tail = preset["tail"]
        bubble_style = bubble_input.get("style", preset["bubble_style"])
    else:
        bubble_type = bubble_input.get("type", "dialogue")
        max_width = bubble_input.get("max_width", 900)
        tail = bubble_input.get("tail", "none")
        bubble_style = bubble_input.get("style", "normal")

    # Calculate size (returns actual font_size for emphasis auto-scaling)
    width, height, actual_font_size = calculate_bubble_size(text, bubble_type, max_width)

    # Determine position
    if "x" in bubble_input and "y" in bubble_input:
        x = bubble_input["x"]
        y = bubble_input["y"]
    elif "pos" in bubble_input:
        preset = POSITION_PRESETS[bubble_input["pos"]]
        x = preset["x"]
        y = preset["y"]
        # "bottom" preset: calculate y based on bubble height
        if y is None:
            y = CANVAS_H - height - 100
    else:
        x = 100
        y = 100

    font_config = FONT_CONFIG[bubble_type]

    return {
        "id": bubble_id,
        "text": text,
        "type": bubble_type,
        "font": font_config["font"],
        "font_size": actual_font_size,
        "x": x,
        "y": y,
        "width": width,
        "height": height,
        "image": None,
        "audio": None,
        "audio_duration": None,
        "tail_direction": tail,
        "bubble_style": bubble_style,
    }


def convert_input(input_data: dict) -> dict:
    """Convert simple input format to full project.json."""
    project_name = input_data["project"]
    canvas_w = input_data.get("canvas", [CANVAS_W, CANVAS_H])[0]
    canvas_h = input_data.get("canvas", [CANVAS_W, CANVAS_H])[1]

    panels = []
    total_bubbles = 0

    for panel_idx, panel_input in enumerate(input_data["panels"]):
        panel_id = f"{panel_idx + 1:03d}"

        bubbles = []
        for b_idx, b_input in enumerate(panel_input.get("bubbles", [])):
            bubble = process_bubble(b_input, b_idx)
            bubbles.append(bubble)
            total_bubbles += 1

        panel = {
            "panel_id": panel_id,
            "panel_num": panel_idx + 1,
            "width": canvas_w,
            "height": canvas_h,
            "is_static": panel_input.get("static", False),
            "is_skipped": panel_input.get("skip", False),
            "background": panel_input.get("background"),
            "bubbles": bubbles,
        }
        panels.append(panel)

    return {
        "project": project_name,
        "created_at": datetime.now().isoformat(),
        "psd_source": None,
        "text_input": True,
        "total_panels": len(panels),
        "total_bubbles": total_bubbles,
        "panels": panels,
    }


def main():
    parser = argparse.ArgumentParser(description="Text-to-Bubbles converter")
    parser.add_argument("input_json", help="Path to input JSON file")
    parser.add_argument(
        "--output-dir",
        help="Output directory (default: public/projects/<project_name>/)",
    )
    args = parser.parse_args()

    input_path = Path(args.input_json).resolve()
    if not input_path.exists():
        print(f"Error: {input_path} does not exist")
        sys.exit(1)

    with open(input_path, "r", encoding="utf-8") as f:
        input_data = json.load(f)

    project = convert_input(input_data)

    # Determine output path
    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent

    if args.output_dir:
        output_dir = Path(args.output_dir).resolve()
    else:
        output_dir = project_root / "public" / "projects" / project["project"]

    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / "project.json"

    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(project, f, ensure_ascii=False, indent=2)

    print(f"Project:  {project['project']}")
    print(f"Panels:   {project['total_panels']}")
    print(f"Bubbles:  {project['total_bubbles']}")
    print(f"Output:   {output_path}")

    # Print bubble summary
    for panel in project["panels"]:
        static_tag = " [STATIC]" if panel["is_static"] else ""
        print(f"\n  Panel {panel['panel_id']}{static_tag}:")
        for b in panel["bubbles"]:
            print(
                f"    [{b['type']:10s}] {b['text'][:30]:30s}  "
                f"@ ({b['x']}, {b['y']}) {b['width']}x{b['height']}  "
                f"tail={b['tail_direction']}"
            )

    print(f"\nNext: python generate_text_component.py {output_path}")


if __name__ == "__main__":
    main()

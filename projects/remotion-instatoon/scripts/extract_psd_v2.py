#!/usr/bin/env python3
"""
PSD Extraction v2 - Unified single-pass extractor
Extracts text, bubble images, and backgrounds from PSD files.
Outputs a single project.json + panel asset folders.

Usage:
  python extract_psd_v2.py <psd_directory> [--project-name NAME]

Requires: psd_tools, Pillow
"""

import argparse
import json
import re
from datetime import datetime
from pathlib import Path

from PIL import Image
from psd_tools import PSDImage


# ── Default config (overridden by config.json in PSD dir) ──────────────────

DEFAULT_CONFIG = {
    "allowed_fonts": [
        "SeoulNamsanCL",
        "KoPubWorldDotumBold",
        "Cafe24Ssurround",
    ],
    "exclude_patterns": [
        "@noon.oji",
        "3년간 취준생 그게 제 직업",
        "다음화에 계속",
    ],
    "font_type_map": {
        "SeoulNamsanCL": "narration",
        "KoPubWorldDotumBold": "dialogue",
        "Cafe24Ssurround": "emphasis",
    },
    "static_panels": [1],
    "skip_panels": [],
    "static_exclude_patterns": [
        "^대사\\d*$",
        "^아래 나레이션",
        "^위에 나레이션",
    ],
    "bubble_keywords": [
        "말풍선", "bubble", "대사", "텍스트",
        "dialogue", "speech",
    ],
    "background_exclude_keywords": [
        "말풍선", "bubble", "대사", "텍스트",
        "dialogue", "speech",
    ],
}


# ── Config loading ──────────────────────────────────────────────────────────

def load_config(psd_dir: Path) -> dict:
    config_path = psd_dir / "config.json"
    if config_path.exists():
        print(f"[config] Loading {config_path}")
        with open(config_path, "r", encoding="utf-8") as f:
            user_config = json.load(f)
        merged = DEFAULT_CONFIG.copy()
        merged.update(user_config)
        return merged
    print("[config] No config.json found, using defaults")
    return DEFAULT_CONFIG.copy()


# ── Font helpers (from extract_text_layers.py) ──────────────────────────────

def get_font_name(layer) -> str:
    try:
        if hasattr(layer, "resource_dict") and layer.resource_dict:
            rd = layer.resource_dict
            if "FontSet" in rd and rd["FontSet"]:
                font_entry = rd["FontSet"][0]
                if hasattr(font_entry, "get"):
                    font_name = font_entry.get("Name", "")
                elif isinstance(font_entry, dict):
                    font_name = font_entry.get("Name", "")
                else:
                    font_name = font_entry["Name"] if "Name" in font_entry else ""
                return str(font_name).strip("'\"")
    except Exception:
        pass
    return "Unknown"


def get_font_size(layer) -> float:
    try:
        if hasattr(layer, "engine_dict") and layer.engine_dict:
            ed = layer.engine_dict
            if "StyleRun" in ed and "RunArray" in ed["StyleRun"]:
                run_array = ed["StyleRun"]["RunArray"]
                if run_array:
                    sd = run_array[0].get("StyleSheet", {}).get("StyleSheetData", {})
                    return sd.get("FontSize", 0.0)
    except Exception:
        pass
    return 0.0


# ── Text filtering helpers ──────────────────────────────────────────────────

def should_exclude(text: str, config: dict) -> bool:
    for pattern in config.get("exclude_patterns", []):
        if pattern.startswith("^") or pattern.endswith("$") or "\\d" in pattern:
            if re.match(pattern, text):
                return True
        else:
            if pattern in text:
                return True
    return False


def deduplicate_dialogues(dialogues: list) -> list:
    seen = set()
    result = []
    for d in dialogues:
        normalized = " ".join(d["text"].split())
        if normalized in seen:
            continue
        seen.add(normalized)
        result.append(d)
    return result


# ── Layer classification ────────────────────────────────────────────────────

def is_bubble_related(layer_name: str, config: dict) -> bool:
    name_lower = layer_name.lower()
    for kw in config.get("bubble_keywords", []):
        if kw.lower() in name_lower:
            return True
    return False


def find_bubble_image_layer(type_layer, psd):
    """
    For a type layer, find the rasterized copy outside the group.

    CSP "이미지 및 텍스트" export creates this structure:
      [group][H] "대사 텍스트"        ← group (hidden)
        [pixel][V] 말풍선             ← bubble shape only (white on transparent)
        [type][V]  "대사 텍스트"      ← editable text
      [pixel][V]  "대사 텍스트"       ← rasterized copy (bubble + text combined)

    We want the rasterized copy OUTSIDE the group — it has both the bubble
    shape and text baked in, so it's visible against any background.
    """
    parent = type_layer.parent
    if parent is None:
        return None

    group_name = parent.name or ""
    type_name = type_layer.name or ""

    # The rasterized copy is a sibling of the GROUP in the grandparent
    grandparent = parent.parent
    if grandparent is None:
        return None

    # Look for pixel layer in grandparent with same name as the group or type layer
    for sibling in grandparent:
        if sibling is parent:
            continue
        if sibling.kind == "pixel" and sibling.visible:
            # Match by name: rasterized copy has same name as group/type layer
            if sibling.name == group_name or sibling.name == type_name:
                return sibling

    return None


# ── Core extraction ─────────────────────────────────────────────────────────

def extract_panel(psd_path: Path, config: dict, output_dir: Path) -> dict:
    psd = PSDImage.open(psd_path)
    panel_stem = psd_path.stem

    # Panel number
    match = re.search(r"(\d+)$", panel_stem)
    panel_num = int(match.group(1)) if match else 0
    panel_id = f"{panel_num:03d}"

    print(f"\n{'='*60}")
    print(f"Panel {panel_id}: {psd_path.name} ({psd.width}x{psd.height})")
    print(f"{'='*60}")

    is_static = panel_num in config.get("static_panels", [])
    is_skipped = panel_num in config.get("skip_panels", [])

    if is_skipped:
        print("  [SKIP] Panel skipped by config")
        return {
            "panel_id": panel_id,
            "panel_num": panel_num,
            "width": psd.width,
            "height": psd.height,
            "is_static": False,
            "is_skipped": True,
            "background": None,
            "bubbles": [],
        }

    if is_static:
        print("  [STATIC] Thumbnail panel")

    # ── Phase 1: Find all type layers and their text ────────────────────
    allowed_fonts = config.get("allowed_fonts", [])
    font_type_map = config.get("font_type_map", {})

    type_layers = []  # (layer_obj, text_info_dict)
    type_layer_ids = set()
    bubble_pixel_layer_ids = set()

    for layer in psd.descendants():
        if layer.kind != "type":
            continue

        text = ""
        if hasattr(layer, "text") and layer.text:
            text = layer.text.replace("\r", " ").replace("\n", " ").strip()
        if not text:
            continue

        if should_exclude(text, config):
            print(f"  [EXCL] {text[:40]}")
            continue

        font_name = get_font_name(layer)
        font_allowed = any(f in font_name for f in allowed_fonts)
        if not font_allowed:
            print(f"  [FONT] Skipped ({font_name}): {text[:30]}")
            continue

        text_type = "other"
        for fk, tv in font_type_map.items():
            if fk in font_name:
                text_type = tv
                break

        type_layer_ids.add(id(layer))

        # Static panels: additional exclude filter for placeholder texts
        if is_static and should_exclude(text, {"exclude_patterns": config.get("static_exclude_patterns", [])}):
            print(f"  [STATIC-EXCL] {text[:40]}")
            continue

        # Find associated bubble image layer (rasterized copy outside group)
        # Static panels: skip rasterized check (text needed for TTS only)
        bubble_pixel = None
        if not is_static:
            bubble_pixel = find_bubble_image_layer(layer, psd)
            if not bubble_pixel:
                print(f"  [PLACEHOLDER] No rasterized copy: {text[:40]}")
                continue
            bubble_pixel_layer_ids.add(id(bubble_pixel))

        type_layers.append((layer, bubble_pixel, {
            "text": text,
            "type": text_type,
            "font": font_name,
            "font_size": float(get_font_size(layer)) or 0.0,
            "x": int(layer.left),
            "y": int(layer.top),
            "width": int(layer.width),
            "height": int(layer.height),
        }))

        pixel_info = f" + pixel:{bubble_pixel.name[:20]}" if bubble_pixel else ""
        print(f"  [OK] [{text_type}] {text[:50]}{pixel_info}")

    # Sort by Y then X (reading order)
    type_layers.sort(key=lambda t: (t[2]["y"], t[2]["x"]))

    # Deduplicate
    texts_seen = set()
    deduped = []
    for tl in type_layers:
        normalized = " ".join(tl[2]["text"].split())
        if normalized in texts_seen:
            continue
        texts_seen.add(normalized)
        deduped.append(tl)
    type_layers = deduped

    # ── Phase 2: Export bubble images ───────────────────────────────────
    panel_dir = output_dir / "panels" / f"panel_{panel_id}"
    panel_dir.mkdir(parents=True, exist_ok=True)

    bubbles = []
    for idx, (type_layer, pixel_layer, info) in enumerate(type_layers):
        # Static panels: text only for TTS, no bubble image export
        if is_static:
            bubble = {
                "id": idx,
                "text": info["text"],
                "type": info["type"],
                "font": info["font"],
                "font_size": info["font_size"],
                "x": info["x"],
                "y": info["y"],
                "width": info["width"],
                "height": info["height"],
                "image": None,
                "audio": None,
                "audio_duration": None,
            }
            bubbles.append(bubble)
            print(f"  [STATIC-TEXT] {info['text'][:50]}")
            continue

        bubble_filename = f"bubble_{idx:03d}.png"
        bubble_path = panel_dir / bubble_filename

        exported = False
        if pixel_layer:
            try:
                layer_img = pixel_layer.composite()
                if layer_img and layer_img.size[0] > 0 and layer_img.size[1] > 0:
                    # Create full-size canvas and paste at correct position
                    canvas = Image.new("RGBA", (psd.width, psd.height), (0, 0, 0, 0))
                    canvas.paste(layer_img, (pixel_layer.left, pixel_layer.top))

                    # Crop to the pixel layer bounds with some padding
                    pad = 10
                    left = max(0, pixel_layer.left - pad)
                    top = max(0, pixel_layer.top - pad)
                    right = min(psd.width, pixel_layer.left + pixel_layer.width + pad)
                    bottom = min(psd.height, pixel_layer.top + pixel_layer.height + pad)
                    cropped = canvas.crop((left, top, right, bottom))
                    cropped.save(bubble_path)
                    exported = True

                    # Update position to include padding
                    info["x"] = left
                    info["y"] = top
                    info["width"] = right - left
                    info["height"] = bottom - top
            except Exception as e:
                print(f"  [WARN] Bubble export failed for {info['text'][:20]}: {e}")

        if not exported:
            # Fallback: crop from full composite at type layer bounds
            try:
                full = psd.composite()
                pad = 20
                left = max(0, info["x"] - pad)
                top = max(0, info["y"] - pad)
                right = min(psd.width, info["x"] + info["width"] + pad)
                bottom = min(psd.height, info["y"] + info["height"] + pad)
                cropped = full.crop((left, top, right, bottom))
                cropped.save(bubble_path)
                exported = True

                info["x"] = left
                info["y"] = top
                info["width"] = right - left
                info["height"] = bottom - top
            except Exception as e:
                print(f"  [WARN] Fallback export failed: {e}")

        bubble = {
            "id": idx,
            "text": info["text"],
            "type": info["type"],
            "font": info["font"],
            "font_size": info["font_size"],
            "x": info["x"],
            "y": info["y"],
            "width": info["width"],
            "height": info["height"],
            "image": f"panels/panel_{panel_id}/{bubble_filename}" if exported else None,
            "audio": None,
            "audio_duration": None,
        }
        bubbles.append(bubble)

    # ── Phase 3: Generate background ─────────────────────────────────────
    bg_path = panel_dir / "background.png"

    if is_static:
        # Static panels: full composite WITH bubbles (thumbnail as-is)
        try:
            full = psd.composite()
            full.save(bg_path)
            print(f"  [BG] Saved full composite (static panel)")
        except Exception as e:
            print(f"  [ERR] Background generation failed: {e}")
    else:
        # Normal panels: exclude bubble layers from background
        hidden_ids = set()
        text_layer_names = set()
        for layer in psd.descendants():
            if layer.kind == "type":
                text_layer_names.add(layer.name)

        for layer in psd.descendants():
            if layer.kind == "group":
                continue

            should_hide = False

            if layer.kind == "type":
                should_hide = True
            elif layer.kind == "pixel" and layer.name in text_layer_names:
                should_hide = True
            elif id(layer) in bubble_pixel_layer_ids:
                should_hide = True
            elif layer.kind != "group" and is_bubble_related(layer.name or "", config):
                should_hide = True

            if should_hide:
                hidden_ids.add(id(layer))

        def layer_filter(layer):
            if id(layer) in hidden_ids:
                return False
            if not layer.visible:
                return False
            return True

        try:
            bg_image = psd.composite(layer_filter=layer_filter)
            bg_image.save(bg_path)
            print(f"  [BG] Saved background ({len(hidden_ids)} layers hidden)")
        except Exception as e:
            print(f"  [WARN] Background composite failed: {e}")
            # Fallback: save full composite
            try:
                full = psd.composite()
                full.save(bg_path)
                print(f"  [BG] Saved full composite as fallback")
            except Exception as e2:
                print(f"  [ERR] Background generation failed completely: {e2}")

    bg_rel_path = f"panels/panel_{panel_id}/background.png"

    print(f"  Result: {len(bubbles)} bubbles extracted")

    return {
        "panel_id": panel_id,
        "panel_num": panel_num,
        "width": psd.width,
        "height": psd.height,
        "is_static": is_static,
        "is_skipped": False,
        "background": bg_rel_path,
        "bubbles": bubbles,
    }


# ── Main ────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="PSD Extraction v2")
    parser.add_argument("psd_directory", help="Directory containing PSD files")
    parser.add_argument("--project-name", help="Project name (default: derived from dir name)")
    args = parser.parse_args()

    psd_dir = Path(args.psd_directory).resolve()
    if not psd_dir.exists():
        print(f"Error: {psd_dir} does not exist")
        return

    # Derive project name
    project_name = args.project_name
    if not project_name:
        # Use parent folder name, sanitized
        raw = psd_dir.name
        project_name = re.sub(r"[^\w\-]", "_", raw)
        project_name = re.sub(r"_+", "_", project_name).strip("_")[:60]

    print(f"Project: {project_name}")
    print(f"PSD dir: {psd_dir}")

    config = load_config(psd_dir)

    # Output directory
    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent
    output_dir = project_root / "public" / "projects" / project_name
    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"Output:  {output_dir}")

    # Find PSD files
    psd_files = sorted(psd_dir.glob("*.psd"))
    if not psd_files:
        print("Error: No PSD files found")
        return

    print(f"Found {len(psd_files)} PSD files\n")

    # Process each panel
    panels = []
    total_bubbles = 0

    for psd_path in psd_files:
        try:
            panel = extract_panel(psd_path, config, output_dir)
            panels.append(panel)
            total_bubbles += len(panel["bubbles"])
        except Exception as e:
            print(f"  [ERR] {psd_path.name}: {e}")
            import traceback
            traceback.print_exc()

    # Write project.json
    project_data = {
        "project": project_name,
        "created_at": datetime.now().isoformat(),
        "psd_source": str(psd_dir),
        "total_panels": len(panels),
        "total_bubbles": total_bubbles,
        "panels": panels,
    }

    project_json_path = output_dir / "project.json"
    with open(project_json_path, "w", encoding="utf-8") as f:
        json.dump(project_data, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"Done!")
    print(f"  Panels: {len(panels)}")
    print(f"  Bubbles: {total_bubbles}")
    print(f"  Output: {project_json_path}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

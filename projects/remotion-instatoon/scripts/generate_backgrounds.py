#!/usr/bin/env python3
"""
Generate background images (without speech bubbles) from PSD files.
"""

import os
import sys
import json
from pathlib import Path
from psd_tools import PSDImage
from PIL import Image

def should_hide_by_keyword(layer_name):
    """Check if layer should be hidden by keyword matching"""
    hide_keywords = [
        '말풍선', 'bubble', '대사', '텍스트',
        'dialogue', 'speech', '@noon'
    ]
    name_lower = layer_name.lower()
    return any(keyword in name_lower for keyword in hide_keywords)


def generate_background(psd_path, output_dir, panel_name):
    """Generate background image without speech bubbles"""
    print(f"\n🎨 Processing: {panel_name}")

    try:
        psd = PSDImage.open(psd_path)

        # Phase 1: Collect all text layer names (these might have rasterized copies)
        text_layer_names = set()
        hidden_layers = set()  # Track layers to hide for layer_filter
        for layer in psd.descendants():
            layer_kind = layer.kind if hasattr(layer, 'kind') else None
            if layer_kind == 'type' and hasattr(layer, 'name'):
                text_layer_names.add(layer.name)
                print(f"  📝 Found text layer: {layer.name}")

        # Phase 2: Hide layers
        hidden_count = 0
        for layer in psd.descendants():
            if not hasattr(layer, 'name'):
                continue

            layer_kind = layer.kind if hasattr(layer, 'kind') else None
            should_hide = False
            reason = ""

            # Rule 1: All type (text) layers
            if layer_kind == 'type':
                should_hide = True
                reason = "text layer"

            # Rule 2: Pixel layers with same name as text layers (rasterized text)
            elif layer_kind == 'pixel' and layer.name in text_layer_names:
                should_hide = True
                reason = "rasterized text"

            # Rule 3: Keyword matching (말풍선, bubble, etc.) - BUT NOT GROUPS!
            # Groups can contain important child layers like character outlines
            elif layer_kind != 'group' and should_hide_by_keyword(layer.name):
                should_hide = True
                reason = "keyword match"

            if should_hide:
                layer.visible = False
                hidden_count += 1
                hidden_layers.add(id(layer))  # Store layer object ID
                print(f"  ✓ Hidden: [{layer_kind}] {layer.name} ({reason})")

        print(f"  📊 Hidden {hidden_count} layers")

        # Composite with layer_filter to exclude hidden layers
        def layer_filter(layer):
            # Exclude layers we marked for hiding
            if id(layer) in hidden_layers:
                return False
            # Exclude layers that were already invisible in PSD
            if not layer.visible:
                return False
            return True

        image = psd.composite(layer_filter=layer_filter)

        # Create output directory
        panel_dir = output_dir / panel_name
        panel_dir.mkdir(parents=True, exist_ok=True)

        output_path = panel_dir / "background_no_bubbles.png"
        image.save(output_path)

        print(f"  ✅ Saved: {output_path}")
        return True

    except Exception as e:
        print(f"  ❌ Error: {e}")
        return False

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 generate_backgrounds.py <project_folder>")
        print("Example: python3 generate_backgrounds.py temp_psd_15_siheom")
        sys.exit(1)

    project_folder = sys.argv[1]
    project_root = Path(__file__).parent.parent
    psd_dir = project_root / project_folder

    if not psd_dir.exists():
        print(f"❌ Error: {psd_dir} does not exist")
        sys.exit(1)

    # Load config
    config_path = psd_dir / "config.json"
    if not config_path.exists():
        print(f"❌ Error: {config_path} does not exist")
        sys.exit(1)

    with open(config_path, 'r', encoding='utf-8') as f:
        config = json.load(f)

    project_name = config.get('name', project_folder)

    # Find all PSD files
    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print(f"❌ No PSD files found in {psd_dir}")
        sys.exit(1)

    print(f"📋 Project: {project_name}")
    print(f"📁 Found {len(psd_files)} PSD files\n")

    # Create output directory
    output_dir = project_root / "public" / f"psd_layers_{project_folder.replace('temp_psd_', '')}"
    output_dir.mkdir(parents=True, exist_ok=True)

    # Process each PSD file
    success_count = 0
    for psd_file in psd_files:
        panel_name = psd_file.stem  # Filename without extension
        if generate_background(psd_file, output_dir, panel_name):
            success_count += 1

    print(f"\n{'='*60}")
    print(f"🎉 Complete!")
    print(f"   Processed: {success_count}/{len(psd_files)} files")
    print(f"   Output: {output_dir}")
    print(f"{'='*60}")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Text Component Generator
Generates a TSX component that uses ComicBubble for text-only rendering.
No bubble PNGs needed - renders text directly with rough.js style.

Usage:
  python generate_text_component.py <project.json> [--output-dir DIR]
"""

import argparse
import json
import re
import sys
from pathlib import Path


def to_pascal_case(name: str) -> str:
    name = re.sub(r"^\d+_?", "", name)
    parts = re.split(r"[_\-\s]+", name)
    return "".join(part.capitalize() for part in parts if part)


TAIL_MAP = {
    "narration": "none",
    "emphasis": "none",
    "dialogue": "bottom-left",
}

STYLE_MAP = {
    "narration": "normal",
    "emphasis": "shout",
    "dialogue": "normal",
}

FONT_MAP = {
    "SeoulNamsanCL": '"SeoulNamsanCL", "Noto Sans KR", sans-serif',
    "KoPubWorldDotumBold": '"KoPubWorldDotumBold", "Noto Sans KR", sans-serif',
    "Cafe24Ssurround": '"Cafe24Ssurround", "Noto Sans KR", sans-serif',
}


def generate_component(project: dict) -> str:
    project_name = project["project"]
    pascal_name = to_pascal_case(project_name)
    component_name = f"{pascal_name}Comic"
    frames_func = f"calculate{pascal_name}Frames"

    panels_json = json.dumps(project["panels"], ensure_ascii=False, indent=2)

    static_ids = [p["panel_id"] for p in project["panels"] if p.get("is_static")]
    skip_ids = [p["panel_id"] for p in project["panels"] if p.get("is_skipped")]

    static_set = ", ".join(f'"{pid}"' for pid in static_ids)
    skip_set = ", ".join(f'"{pid}"' for pid in skip_ids)

    template = f'''import {{
  AbsoluteFill,
  Img,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  staticFile,
}} from "remotion";
import {{ ComicBubble }} from "./ComicBubble";

// ── Types ──────────────────────────────────────────────────────────────────

interface Bubble {{
  id: number;
  text: string;
  type: string;
  font: string;
  font_size: number;
  x: number;
  y: number;
  width: number;
  height: number;
  image: string | null;
  audio: string | null;
  audio_duration: number | null;
  tail_direction?: string;
  bubble_style?: string;
}}

interface Panel {{
  panel_id: string;
  panel_num: number;
  width: number;
  height: number;
  is_static: boolean;
  is_skipped: boolean;
  background: string | null;
  bubbles: Bubble[];
}}

type BubbleStyle = "normal" | "shout" | "think" | "whisper";
type TailDirection = "bottom-left" | "bottom-right" | "left" | "right" | "none";

// ── Data ───────────────────────────────────────────────────────────────────

const projectName = "{project_name}";
const panelsData: Panel[] = {panels_json};

// ── Config ─────────────────────────────────────────────────────────────────

const DEFAULT_BUBBLE_DURATION = 60;
const BUBBLE_PADDING = 20;
const PANEL_TRANSITION = 15;
const STATIC_PANEL_DURATION = 90;
const SKIP_PANELS = new Set<string>([{skip_set}]);
const STATIC_PANELS = new Set<string>([{static_set}]);

// ── Helper ─────────────────────────────────────────────────────────────────

const asset = (relPath: string) =>
  staticFile(`projects/${{projectName}}/${{relPath}}`);

const bubbleDurationFrames = (bubble: Bubble, fps: number): number => {{
  if (bubble.audio_duration && bubble.audio_duration > 0) {{
    return Math.ceil(bubble.audio_duration * fps);
  }}
  return DEFAULT_BUBBLE_DURATION;
}};

const panelDurationFrames = (panel: Panel, fps: number): number => {{
  if (panel.bubbles.length === 0) {{
    if (STATIC_PANELS.has(panel.panel_id)) return STATIC_PANEL_DURATION;
    return 45;
  }}
  let total = 0;
  for (const b of panel.bubbles) {{
    total += bubbleDurationFrames(b, fps) + BUBBLE_PADDING;
  }}
  return total + PANEL_TRANSITION;
}};

// ── Tail direction inference ───────────────────────────────────────────────

const inferTailDirection = (bubble: Bubble, panelW: number): TailDirection => {{
  if (bubble.tail_direction) return bubble.tail_direction as TailDirection;
  if (bubble.type === "narration" || bubble.type === "emphasis") return "none";
  // Dialogue: infer from position
  const centerX = bubble.x + bubble.width / 2;
  return centerX > panelW / 2 ? "bottom-left" : "bottom-right";
}};

const inferBubbleStyle = (bubble: Bubble): BubbleStyle => {{
  if (bubble.bubble_style) return bubble.bubble_style as BubbleStyle;
  if (bubble.type === "emphasis") return "shout";
  return "normal";
}};

// ── Font size scaling ──────────────────────────────────────────────────────
// Use actual font_size from PSD data (narration=96, dialogue=83, emphasis=285)

const scaledFontSize = (bubble: Bubble, scaleFactor: number): number => {{
  return bubble.font_size * scaleFactor;
}};

// ── TextBubble component ─────────────────────────────────────────────────

const TextBubble: React.FC<{{
  bubble: Bubble;
  originalWidth: number;
  originalHeight: number;
}}> = ({{ bubble, originalWidth, originalHeight }}) => {{
  const {{ width: videoWidth, height: videoHeight }} = useVideoConfig();

  const scaleX = videoWidth / originalWidth;
  const scaleY = videoHeight / originalHeight;
  const scaleFactor = Math.min(scaleX, scaleY);

  const offsetX = (videoWidth - originalWidth * scaleFactor) / 2;
  const offsetY = (videoHeight - originalHeight * scaleFactor) / 2;

  const bx = offsetX + bubble.x * scaleFactor;
  const by = offsetY + bubble.y * scaleFactor;
  const bw = bubble.width * scaleFactor;
  const bh = bubble.height * scaleFactor;

  const tailDir = inferTailDirection(bubble, originalWidth);
  const bubbleStyle = inferBubbleStyle(bubble);
  const fontSize = scaledFontSize(bubble, scaleFactor);

  // Dialogue: large borderRadius for oval shape. Narration: subtle rounding.
  const radius = bubble.type === "dialogue" ? Math.min(bw, bh) * 0.35
    : bubble.type === "emphasis" ? 15
    : 20;

  return (
    <ComicBubble
      x={{bx}}
      y={{by}}
      width={{bw}}
      height={{bh}}
      text={{bubble.text}}
      style={{bubbleStyle}}
      tailDirection={{tailDir}}
      fontSize={{fontSize}}
      borderRadius={{radius}}
      roughness={{bubble.type === "narration" ? 0.5 : bubble.type === "emphasis" ? 0.8 : 1.0}}
      animate={{true}}
    />
  );
}};

// ── AnimatedPanel ─────────────────────────────────────────────────────────

const AnimatedPanel: React.FC<{{ panel: Panel }}> = ({{ panel }}) => {{
  const {{ fps }} = useVideoConfig();

  let cumulativeFrame = 0;
  const bubbleTimings = panel.bubbles.map((bubble) => {{
    const startFrame = cumulativeFrame;
    const duration = bubbleDurationFrames(bubble, fps);
    cumulativeFrame += duration + BUBBLE_PADDING;
    return {{ bubble, startFrame, duration }};
  }});

  return (
    <AbsoluteFill style={{{{ backgroundColor: "#fff", justifyContent: "center", alignItems: "center" }}}}>
      {{panel.background && (
        <Img
          src={{asset(panel.background)}}
          style={{{{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}}}
        />
      )}}
      {{bubbleTimings.map(({{ bubble, startFrame, duration }}) => (
        <Sequence key={{bubble.id}} from={{startFrame}} durationInFrames={{duration + BUBBLE_PADDING}}>
          <TextBubble
            bubble={{bubble}}
            originalWidth={{panel.width}}
            originalHeight={{panel.height}}
          />
        </Sequence>
      ))}}
    </AbsoluteFill>
  );
}};

// ── Main composition ───────────────────────────────────────────────────────

export const {component_name}: React.FC = () => {{
  const {{ fps }} = useVideoConfig();
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);

  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{{{ backgroundColor: "#000" }}}}>
      {{panels.map((panel) => {{
        const startFrame = cumulativeFrame;
        const duration = panelDurationFrames(panel, fps);
        cumulativeFrame += duration;

        return (
          <Sequence key={{panel.panel_id}} from={{startFrame}} durationInFrames={{duration}}>
            <AnimatedPanel panel={{panel}} />
          </Sequence>
        );
      }})}}
    </AbsoluteFill>
  );
}};

// ── Frame calculation ─────────────────────────────────────────────────────

export function {frames_func}(): number {{
  const fps = 30;
  const panels = panelsData.filter((p) => !SKIP_PANELS.has(p.panel_id) && !p.is_skipped);
  return panels.reduce((total, panel) => total + panelDurationFrames(panel, fps), 0);
}}
'''
    return template


def update_root_tsx(project_root: Path, project_name: str):
    root_path = project_root / "src" / "Root.tsx"
    if not root_path.exists():
        print(f"  [WARN] Root.tsx not found at {root_path}")
        return

    pascal_name = to_pascal_case(project_name)
    component_name = f"{pascal_name}Comic"
    frames_func = f"calculate{pascal_name}Frames"

    content = root_path.read_text(encoding="utf-8")

    if component_name in content:
        print(f"  [SKIP] {component_name} already registered in Root.tsx")
        return

    import_stmt = f'import {{ {component_name}, {frames_func} }} from "./{component_name}";\n'
    last_import = content.rfind("import ")
    last_import_end = content.find(";\n", last_import) + 2
    content = content[:last_import_end] + import_stmt + content[last_import_end:]

    duration_var = f"  const {pascal_name.lower()}Duration = {frames_func}();\n"
    return_idx = content.find("  return (")
    content = content[:return_idx] + duration_var + "\n" + content[return_idx:]

    composition = f'''
      {{/* {project_name} - text bubbles */}}
      <Composition
        id="{component_name}"
        component={{{component_name}}}
        durationInFrames={{{pascal_name.lower()}Duration}}
        fps={{30}}
        width={{1080}}
        height={{1920}}
      />
'''
    end_tag = content.rfind("    </>")
    content = content[:end_tag] + composition + content[end_tag:]

    root_path.write_text(content, encoding="utf-8")
    print(f"  [OK] Root.tsx updated with {component_name}")


def main():
    parser = argparse.ArgumentParser(description="Text Component Generator")
    parser.add_argument("project_json", help="Path to project.json")
    parser.add_argument("--output-dir", help="TSX output directory")
    args = parser.parse_args()

    project_json_path = Path(args.project_json).resolve()
    if not project_json_path.exists():
        print(f"Error: {project_json_path} does not exist")
        sys.exit(1)

    with open(project_json_path, "r", encoding="utf-8") as f:
        project = json.load(f)

    project_name = project["project"]
    pascal_name = to_pascal_case(project_name)
    component_name = f"{pascal_name}Comic"

    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent

    if args.output_dir:
        output_dir = Path(args.output_dir).resolve()
    else:
        output_dir = project_root / "src"

    output_path = output_dir / f"{component_name}.tsx"

    print(f"Project:   {project_name}")
    print(f"Component: {component_name}")
    print(f"Output:    {output_path}")

    tsx_content = generate_component(project)
    output_path.write_text(tsx_content, encoding="utf-8")
    print(f"\n  [OK] {output_path.name} generated")

    update_root_tsx(project_root, project_name)

    print(f"\n{'='*60}")
    print(f"Done!")
    print(f"  Preview: cd {project_root} && npm run start")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

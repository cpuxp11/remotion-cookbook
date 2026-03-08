#!/usr/bin/env python3
"""
Kinetic Typography Remotion Component Generator

Generates text animation components from JSON config.
Based on patterns from Spotify-style typography animations.

Usage:
  python generate_kinetic_text.py config.json [--output-dir DIR]

Animation types: slideUp, scalePop, scaleDown, fadeIn, slam
"""

import argparse
import json
import re
from pathlib import Path


def to_pascal_case(name: str) -> str:
    name = re.sub(r"^\d+_?", "", name)
    parts = re.split(r"[_\-\s]+", name)
    return "".join(part.capitalize() for part in parts if part)


def calculate_frames(scenes: list, fps: int, gap_seconds: float) -> list:
    """Calculate start/end frames for each scene."""
    gap_frames = round(gap_seconds * fps)
    current_frame = 0
    result = []

    for scene in scenes:
        duration_frames = round(scene["duration"] * fps)
        result.append({
            **scene,
            "startFrame": current_frame,
            "endFrame": current_frame + duration_frames,
        })
        current_frame += duration_frames + gap_frames

    return result


def generate_component(config: dict) -> str:
    name = config["name"]
    pascal_name = to_pascal_case(name)
    component_name = f"{pascal_name}Kinetic"
    frames_func = f"calculate{pascal_name}KineticFrames"

    fps = config.get("fps", 30)
    theme = config.get("theme", {"bg": "#000000", "fg": "#FFFFFF", "accent": "#1DB954"})
    font = config.get("font", {"family": "Montserrat", "weight": 900})
    gap = config.get("gap", 0.1)

    scenes_with_frames = calculate_frames(config["scenes"], fps, gap)
    total_frames = scenes_with_frames[-1]["endFrame"] if scenes_with_frames else 0

    scenes_json_items = []
    for s in scenes_with_frames:
        scenes_json_items.append({
            "text": s["text"],
            "startFrame": s["startFrame"],
            "endFrame": s["endFrame"],
            "animation": s.get("animation", "slideUp"),
            "fontSize": s.get("fontSize", 120),
            "color": s.get("color", "fg"),
            "invertBg": s.get("invertBg", False),
            "letterSpacing": s.get("letterSpacing", -2),
        })

    scenes_json = json.dumps(scenes_json_items, ensure_ascii=False, indent=2)

    template = f'''import {{
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
}} from "remotion";

// ── Types ─────────────────────────────────────────────────────────

interface Scene {{
  text: string;
  startFrame: number;
  endFrame: number;
  animation: "slideUp" | "scalePop" | "scaleDown" | "fadeIn" | "slam";
  fontSize: number;
  color: string;
  invertBg: boolean;
  letterSpacing: number;
}}

// ── Config ────────────────────────────────────────────────────────

const THEME = {{
  bg: "{theme['bg']}",
  fg: "{theme['fg']}",
  accent: "{theme['accent']}",
}};

const FONT = {{
  family: '"{font["family"]}", sans-serif',
  weight: {font.get("weight", 900)},
}};

const SCENES: Scene[] = {scenes_json};

const TOTAL_FRAMES = {total_frames};

// ── Color resolver ────────────────────────────────────────────────

const resolveColor = (key: string, inverted: boolean): string => {{
  if (inverted) {{
    if (key === "fg") return THEME.bg;
    if (key === "bg") return THEME.fg;
  }}
  return (THEME as Record<string, string>)[key] ?? key;
}};

// ── AnimatedText component ────────────────────────────────────────

const AnimatedText: React.FC<{{ scene: Scene; inverted: boolean }}> = ({{
  scene,
  inverted,
}}) => {{
  const frame = useCurrentFrame();
  const {{ fps }} = useVideoConfig();
  const duration = scene.endFrame - scene.startFrame;

  const springVal = spring({{
    frame,
    fps,
    config: {{ damping: 12, stiffness: 200 }},
  }});

  let transform = "";
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {{
    extrapolateRight: "clamp",
  }});
  const fadeOut = interpolate(
    frame,
    [Math.max(0, duration - 8), duration],
    [1, 0],
    {{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }}
  );
  const opacity = Math.min(fadeIn, fadeOut);

  switch (scene.animation) {{
    case "slideUp":
      transform = `translateY(${{interpolate(springVal, [0, 1], [80, 0])}}px)`;
      break;
    case "scalePop":
      transform = `scale(${{interpolate(springVal, [0, 1], [0.8, 1])}})`;
      break;
    case "scaleDown":
      transform = `scale(${{interpolate(springVal, [0, 1], [1.5, 1])}})`;
      break;
    case "fadeIn":
      transform = "scale(1)";
      break;
    case "slam":
      transform = `scale(${{interpolate(
        spring({{ frame, fps, config: {{ damping: 8, stiffness: 300, mass: 0.8 }} }}),
        [0, 1],
        [3.0, 1]
      )}})`;
      break;
  }}

  return (
    <AbsoluteFill
      style={{{{
        justifyContent: "center",
        alignItems: "center",
      }}}}
    >
      <h1
        style={{{{
          fontFamily: FONT.family,
          fontWeight: FONT.weight,
          fontSize: scene.fontSize,
          color: resolveColor(scene.color, inverted),
          letterSpacing: scene.letterSpacing,
          transform,
          opacity,
          textAlign: "center",
          margin: 0,
          padding: "0 60px",
          lineHeight: 1.1,
          whiteSpace: "pre-line",
        }}}}
      >
        {{scene.text}}
      </h1>
    </AbsoluteFill>
  );
}};

// ── Main composition ──────────────────────────────────────────────

export const {component_name}: React.FC = () => {{
  const frame = useCurrentFrame();

  let inverted = false;
  for (const scene of SCENES) {{
    if (frame >= scene.startFrame && scene.invertBg) {{
      inverted = true;
      break;
    }}
  }}

  const bg = inverted ? THEME.accent : THEME.bg;

  return (
    <AbsoluteFill style={{{{ backgroundColor: bg }}}}>
      {{SCENES.map((scene, i) => (
        <Sequence
          key={{i}}
          from={{scene.startFrame}}
          durationInFrames={{scene.endFrame - scene.startFrame}}
        >
          <AnimatedText scene={{scene}} inverted={{inverted}} />
        </Sequence>
      ))}}
    </AbsoluteFill>
  );
}};

// ── Frame calculation ─────────────────────────────────────────────

export function {frames_func}(): number {{
  return TOTAL_FRAMES;
}}
'''
    return template


def update_root_tsx(project_root: Path, name: str, width: int, height: int):
    root_path = project_root / "src" / "Root.tsx"
    if not root_path.exists():
        print(f"  [WARN] Root.tsx not found at {root_path}")
        return

    pascal_name = to_pascal_case(name)
    component_name = f"{pascal_name}Kinetic"
    frames_func = f"calculate{pascal_name}KineticFrames"

    content = root_path.read_text(encoding="utf-8")

    if component_name in content:
        print(f"  [SKIP] {component_name} already registered in Root.tsx")
        return

    # Add import
    import_stmt = f'import {{ {component_name}, {frames_func} }} from "./{component_name}";\n'
    last_import = content.rfind("import ")
    last_import_end = content.find(";\n", last_import) + 2
    content = content[:last_import_end] + import_stmt + content[last_import_end:]

    # Add duration variable
    var_name = f"{pascal_name.lower()}KineticDuration"
    duration_var = f"  const {var_name} = {frames_func}();\n"
    return_idx = content.find("  return (")
    content = content[:return_idx] + duration_var + "\n" + content[return_idx:]

    # Add Composition
    composition = f'''
      {{/* Kinetic: {name} */}}
      <Composition
        id="{component_name}"
        component={{{component_name}}}
        durationInFrames={{{var_name}}}
        fps={{30}}
        width={{{width}}}
        height={{{height}}}
      />
'''
    end_tag = content.rfind("    </>")
    content = content[:end_tag] + composition + content[end_tag:]

    root_path.write_text(content, encoding="utf-8")
    print(f"  [OK] Root.tsx updated with {component_name}")


def main():
    parser = argparse.ArgumentParser(
        description="Generate kinetic typography Remotion component from JSON"
    )
    parser.add_argument("config", help="Path to JSON config file")
    parser.add_argument("--output-dir", help="TSX output directory (default: remotion src/)")
    args = parser.parse_args()

    config_path = Path(args.config).resolve()
    if not config_path.exists():
        print(f"Error: {config_path} does not exist")
        return

    with open(config_path, "r", encoding="utf-8") as f:
        config = json.load(f)

    name = config["name"]
    pascal_name = to_pascal_case(name)
    component_name = f"{pascal_name}Kinetic"

    width = config.get("width", 1080)
    height = config.get("height", 1920)

    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent

    if args.output_dir:
        output_dir = Path(args.output_dir).resolve()
    else:
        output_dir = project_root / "src"

    output_path = output_dir / f"{component_name}.tsx"

    print(f"Project:   {name}")
    print(f"Component: {component_name}")
    print(f"Output:    {output_path}")
    print(f"Scenes:    {len(config['scenes'])}")
    print(f"Size:      {width}x{height}")

    tsx_content = generate_component(config)
    output_path.write_text(tsx_content, encoding="utf-8")
    print(f"\n  [OK] {output_path.name} generated")

    update_root_tsx(project_root, name, width, height)

    print(f"\n{'=' * 60}")
    print("Done!")
    print(f"  Preview: cd {project_root} && npm run start")
    print(f"  Render:  npx remotion render {component_name} out/{name}.mp4")
    print(f"{'=' * 60}")


if __name__ == "__main__":
    main()

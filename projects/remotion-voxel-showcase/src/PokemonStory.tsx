import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { VoxelScene } from "./components/VoxelScene";
import { PRESETS, POKEMON_NAMES, type PresetName } from "./data/voxelData";

const BG = "#1a1a2e";
const FRAMES_PER_POKEMON = 150; // 5 sec each
const GROUP_FRAMES = 150; // 5 sec final

const POKEMON_LABELS: Record<string, { title: string; sub: string; color: string }> = {
  Bulbasaur: { title: "001 Bulbasaur", sub: "Grass / Poison", color: "#26a69a" },
  Charmander: { title: "004 Charmander", sub: "Fire", color: "#ff8c00" },
  Squirtle: { title: "007 Squirtle", sub: "Water", color: "#42a5f5" },
  Pikachu: { title: "025 Pikachu", sub: "Electric", color: "#fdd835" },
};

const PokemonEntrance: React.FC<{ name: PresetName }> = ({ name }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voxels = PRESETS[name];
  const label = POKEMON_LABELS[name];

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const yMin = useMemo(() => Math.min(...voxels.map((v) => v.y)), [voxels]);
  const yMax = useMemo(() => Math.max(...voxels.map((v) => v.y)), [voxels]);

  const rendered = useMemo(() => {
    return voxels.map((v) => {
      const yNorm = yMax === yMin ? 0 : (v.y - yMin) / (yMax - yMin);
      const stagger = yNorm * 15;
      const localSpring = spring({
        frame: Math.max(0, frame - stagger),
        fps,
        config: { damping: 10, stiffness: 120 },
      });

      return {
        x: v.x,
        y: v.y + interpolate(localSpring, [0, 1], [12, 0]),
        z: v.z,
        color: v.color,
        opacity: interpolate(localSpring, [0, 1], [0, 1], {
          extrapolateRight: "clamp",
        }),
        scale: interpolate(localSpring, [0, 1], [0.3, 1]),
      };
    });
  }, [frame, fps, voxels, yMin, yMax]);

  // Text fade
  const textOpacity = interpolate(frame, [30, 50, 120, FRAMES_PER_POKEMON], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  void enterSpring;

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <VoxelScene voxels={rendered} cellSize={30} offsetY={50} />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: label?.color ?? "#fff",
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: -1,
            textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          }}
        >
          {label?.title}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: "rgba(255,255,255,0.7)",
            fontFamily: "Inter, system-ui, sans-serif",
            marginTop: 8,
          }}
        >
          {label?.sub}
        </div>
      </div>
    </div>
  );
};

const GroupShot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Place all 4 pokemon side by side with offsets
  const offsets: [PresetName, number, number][] = [
    ["Bulbasaur", -14, 6],
    ["Charmander", -5, -4],
    ["Squirtle", 5, -4],
    ["Pikachu", 14, 6],
  ];

  const allVoxels = useMemo(() => {
    const result: {
      x: number;
      y: number;
      z: number;
      color: number;
      opacity: number;
      scale: number;
    }[] = [];

    offsets.forEach(([name, ox, oz], groupIdx) => {
      const voxels = PRESETS[name];
      const staggerBase = groupIdx * 10;

      voxels.forEach((v) => {
        const localSpring = spring({
          frame: Math.max(0, frame - staggerBase),
          fps,
          config: { damping: 14, stiffness: 100 },
        });

        result.push({
          x: v.x + ox,
          y: v.y + interpolate(localSpring, [0, 1], [10, 0]),
          z: v.z + oz,
          color: v.color,
          opacity: interpolate(localSpring, [0, 1], [0, 1], {
            extrapolateRight: "clamp",
          }),
          scale: 1,
        });
      });
    });

    return result;
  }, [frame, fps]);

  const titleOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <VoxelScene voxels={allVoxels} cellSize={18} offsetY={80} />
      <div
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#fdd835",
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: -2,
            textShadow: "0 2px 30px rgba(253,216,53,0.4)",
          }}
        >
          Choose Your Starter!
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity * 0.6,
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "rgba(255,255,255,0.5)",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          Voxel Toy Box × Pokemon
        </div>
      </div>
    </div>
  );
};

export const PokemonStory: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      {POKEMON_NAMES.map((name, i) => (
        <Sequence
          key={name}
          from={i * FRAMES_PER_POKEMON}
          durationInFrames={FRAMES_PER_POKEMON}
        >
          <PokemonEntrance name={name} />
        </Sequence>
      ))}
      <Sequence
        from={POKEMON_NAMES.length * FRAMES_PER_POKEMON}
        durationInFrames={GROUP_FRAMES}
      >
        <GroupShot />
      </Sequence>
    </AbsoluteFill>
  );
};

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
import { PRESETS, type PresetName } from "./data/voxelData";

const BG = "#0d1117";
const SOLO_FRAMES = 180; // 6 sec each
const GROUP_FRAMES = 180; // 6 sec final

const POKEMON_ORDER: PresetName[] = [
  "Pikachu",
  "Charmander",
  "Squirtle",
  "Bulbasaur",
];

const LABELS: Record<
  string,
  { title: string; sub: string; color: string; glow: string }
> = {
  Pikachu: {
    title: "PIKACHU",
    sub: "Electric Type",
    color: "#fdd835",
    glow: "rgba(253,216,53,0.6)",
  },
  Charmander: {
    title: "CHARMANDER",
    sub: "Fire Type",
    color: "#ff8c00",
    glow: "rgba(255,140,0,0.6)",
  },
  Squirtle: {
    title: "SQUIRTLE",
    sub: "Water Type",
    color: "#42a5f5",
    glow: "rgba(66,165,245,0.6)",
  },
  Bulbasaur: {
    title: "BULBASAUR",
    sub: "Grass / Poison",
    color: "#26a69a",
    glow: "rgba(38,166,154,0.6)",
  },
};

/* ─── Solo Pokemon with 360° turntable ─── */
const SoloPokemon: React.FC<{ name: PresetName }> = ({ name }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voxels = PRESETS[name];
  const label = LABELS[name];

  // Spring entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 80 },
  });

  // Exit fade
  const exitOpacity = interpolate(
    frame,
    [SOLO_FRAMES - 20, SOLO_FRAMES],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // 360° turntable rotation
  const rotation = interpolate(frame, [0, SOLO_FRAMES], [0, Math.PI * 2]);

  // Zoom breathing: start small → zoom in → ease back
  const cellSize = interpolate(
    frame,
    [0, 30, 90, 150, SOLO_FRAMES],
    [20, 28, 34, 28, 22],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Vertical bounce on entrance
  const bounceY = interpolate(enterSpring, [0, 1], [200, 0]);

  const rendered = useMemo(() => {
    return voxels.map((v) => ({
      x: v.x,
      y: v.y,
      z: v.z,
      color: v.color,
      opacity: enterSpring * exitOpacity,
      scale: interpolate(enterSpring, [0, 1], [0.5, 1]),
    }));
  }, [voxels, enterSpring, exitOpacity]);

  // Text animations
  const textOpacity = interpolate(
    frame,
    [30, 50, SOLO_FRAMES - 30, SOLO_FRAMES - 10],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const textSlide = interpolate(frame, [30, 50], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <VoxelScene
        voxels={rendered}
        cellSize={cellSize}
        rotation={rotation}
        offsetY={bounceY + 30}
      />
      {/* Glow ring behind the pokemon */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${label.glow} 0%, transparent 70%)`,
          opacity: enterSpring * exitOpacity * 0.4,
        }}
      />
      {/* Label */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: textOpacity,
          transform: `translateY(${textSlide}px)`,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: label.color,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: 4,
            textShadow: `0 0 40px ${label.glow}, 0 2px 20px rgba(0,0,0,0.5)`,
          }}
        >
          {label.title}
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 600,
            color: "rgba(255,255,255,0.7)",
            fontFamily: "Inter, system-ui, sans-serif",
            marginTop: 12,
          }}
        >
          {label.sub}
        </div>
      </div>
    </div>
  );
};

/* ─── Group shot with camera sweep ─── */
const GroupSpin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera sweeps 270° around the group
  const rotation = interpolate(frame, [0, GROUP_FRAMES], [0, Math.PI * 1.5]);

  // Zoom pulse
  const cellSize = interpolate(
    frame,
    [0, 60, 120, GROUP_FRAMES],
    [14, 18, 16, 14],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const offsets: [PresetName, number, number][] = [
    ["Pikachu", -12, -8],
    ["Charmander", 12, -8],
    ["Squirtle", -12, 8],
    ["Bulbasaur", 12, 8],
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

    offsets.forEach(([name, ox, oz], idx) => {
      const voxels = PRESETS[name];
      const stagger = idx * 8;
      const localSpring = spring({
        frame: Math.max(0, frame - stagger),
        fps,
        config: { damping: 10, stiffness: 90 },
      });

      voxels.forEach((v) => {
        result.push({
          x: v.x + ox,
          y: v.y + interpolate(localSpring, [0, 1], [15, 0]),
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

  const titleOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <VoxelScene
        voxels={allVoxels}
        cellSize={cellSize}
        rotation={rotation}
        offsetY={60}
      />
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: "#fdd835",
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: -2,
            textShadow:
              "0 0 40px rgba(253,216,53,0.5), 0 2px 30px rgba(0,0,0,0.5)",
          }}
        >
          Choose Your Starter!
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity * 0.5,
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "rgba(255,255,255,0.4)",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          Voxel Toy Box × Pokemon
        </div>
      </div>
    </div>
  );
};

/* ─── Main composition ─── */
export const PokemonDynamic: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      {POKEMON_ORDER.map((name, i) => (
        <Sequence
          key={name}
          from={i * SOLO_FRAMES}
          durationInFrames={SOLO_FRAMES}
        >
          <SoloPokemon name={name} />
        </Sequence>
      ))}
      <Sequence
        from={POKEMON_ORDER.length * SOLO_FRAMES}
        durationInFrames={GROUP_FRAMES}
      >
        <GroupSpin />
      </Sequence>
    </AbsoluteFill>
  );
};

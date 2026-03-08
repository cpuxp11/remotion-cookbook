import React, { useMemo } from "react";
import { useCurrentFrame, interpolate, Sequence } from "remotion";
import { VoxelScene } from "../components/VoxelScene";
import { Title } from "../components/Title";
import { PRESETS, PRESET_NAMES, type PresetName } from "../data/voxelData";

const FRAMES_PER_PRESET = 60; // 2 seconds each
const FADE_FRAMES = 12;

const PresetDisplay: React.FC<{ name: PresetName }> = ({ name }) => {
  const frame = useCurrentFrame();
  const voxels = PRESETS[name];

  const opacity = interpolate(
    frame,
    [0, FADE_FRAMES, FRAMES_PER_PRESET - FADE_FRAMES, FRAMES_PER_PRESET],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Gentle rotation effect via offset
  const rotateOffset = interpolate(frame, [0, FRAMES_PER_PRESET], [-10, 10]);

  const displayVoxels = useMemo(
    () =>
      voxels.map((v) => ({
        ...v,
        opacity: 1,
        scale: 1,
      })),
    [voxels],
  );

  // Smaller cell size for Twins which is wider
  const cellSize = name === "Twins" ? 20 : 28;

  return (
    <div style={{ width: "100%", height: "100%", opacity }}>
      <VoxelScene
        voxels={displayVoxels}
        cellSize={cellSize}
        offsetX={rotateOffset}
        offsetY={name === "Twins" ? 80 : 40}
      />
      <div
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 42,
          fontWeight: 700,
          color: "#4a3728",
          fontFamily: "Inter, system-ui, sans-serif",
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {name}
      </div>
    </div>
  );
};

export const GalleryScene: React.FC = () => {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      {PRESET_NAMES.map((name, i) => (
        <Sequence
          key={name}
          from={i * FRAMES_PER_PRESET}
          durationInFrames={FRAMES_PER_PRESET}
        >
          <PresetDisplay name={name} />
        </Sequence>
      ))}
    </div>
  );
};

import React, { useMemo } from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { VoxelScene } from "../components/VoxelScene";
import { PRESETS } from "../data/voxelData";

export const AssemblyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sort Eagle voxels by Y ascending (build from bottom up)
  const sortedVoxels = useMemo(() => {
    return [...PRESETS.Eagle].sort((a, b) => a.y - b.y || a.x - b.x);
  }, []);

  const totalVoxels = sortedVoxels.length;
  const buildFrames = 240; // 8 seconds to build
  const holdFrames = 60; // 2 seconds hold

  const voxels = useMemo(() => {
    return sortedVoxels.map((v, i) => {
      // Each voxel appears at a staggered time
      const appearFrame = (i / totalVoxels) * buildFrames;
      const localFrame = frame - appearFrame;

      if (localFrame < 0) return null;

      // Spring animation for drop-in effect
      const dropProgress = spring({
        frame: localFrame,
        fps,
        config: { damping: 12, stiffness: 120, mass: 0.8 },
      });

      // Voxel drops in from above
      const dropOffset = interpolate(dropProgress, [0, 1], [8, 0]);
      const scale = interpolate(dropProgress, [0, 1], [0.3, 1]);
      const opacity = interpolate(dropProgress, [0, 1], [0, 1], {
        extrapolateRight: "clamp",
      });

      return {
        x: v.x,
        y: v.y + dropOffset,
        z: v.z,
        color: v.color,
        opacity,
        scale,
      };
    }).filter((v): v is NonNullable<typeof v> => v !== null);
  }, [frame, fps, sortedVoxels, totalVoxels]);

  // Fade in the whole scene
  const sceneOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  void holdFrames;

  return (
    <div style={{ width: "100%", height: "100%", opacity: sceneOpacity }}>
      <VoxelScene voxels={voxels} cellSize={28} offsetY={40} />
    </div>
  );
};

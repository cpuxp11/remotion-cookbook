import React, { useMemo } from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { VoxelScene } from "../components/VoxelScene";
import { Title } from "../components/Title";
import { PRESETS } from "../data/voxelData";

export const WaddleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const penguinVoxels = PRESETS.Penguin;

  // Penguin Y range for normalizing sway
  const yMin = useMemo(
    () => Math.min(...penguinVoxels.map((v) => v.y)),
    [penguinVoxels],
  );
  const yMax = useMemo(
    () => Math.max(...penguinVoxels.map((v) => v.y)),
    [penguinVoxels],
  );

  // Intro: penguin assembles in first 30 frames
  const introProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const voxels = useMemo(() => {
    // Waddle parameters
    const waddleSpeed = 0.25; // radians per frame
    const swayAmplitude = 1.2; // max X offset at top
    const bounceAmplitude = 0.4; // Y bounce
    const waddleCycle = Math.sin(frame * waddleSpeed);
    const bounceCycle = Math.abs(Math.sin(frame * waddleSpeed * 2));

    // Wing flap: wings sway outward when body sways
    const wingFlap = Math.sin(frame * waddleSpeed) * 0.8;

    return penguinVoxels.map((v) => {
      // Normalize height: 0 (feet) → 1 (head)
      const yNorm = yMax === yMin ? 0 : (v.y - yMin) / (yMax - yMin);

      // Pendulum sway: top sways more than bottom
      const sway = waddleCycle * swayAmplitude * yNorm * yNorm;

      // Bounce: whole body bounces slightly
      const bounce = bounceCycle * bounceAmplitude;

      // Wing flap: only for wing voxels (|x| >= 4)
      const isWing = Math.abs(v.x) >= 4;
      const wingOffset = isWing ? wingFlap * Math.sign(v.x) * 0.5 : 0;

      // Slow forward movement
      const forwardProgress = interpolate(
        frame,
        [0, durationInFrames],
        [0, 3],
      );

      // Intro: drop from above
      const introOffset = interpolate(introProgress, [0, 1], [15, 0]);
      const introOpacity = interpolate(introProgress, [0, 1], [0, 1], {
        extrapolateRight: "clamp",
      });

      return {
        x: v.x + sway + wingOffset,
        y: v.y + bounce + introOffset,
        z: v.z + forwardProgress,
        color: v.color,
        opacity: introOpacity,
        scale: 1,
      };
    });
  }, [
    frame,
    fps,
    penguinVoxels,
    yMin,
    yMax,
    introProgress,
    durationInFrames,
  ]);

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <VoxelScene voxels={voxels} cellSize={30} offsetY={60} />
      <Title
        text="Waddle Waddle"
        subtitle="Penguin on Ice"
        durationInFrames={durationInFrames}
        fadeIn={20}
        fadeOut={20}
      />
    </div>
  );
};

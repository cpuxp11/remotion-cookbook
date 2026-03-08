import React, { useMemo } from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { VoxelScene } from "../components/VoxelScene";
import { PRESETS, type VoxelData } from "../data/voxelData";
import {
  initDismantle,
  getScatteredPositions,
  interpolateToTarget,
} from "../utils/physics";

// Phase timings (in frames at 30fps)
const DISMANTLE_FRAMES = 120; // 4 sec: voxels scatter
const WAIT_FRAMES = 30; // 1 sec: pause on floor
const REBUILD_FRAMES = 180; // 6 sec: reassemble to Cat
const HOLD_FRAMES = 30; // 1 sec: hold Cat

export const TransformScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eagleVoxels = PRESETS.Eagle;
  const catVoxels = PRESETS.Cat;

  // Pre-compute scattered positions at end of dismantle phase
  const dismantled = useMemo(
    () => initDismantle(eagleVoxels, 9999),
    [eagleVoxels],
  );
  const settled = useMemo(
    () => getScatteredPositions(dismantled, DISMANTLE_FRAMES),
    [dismantled],
  );

  // Match Eagle voxels → Cat voxels (pair by index, handle count diff)
  const maxCount = Math.max(eagleVoxels.length, catVoxels.length);
  const pairedSettled = useMemo(() => {
    const result: { x: number; y: number; z: number; color: number }[] = [];
    for (let i = 0; i < maxCount; i++) {
      if (i < settled.length) {
        result.push(settled[i]);
      } else {
        // Extra Cat voxels: start from center of pile
        const src = settled[i % settled.length];
        result.push({
          x: src.x * 0.3,
          y: -14,
          z: src.z * 0.3,
          color: catVoxels[i].color,
        });
      }
    }
    return result;
  }, [settled, catVoxels, maxCount]);

  const pairedTargets = useMemo(() => {
    const result: (VoxelData | null)[] = [];
    for (let i = 0; i < maxCount; i++) {
      result.push(i < catVoxels.length ? catVoxels[i] : null);
    }
    return result;
  }, [catVoxels, maxCount]);

  // Sort Cat targets by Y for stagger delay
  const catYMin = useMemo(
    () => Math.min(...catVoxels.map((v) => v.y)),
    [catVoxels],
  );
  const catYMax = useMemo(
    () => Math.max(...catVoxels.map((v) => v.y)),
    [catVoxels],
  );

  const voxels = useMemo(() => {
    const rebuildStart = DISMANTLE_FRAMES + WAIT_FRAMES;

    if (frame < DISMANTLE_FRAMES) {
      // Phase 1: Dismantling - simulate physics frame by frame
      const currentState = getScatteredPositions(dismantled, frame);
      return currentState.map((sv) => ({
        x: sv.x,
        y: sv.y,
        z: sv.z,
        color: sv.color,
        opacity: 1,
        scale: 1,
      }));
    }

    if (frame < rebuildStart) {
      // Phase 2: Waiting on floor
      return settled.map((sv) => ({
        x: sv.x,
        y: sv.y,
        z: sv.z,
        color: sv.color,
        opacity: 1,
        scale: 1,
      }));
    }

    // Phase 3 & 4: Rebuild to Cat
    const rebuildFrame = frame - rebuildStart;
    const results: {
      x: number;
      y: number;
      z: number;
      color: number;
      opacity: number;
      scale: number;
    }[] = [];

    for (let i = 0; i < maxCount; i++) {
      const target = pairedTargets[i];
      const scattered = pairedSettled[i];

      if (!target) {
        // This Eagle voxel has no Cat target → fade out
        const fadeProgress = Math.min(1, rebuildFrame / 30);
        results.push({
          ...scattered,
          opacity: 1 - fadeProgress,
          scale: 1,
        });
        continue;
      }

      // Stagger delay based on target Y position (bottom first)
      const yNorm =
        catYMax === catYMin
          ? 0
          : (target.y - catYMin) / (catYMax - catYMin);
      const staggerDelay = yNorm * 60; // up to 2 sec delay for top voxels

      const localRebuildFrame = rebuildFrame - staggerDelay;
      const progress = Math.max(0, localRebuildFrame / (REBUILD_FRAMES - 60));

      const pos = interpolateToTarget(scattered, target, progress);

      // Spring scale for pop-in at end
      const scaleSpring =
        progress >= 0.9
          ? spring({
              frame: Math.max(0, (progress - 0.9) * (REBUILD_FRAMES - 60)),
              fps,
              config: { damping: 10, stiffness: 150 },
            })
          : 1;

      results.push({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        color: target.color,
        opacity: 1,
        scale: 0.8 + 0.2 * scaleSpring,
      });
    }

    return results;
  }, [
    frame,
    fps,
    dismantled,
    settled,
    pairedSettled,
    pairedTargets,
    maxCount,
    catYMin,
    catYMax,
  ]);

  void HOLD_FRAMES;

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <VoxelScene voxels={voxels} cellSize={28} offsetY={40} />
    </div>
  );
};

import type { VoxelData } from "../data/voxelData";

export const GRAVITY = 0.025;
export const BOUNCE_DAMPING = 0.5;
export const FRICTION = 0.9;
export const PHYSICS_FLOOR = -14; // floor for scattered voxels
export const REBUILD_SPEED = 0.12;
export const REBUILD_SNAP = 0.01;

// Seeded PRNG for deterministic physics
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ScatteredVoxel {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  color: number;
}

// Initialize dismantle velocities for each voxel
export function initDismantle(
  voxels: VoxelData[],
  seed: number,
): ScatteredVoxel[] {
  const rand = mulberry32(seed);
  return voxels.map((v) => ({
    x: v.x,
    y: v.y,
    z: v.z,
    vx: (rand() - 0.5) * 0.8,
    vy: rand() * 0.5,
    vz: (rand() - 0.5) * 0.8,
    color: v.color,
  }));
}

// Simulate physics for a given number of frames from initial state
export function simulateFrame(sv: ScatteredVoxel): ScatteredVoxel {
  let { x, y, z, vx, vy, vz, color } = sv;
  vy -= GRAVITY;
  x += vx;
  y += vy;
  z += vz;
  if (y <= PHYSICS_FLOOR) {
    y = PHYSICS_FLOOR;
    vy *= -BOUNCE_DAMPING;
    vx *= FRICTION;
    vz *= FRICTION;
  }
  return { x, y, z, vx, vy, vz, color };
}

// Get scattered positions after N frames
export function getScatteredPositions(
  initial: ScatteredVoxel[],
  frames: number,
): ScatteredVoxel[] {
  let state = initial.map((s) => ({ ...s }));
  for (let f = 0; f < frames; f++) {
    state = state.map(simulateFrame);
  }
  return state;
}

// Interpolate from scattered position to target, with stagger
export function interpolateToTarget(
  scattered: { x: number; y: number; z: number },
  target: { x: number; y: number; z: number },
  progress: number,
): { x: number; y: number; z: number } {
  const t = Math.min(1, Math.max(0, progress));
  const eased = t * t * (3 - 2 * t); // smoothstep
  return {
    x: scattered.x + (target.x - scattered.x) * eased,
    y: scattered.y + (target.y - scattered.y) * eased,
    z: scattered.z + (target.z - scattered.z) * eased,
  };
}

export const COS30 = Math.cos(Math.PI / 6); // ~0.866
export const SIN30 = 0.5;

/** Rotate (x,y,z) around the Y-axis by `angle` radians */
export function rotateY(
  x: number,
  y: number,
  z: number,
  angle: number,
): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos - z * sin, y, x * sin + z * cos];
}

export function toScreen(
  x: number,
  y: number,
  z: number,
  cellSize: number,
): [number, number] {
  const sx = (x - z) * COS30 * cellSize;
  const sy = (x + z) * SIN30 * cellSize - y * cellSize;
  return [sx, sy];
}

/**
 * Depth key for painter's algorithm (draw smallest value first = furthest from viewer).
 *
 * The isometric view direction is (1,1,1). The depth of a point is its dot
 * product with that view vector: depth = x + y + z.
 *
 * This is a single continuous scalar that is correct for any floating-point
 * rotated coordinates. The old bucket-multiplier heuristic (y*10000 + (x+z)*100 + x)
 * only worked for integer coords and produced non-total-ordering for floats,
 * causing arbitrary Z-fighting during Y-axis rotation.
 */
export function depthKey(x: number, y: number, z: number): number {
  return x + y + z;
}

// Compute bounding box of voxels in screen space
export function computeBounds(
  voxels: { x: number; y: number; z: number }[],
  cellSize: number,
): { minX: number; maxX: number; minY: number; maxY: number } {
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  for (const v of voxels) {
    const [sx, sy] = toScreen(v.x, v.y, v.z, cellSize);
    const hw = COS30 * cellSize;
    minX = Math.min(minX, sx - hw);
    maxX = Math.max(maxX, sx + hw);
    minY = Math.min(minY, sy - cellSize);
    maxY = Math.max(maxY, sy + cellSize);
  }
  return { minX, maxX, minY, maxY };
}

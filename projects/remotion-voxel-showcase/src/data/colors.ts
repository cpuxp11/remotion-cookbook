export const COLORS = {
  DARK: 0x4a3728,
  LIGHT: 0x654321,
  WHITE: 0xf0f0f0,
  GOLD: 0xffd700,
  BLACK: 0x111111,
  WOOD: 0x3b2f2f,
  GREEN: 0x228b22,
  TALON: 0xe5c100,
  // Pokemon colors
  YELLOW: 0xfdd835,
  RED: 0xe53935,
  ORANGE: 0xff8c00,
  CREAM: 0xfff8e1,
  BLUE: 0x42a5f5,
  TEAL: 0x26a69a,
  DKGREEN: 0x1b5e20,
  BROWN: 0x795548,
} as const;

export const BG_COLOR = "#f0f2f5";
export const FLOOR_Y = -12;

export function hexToRgb(hex: number): string {
  const r = (hex >> 16) & 0xff;
  const g = (hex >> 8) & 0xff;
  const b = hex & 0xff;
  return `rgb(${r},${g},${b})`;
}

export function hexToFaces(hex: number): {
  top: string;
  left: string;
  right: string;
} {
  const r = (hex >> 16) & 0xff;
  const g = (hex >> 8) & 0xff;
  const b = hex & 0xff;
  return {
    top: `rgb(${Math.min(255, r + 40)},${Math.min(255, g + 40)},${Math.min(255, b + 40)})`,
    left: `rgb(${r},${g},${b})`,
    right: `rgb(${Math.max(0, r - 30)},${Math.max(0, g - 30)},${Math.max(0, b - 30)})`,
  };
}

const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));

/**
 * Face colors that respond to Y-axis rotation with a fixed world-space light source.
 *
 * Previous implementation used cos(rotation) with a linear bias, which collapsed
 * both face brightnesses to the same value at rotation=π/2 (flat, directionless look).
 *
 * This version computes the actual world-space face normals after rotation and takes
 * their dot product with a fixed light direction, producing physically correct
 * directional shading at all rotation angles.
 *
 * Face normals in unrotated model space (isometric left/right faces of a unit voxel):
 *   Left face  normal ≈ (-cos30, 0, -sin30) = (-0.866, 0, -0.5)
 *   Right face normal ≈ (+cos30, 0, -sin30) = (+0.866, 0, -0.5)
 *
 * Fixed light direction in world space (upper-right-front, XZ plane):
 *   L = (0.577, 0, -0.577)  [normalized diagonal]
 *
 * Brightness adjustment range: [-30, +30] mapped from dot product [0, 1].
 */
export function hexToFacesRotated(
  hex: number,
  rotation: number,
): { top: string; left: string; right: string } {
  const r = (hex >> 16) & 0xff;
  const g = (hex >> 8) & 0xff;
  const b = hex & 0xff;

  const cosR = Math.cos(rotation);
  const sinR = Math.sin(rotation);

  // Rotate face normals around Y-axis with the model
  // Left face unrotated normal: (-0.866, 0, -0.5)
  const lnx = -cosR * 0.866 + sinR * 0.5;
  const lnz = -sinR * 0.866 - cosR * 0.5;
  // Right face unrotated normal: (+0.866, 0, -0.5)
  const rnx = cosR * 0.866 + sinR * 0.5;
  const rnz = sinR * 0.866 - cosR * 0.5;

  // Fixed light direction in world space (XZ components only — Y is top-face territory)
  const lx = 0.577;
  const lz = -0.577;

  // Dot product, clamped to [0,1] (no negative light)
  const leftDot  = Math.max(0, lnx * lx + lnz * lz);
  const rightDot = Math.max(0, rnx * lx + rnz * lz);

  // Map [0, 1] → [-30, +30] brightness offset
  const leftAdj  = Math.round(leftDot  * 60) - 30;
  const rightAdj = Math.round(rightDot * 60) - 30;

  return {
    top:   `rgb(${clamp(r + 40)},${clamp(g + 40)},${clamp(b + 40)})`,
    left:  `rgb(${clamp(r + leftAdj)},${clamp(g + leftAdj)},${clamp(b + leftAdj)})`,
    right: `rgb(${clamp(r + rightAdj)},${clamp(g + rightAdj)},${clamp(b + rightAdj)})`,
  };
}

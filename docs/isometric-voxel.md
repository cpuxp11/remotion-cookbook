# Isometric Voxel Animation Pattern

## Core Formula: 3D → 2D Isometric Conversion

```ts
const COS30 = Math.cos(Math.PI / 6); // 0.866
const SIN30 = 0.5;

// 3D coordinates → screen coordinates
screenX = (x - z) * COS30 * cellSize;
screenY = (x + z) * SIN30 * cellSize - y * cellSize;
```

## SVG 3-Face Voxel (IsometricVoxel)

One voxel = 3 polygons (top/left/right):

```
hw = COS30 * cellSize  // half-width
hh = 0.5 * cellSize    // half-height
h  = cellSize           // full height

Top:   (sx, sy-h) → (sx+hw, sy-hh) → (sx, sy) → (sx-hw, sy-hh)
Right: (sx+hw, sy-hh) → (sx+hw, sy+hh) → (sx, sy+h) → (sx, sy)
Left:  (sx-hw, sy-hh) → (sx, sy) → (sx, sy+h) → (sx-hw, sy+hh)
```

Depth cues: top +40 brightness, left original, right -30 brightness

## Painter's Algorithm (z-order sorting)

```ts
sortKey = y * 10000 + (x + z) * 100 + x  // ascending sort
```

- 낮은 y → 높은 y (draw from bottom)
- 낮은 (x+z) → 높은 (x+z) (draw from back)

## Physics Simulation (Destruction Effect)

```ts
GRAVITY = 0.025           // vy -= 0.025/frame
BOUNCE_DAMPING = 0.5      // on floor collision: vy *= -0.5
FRICTION = 0.9            // on floor collision: vx,vz *= 0.9
FLOOR_Y = -14             // floor position
```

Initial velocity: vx = ±0.4, vy = 0~0.5, vz = ±0.4 (seeded PRNG)

## Reassembly Animation

```ts
// smoothstep interpolation
eased = t² × (3 - 2t)
pos = scattered + (target - scattered) * eased

// height-based stagger: bottom-to-top sequential start
staggerDelay = yNormalized * 60frames
```

## Voxel Data Generation

- `setBlock(map, x, y, z, color)`: coordinate rounding + Map dedup
- `generateSphere(map, cx, cy, cz, r, color, sy)`: ellipsoid rasterization (sy=y-axis scale)
- seeded PRNG (mulberry32) required — `Math.random()` banned in Remotion

## Recommended Settings

| Item | Value | Note |
|------|-------|------|
| cellSize | 20~32px | adjust by voxel count |
| fps | 30 | standard |
| Resolution | 1920×1080 | |
| Assembly speed | ~1 voxel/1.5frame | spring drop-in |
| Destruction time | 4sec (120f) | until floor settle |
| Reassembly time | 6sec (180f) | including stagger |

## Color Palette (Voxel Toy Box)

```ts
DARK: #4A3728   LIGHT: #654321   WHITE: #F0F0F0   GOLD: #FFD700
BLACK: #111111  WOOD: #3B2F2F    GREEN: #228B22   TALON: #E5C100
```

import { COLORS, FLOOR_Y } from "./colors";

export interface VoxelData {
  x: number;
  y: number;
  z: number;
  color: number;
}

// Seeded PRNG (mulberry32) - deterministic across renders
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

function setBlock(
  map: Map<string, VoxelData>,
  x: number,
  y: number,
  z: number,
  color: number,
) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const rz = Math.round(z);
  map.set(`${rx},${ry},${rz}`, { x: rx, y: ry, z: rz, color });
}

function generateSphere(
  map: Map<string, VoxelData>,
  cx: number,
  cy: number,
  cz: number,
  r: number,
  col: number,
  sy = 1,
) {
  const r2 = r * r;
  for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
    for (let y = Math.floor(cy - r * sy); y <= Math.ceil(cy + r * sy); y++) {
      for (let z = Math.floor(cz - r); z <= Math.ceil(cz + r); z++) {
        const dx = x - cx;
        const dy = (y - cy) / sy;
        const dz = z - cz;
        if (dx * dx + dy * dy + dz * dz <= r2) {
          setBlock(map, x, y, z, col);
        }
      }
    }
  }
}

function generateEagle(rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();
  for (let x = -8; x < 8; x++) {
    const y = Math.sin(x * 0.2) * 1.5;
    const z = Math.cos(x * 0.1) * 1.5;
    generateSphere(map, x, y, z, 1.8, COLORS.WOOD);
    if (rand() > 0.7)
      generateSphere(map, x, y + 2, z + (rand() - 0.5) * 3, 1.5, COLORS.GREEN);
  }
  const EX = 0, EY = 2, EZ = 2;
  generateSphere(map, EX, EY + 6, EZ, 4.5, COLORS.DARK, 1.4);
  for (let x = EX - 2; x <= EX + 2; x++)
    for (let y = EY + 4; y <= EY + 9; y++)
      setBlock(map, x, y, EZ + 3, COLORS.LIGHT);
  for (const x of [-4, -3, 3, 4])
    for (let y = EY + 4; y <= EY + 10; y++)
      for (let z = EZ - 2; z <= EZ + 3; z++)
        setBlock(map, x, y, z, COLORS.DARK);
  for (let x = EX - 2; x <= EX + 2; x++)
    for (let y = EY; y <= EY + 4; y++)
      for (let z = EZ - 5; z <= EZ - 3; z++)
        setBlock(map, x, y, z, COLORS.WHITE);
  const HY = EY + 12, HZ = EZ + 1;
  generateSphere(map, EX, HY, HZ, 2.8, COLORS.WHITE);
  generateSphere(map, EX, HY - 2, HZ, 2.5, COLORS.WHITE);
  for (const o of [[-2, 0], [-2, 1], [2, 0], [2, 1]])
    setBlock(map, EX + o[0], EY + o[1], EZ, COLORS.TALON);
  for (const o of [[0, 1], [0, 2], [1, 1], [-1, 1]])
    setBlock(map, EX + o[0], HY, HZ + 2 + o[1], COLORS.GOLD);
  setBlock(map, EX, HY - 1, HZ + 3, COLORS.GOLD);
  for (const o of [[-1.5, COLORS.BLACK], [1.5, COLORS.BLACK]] as const)
    setBlock(map, EX + o[0], HY + 0.5, HZ + 1.5, o[1]);
  for (const o of [[-1.5, COLORS.WHITE], [1.5, COLORS.WHITE]] as const)
    setBlock(map, EX + o[0], HY + 1.5, HZ + 1.5, o[1]);
  return Array.from(map.values());
}

function generateCat(rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();
  const CY = FLOOR_Y + 1, CX = 0, CZ = 0;
  generateSphere(map, CX - 3, CY + 2, CZ, 2.2, COLORS.DARK, 1.2);
  generateSphere(map, CX + 3, CY + 2, CZ, 2.2, COLORS.DARK, 1.2);
  for (let y = 0; y < 7; y++) {
    const r = 3.5 - y * 0.2;
    generateSphere(map, CX, CY + 2 + y, CZ, r, COLORS.DARK);
    generateSphere(map, CX, CY + 2 + y, CZ + 2, r * 0.6, COLORS.WHITE);
  }
  for (let y = 0; y < 5; y++) {
    setBlock(map, CX - 1.5, CY + y, CZ + 3, COLORS.WHITE);
    setBlock(map, CX + 1.5, CY + y, CZ + 3, COLORS.WHITE);
    setBlock(map, CX - 1.5, CY + y, CZ + 2, COLORS.WHITE);
    setBlock(map, CX + 1.5, CY + y, CZ + 2, COLORS.WHITE);
  }
  const CHY = CY + 9;
  generateSphere(map, CX, CHY, CZ, 3.2, COLORS.LIGHT, 0.8);
  for (const side of [[-2, 1], [2, 1]]) {
    setBlock(map, CX + side[0], CHY + 3, CZ, COLORS.DARK);
    setBlock(map, CX + side[0] * 0.8, CHY + 3, CZ + 1, COLORS.WHITE);
    setBlock(map, CX + side[0], CHY + 4, CZ, COLORS.DARK);
  }
  for (let i = 0; i < 12; i++) {
    const a = i * 0.3, tx = Math.cos(a) * 4.5, tz = Math.sin(a) * 4.5;
    if (tz > -2) {
      setBlock(map, CX + tx, CY, CZ + tz, COLORS.DARK);
      setBlock(map, CX + tx, CY + 1, CZ + tz, COLORS.DARK);
    }
  }
  setBlock(map, CX - 1, CHY + 0.5, CZ + 2.5, COLORS.GOLD);
  setBlock(map, CX + 1, CHY + 0.5, CZ + 2.5, COLORS.GOLD);
  setBlock(map, CX - 1, CHY + 0.5, CZ + 3, COLORS.BLACK);
  setBlock(map, CX + 1, CHY + 0.5, CZ + 3, COLORS.BLACK);
  setBlock(map, CX, CHY, CZ + 3, COLORS.TALON);
  void rand; // consume to keep signature consistent
  return Array.from(map.values());
}

function generateRabbit(rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();
  const LOG_Y = FLOOR_Y + 2.5, RX = 0, RZ = 0;
  for (let x = -6; x <= 6; x++) {
    const radius = 2.8 + Math.sin(x * 0.5) * 0.2;
    generateSphere(map, x, LOG_Y, 0, radius, COLORS.DARK);
    if (x === -6 || x === 6)
      generateSphere(map, x, LOG_Y, 0, radius - 0.5, COLORS.WOOD);
    if (rand() > 0.8)
      setBlock(map, x, LOG_Y + radius, (rand() - 0.5) * 2, COLORS.GREEN);
  }
  const BY = LOG_Y + 2.5;
  generateSphere(map, RX - 1.5, BY + 1.5, RZ - 1.5, 1.8, COLORS.WHITE);
  generateSphere(map, RX + 1.5, BY + 1.5, RZ - 1.5, 1.8, COLORS.WHITE);
  generateSphere(map, RX, BY + 2, RZ, 2.2, COLORS.WHITE, 0.8);
  generateSphere(map, RX, BY + 2.5, RZ + 1.5, 1.5, COLORS.WHITE);
  setBlock(map, RX - 1.2, BY, RZ + 2.2, COLORS.LIGHT);
  setBlock(map, RX + 1.2, BY, RZ + 2.2, COLORS.LIGHT);
  setBlock(map, RX - 2.2, BY, RZ - 0.5, COLORS.WHITE);
  setBlock(map, RX + 2.2, BY, RZ - 0.5, COLORS.WHITE);
  generateSphere(map, RX, BY + 1.5, RZ - 2.5, 1.0, COLORS.WHITE);
  const HY = BY + 4.5, HZ = RZ + 1;
  generateSphere(map, RX, HY, HZ, 1.7, COLORS.WHITE);
  generateSphere(map, RX - 1.1, HY - 0.5, HZ + 0.5, 1.0, COLORS.WHITE);
  generateSphere(map, RX + 1.1, HY - 0.5, HZ + 0.5, 1.0, COLORS.WHITE);
  for (let y = 0; y < 5; y++) {
    const curve = y * 0.2;
    setBlock(map, RX - 0.8, HY + 1.5 + y, HZ - curve, COLORS.WHITE);
    setBlock(map, RX - 1.2, HY + 1.5 + y, HZ - curve, COLORS.WHITE);
    setBlock(map, RX - 1.0, HY + 1.5 + y, HZ - curve + 0.5, COLORS.LIGHT);
    setBlock(map, RX + 0.8, HY + 1.5 + y, HZ - curve, COLORS.WHITE);
    setBlock(map, RX + 1.2, HY + 1.5 + y, HZ - curve, COLORS.WHITE);
    setBlock(map, RX + 1.0, HY + 1.5 + y, HZ - curve + 0.5, COLORS.LIGHT);
  }
  setBlock(map, RX - 0.8, HY + 0.2, HZ + 1.5, COLORS.BLACK);
  setBlock(map, RX + 0.8, HY + 0.2, HZ + 1.5, COLORS.BLACK);
  setBlock(map, RX, HY - 0.5, HZ + 1.8, COLORS.TALON);
  return Array.from(map.values());
}

function generateTwins(rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();
  function buildMiniEagle(offsetX: number, offsetZ: number) {
    for (let x = -5; x < 5; x++) {
      const y = Math.sin(x * 0.4) * 0.5;
      generateSphere(map, offsetX + x, y, offsetZ, 1.2, COLORS.WOOD);
      if (rand() > 0.8)
        generateSphere(map, offsetX + x, y + 1, offsetZ, 1, COLORS.GREEN);
    }
    const EX = offsetX, EY = 1.5, EZ = offsetZ;
    generateSphere(map, EX, EY + 4, EZ, 3.0, COLORS.DARK, 1.4);
    for (let x = EX - 1; x <= EX + 1; x++)
      for (let y = EY + 2; y <= EY + 6; y++)
        setBlock(map, x, y, EZ + 2, COLORS.LIGHT);
    for (let x = EX - 1; x <= EX + 1; x++)
      for (let y = EY + 2; y <= EY + 3; y++)
        setBlock(map, x, y, EZ - 3, COLORS.WHITE);
    for (let y = EY + 2; y <= EY + 6; y++)
      for (let z = EZ - 1; z <= EZ + 2; z++) {
        setBlock(map, EX - 3, y, z, COLORS.DARK);
        setBlock(map, EX + 3, y, z, COLORS.DARK);
      }
    const HY = EY + 8, HZ = EZ + 1;
    generateSphere(map, EX, HY, HZ, 2.0, COLORS.WHITE);
    setBlock(map, EX, HY, HZ + 2, COLORS.GOLD);
    setBlock(map, EX, HY - 0.5, HZ + 2, COLORS.GOLD);
    setBlock(map, EX - 1, HY + 0.5, HZ + 1, COLORS.BLACK);
    setBlock(map, EX + 1, HY + 0.5, HZ + 1, COLORS.BLACK);
    setBlock(map, EX - 1, EY, EZ, COLORS.TALON);
    setBlock(map, EX + 1, EY, EZ, COLORS.TALON);
  }
  buildMiniEagle(-10, 2);
  buildMiniEagle(10, -2);
  return Array.from(map.values());
}

function generatePenguin(_rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();
  const PX = 0, PZ = 0;

  // === ICE PLATFORM ===
  for (let x = -5; x <= 5; x++)
    for (let z = -3; z <= 4; z++) {
      if (x * x + z * z <= 30)
        setBlock(map, x, -1, z, COLORS.WHITE);
    }

  // === FEET (orange, flat) ===
  for (const side of [-1.5, 1.5]) {
    setBlock(map, PX + side, 0, PZ + 1, COLORS.GOLD);
    setBlock(map, PX + side, 0, PZ + 2, COLORS.GOLD);
    setBlock(map, PX + side - 0.5, 0, PZ + 2, COLORS.TALON);
    setBlock(map, PX + side + 0.5, 0, PZ + 2, COLORS.TALON);
  }

  // === BODY (black back, tall ellipsoid) ===
  generateSphere(map, PX, 6, PZ, 3.5, COLORS.BLACK, 1.4);

  // === BELLY (white front, slightly smaller) ===
  generateSphere(map, PX, 5.5, PZ + 2, 2.5, COLORS.WHITE, 1.3);

  // === WINGS (dark blocks, angled slightly out) ===
  for (let y = 3; y <= 9; y++) {
    const spread = (y - 6) * 0.1; // slight upward angle
    setBlock(map, PX - 4, y, PZ + spread, COLORS.BLACK);
    setBlock(map, PX - 4, y, PZ + spread + 1, COLORS.BLACK);
    setBlock(map, PX + 4, y, PZ + spread, COLORS.BLACK);
    setBlock(map, PX + 4, y, PZ + spread + 1, COLORS.BLACK);
  }

  // === HEAD (black sphere) ===
  generateSphere(map, PX, 11, PZ + 0.5, 2.3, COLORS.BLACK);

  // === FACE (white patch, front of head) ===
  generateSphere(map, PX, 11, PZ + 2, 1.6, COLORS.WHITE);

  // === EYES (white ring + black pupil) ===
  setBlock(map, PX - 1, 11.5, PZ + 2.5, COLORS.WHITE);
  setBlock(map, PX + 1, 11.5, PZ + 2.5, COLORS.WHITE);
  setBlock(map, PX - 1, 11.5, PZ + 3, COLORS.BLACK);
  setBlock(map, PX + 1, 11.5, PZ + 3, COLORS.BLACK);

  // === BEAK (orange, pointy) ===
  setBlock(map, PX, 10.5, PZ + 3.5, COLORS.GOLD);
  setBlock(map, PX, 10, PZ + 4, COLORS.GOLD);
  setBlock(map, PX, 10.5, PZ + 4, COLORS.TALON);

  // === TAIL (small bump at back) ===
  setBlock(map, PX, 3, PZ - 3, COLORS.BLACK);
  setBlock(map, PX, 4, PZ - 3, COLORS.BLACK);
  setBlock(map, PX, 3, PZ - 4, COLORS.BLACK);

  return Array.from(map.values());
}

// ===== POKEMON GENERATORS =====

function generatePikachu(_rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();

  // Feet
  setBlock(map, -1, 0, 1, COLORS.YELLOW);
  setBlock(map, 1, 0, 1, COLORS.YELLOW);
  setBlock(map, -1, 0, 0, COLORS.YELLOW);
  setBlock(map, 1, 0, 0, COLORS.YELLOW);

  // Body (chubby yellow)
  generateSphere(map, 0, 4, 0, 3.2, COLORS.YELLOW, 1.1);
  // Belly stripe
  generateSphere(map, 0, 3.5, 1.5, 2, COLORS.CREAM, 0.9);

  // Arms
  for (let y = 3; y <= 5; y++) {
    setBlock(map, -3.5, y, 0.5, COLORS.YELLOW);
    setBlock(map, 3.5, y, 0.5, COLORS.YELLOW);
  }

  // Head (large, round)
  generateSphere(map, 0, 9, 0.5, 3.5, COLORS.YELLOW);

  // Face
  generateSphere(map, 0, 8.5, 2.5, 2, COLORS.CREAM, 0.7);

  // Eyes
  setBlock(map, -1.5, 9.5, 3, COLORS.BLACK);
  setBlock(map, 1.5, 9.5, 3, COLORS.BLACK);
  setBlock(map, -1.5, 10, 3, COLORS.BLACK);
  setBlock(map, 1.5, 10, 3, COLORS.BLACK);

  // Cheeks (red circles)
  setBlock(map, -2.5, 8.5, 2.5, COLORS.RED);
  setBlock(map, -3, 8.5, 2, COLORS.RED);
  setBlock(map, -2.5, 9, 2.5, COLORS.RED);
  setBlock(map, 2.5, 8.5, 2.5, COLORS.RED);
  setBlock(map, 3, 8.5, 2, COLORS.RED);
  setBlock(map, 2.5, 9, 2.5, COLORS.RED);

  // Nose
  setBlock(map, 0, 9, 3.5, COLORS.BLACK);

  // Mouth
  setBlock(map, -0.5, 8, 3, COLORS.DARK);
  setBlock(map, 0.5, 8, 3, COLORS.DARK);

  // Ears (tall, black-tipped)
  for (let y = 0; y < 6; y++) {
    setBlock(map, -2, 12 + y, 0, COLORS.YELLOW);
    setBlock(map, -2, 12 + y, -0.5, COLORS.YELLOW);
    setBlock(map, 2, 12 + y, 0, COLORS.YELLOW);
    setBlock(map, 2, 12 + y, -0.5, COLORS.YELLOW);
  }
  // Black ear tips
  for (let y = 0; y < 2; y++) {
    setBlock(map, -2, 17 + y, 0, COLORS.BLACK);
    setBlock(map, 2, 17 + y, 0, COLORS.BLACK);
  }

  // Tail (lightning bolt, yellow with brown base)
  setBlock(map, 0, 3, -3, COLORS.BROWN);
  setBlock(map, 0, 4, -3, COLORS.BROWN);
  setBlock(map, 0, 5, -4, COLORS.YELLOW);
  setBlock(map, 1, 5, -4, COLORS.YELLOW);
  setBlock(map, 1, 6, -5, COLORS.YELLOW);
  setBlock(map, 0, 6, -5, COLORS.YELLOW);
  setBlock(map, 0, 7, -4, COLORS.YELLOW);
  setBlock(map, -1, 7, -4, COLORS.YELLOW);
  setBlock(map, -1, 8, -5, COLORS.YELLOW);
  setBlock(map, 0, 8, -5, COLORS.YELLOW);
  setBlock(map, 0, 9, -4, COLORS.YELLOW);
  setBlock(map, 0, 10, -4, COLORS.YELLOW);

  return Array.from(map.values());
}

function generateCharmander(_rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();

  // Feet
  setBlock(map, -1.5, 0, 1, COLORS.ORANGE);
  setBlock(map, -1, 0, 1, COLORS.ORANGE);
  setBlock(map, 1, 0, 1, COLORS.ORANGE);
  setBlock(map, 1.5, 0, 1, COLORS.ORANGE);

  // Legs
  for (let y = 0; y < 2; y++) {
    setBlock(map, -1.5, y, 0, COLORS.ORANGE);
    setBlock(map, 1.5, y, 0, COLORS.ORANGE);
  }

  // Body
  generateSphere(map, 0, 5, 0, 3, COLORS.ORANGE, 1.2);
  // Belly
  generateSphere(map, 0, 4.5, 2, 2, COLORS.CREAM, 1.0);

  // Arms
  for (let y = 4; y <= 6; y++) {
    setBlock(map, -3.5, y, 0, COLORS.ORANGE);
    setBlock(map, 3.5, y, 0, COLORS.ORANGE);
  }
  // Claws
  setBlock(map, -3.5, 4, 1, COLORS.WHITE);
  setBlock(map, 3.5, 4, 1, COLORS.WHITE);

  // Head
  generateSphere(map, 0, 9.5, 0.5, 2.8, COLORS.ORANGE);

  // Eyes (large, teal)
  setBlock(map, -1.5, 10, 2.5, COLORS.TEAL);
  setBlock(map, 1.5, 10, 2.5, COLORS.TEAL);
  setBlock(map, -1.5, 10.5, 2.5, COLORS.TEAL);
  setBlock(map, 1.5, 10.5, 2.5, COLORS.TEAL);
  // Pupils
  setBlock(map, -1.5, 10, 3, COLORS.BLACK);
  setBlock(map, 1.5, 10, 3, COLORS.BLACK);

  // Nose
  setBlock(map, -0.5, 9.5, 3, COLORS.DARK);
  setBlock(map, 0.5, 9.5, 3, COLORS.DARK);

  // Mouth (smile)
  setBlock(map, -1, 9, 2.5, COLORS.DARK);
  setBlock(map, 0, 8.5, 3, COLORS.DARK);
  setBlock(map, 1, 9, 2.5, COLORS.DARK);

  // Tail with flame
  setBlock(map, 0, 3, -3, COLORS.ORANGE);
  setBlock(map, 0, 4, -4, COLORS.ORANGE);
  setBlock(map, 0, 5, -5, COLORS.ORANGE);
  setBlock(map, 0, 6, -5, COLORS.ORANGE);
  // Flame
  setBlock(map, 0, 7, -5, COLORS.RED);
  setBlock(map, 0, 8, -5, COLORS.RED);
  setBlock(map, 1, 7, -5, COLORS.GOLD);
  setBlock(map, -1, 7, -5, COLORS.GOLD);
  setBlock(map, 0, 9, -5, COLORS.GOLD);
  setBlock(map, 0, 7, -6, COLORS.GOLD);

  return Array.from(map.values());
}

function generateSquirtle(_rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();

  // Feet
  setBlock(map, -1.5, 0, 1, COLORS.CREAM);
  setBlock(map, -1, 0, 1.5, COLORS.CREAM);
  setBlock(map, 1, 0, 1.5, COLORS.CREAM);
  setBlock(map, 1.5, 0, 1, COLORS.CREAM);

  // Legs
  for (let y = 0; y < 2; y++) {
    setBlock(map, -1.5, y, 0, COLORS.BLUE);
    setBlock(map, 1.5, y, 0, COLORS.BLUE);
  }

  // Body
  generateSphere(map, 0, 5, 0, 3, COLORS.BLUE, 1.1);
  // Belly
  generateSphere(map, 0, 4.5, 2, 2.2, COLORS.CREAM, 1.0);

  // Shell (brown, on back)
  generateSphere(map, 0, 5, -2, 2.8, COLORS.BROWN, 1.0);
  generateSphere(map, 0, 5, -1.5, 2.5, COLORS.CREAM, 0.8);

  // Arms
  for (let y = 4; y <= 6; y++) {
    setBlock(map, -3.5, y, 0.5, COLORS.BLUE);
    setBlock(map, 3.5, y, 0.5, COLORS.BLUE);
  }

  // Head
  generateSphere(map, 0, 9, 0.5, 2.8, COLORS.BLUE);

  // Face
  generateSphere(map, 0, 9, 2, 1.8, COLORS.CREAM, 0.7);

  // Eyes
  setBlock(map, -1.5, 9.5, 2.5, COLORS.RED);
  setBlock(map, 1.5, 9.5, 2.5, COLORS.RED);
  setBlock(map, -1.5, 10, 2.5, COLORS.WHITE);
  setBlock(map, 1.5, 10, 2.5, COLORS.WHITE);
  setBlock(map, -1.5, 9.5, 3, COLORS.BLACK);
  setBlock(map, 1.5, 9.5, 3, COLORS.BLACK);

  // Mouth (smile)
  setBlock(map, -0.5, 8.5, 3, COLORS.DARK);
  setBlock(map, 0.5, 8.5, 3, COLORS.DARK);
  setBlock(map, 0, 8, 3, COLORS.DARK);

  // Tail (curled, blue)
  setBlock(map, 0, 3, -4, COLORS.BLUE);
  setBlock(map, 0, 4, -5, COLORS.BLUE);
  setBlock(map, 0, 5, -5, COLORS.BLUE);
  setBlock(map, 1, 5, -5, COLORS.BLUE);
  setBlock(map, 1, 6, -4, COLORS.BLUE);

  return Array.from(map.values());
}

function generateBulbasaur(_rand: () => number): VoxelData[] {
  const map = new Map<string, VoxelData>();

  // Feet (4 legs, stocky)
  for (const [fx, fz] of [[-2, 1.5], [2, 1.5], [-2, -1.5], [2, -1.5]]) {
    setBlock(map, fx, 0, fz, COLORS.TEAL);
    setBlock(map, fx, 1, fz, COLORS.TEAL);
  }

  // Body (wide, low)
  generateSphere(map, 0, 3.5, 0, 3.5, COLORS.TEAL, 0.8);
  // Belly
  generateSphere(map, 0, 3, 1.5, 2.5, COLORS.CREAM, 0.6);

  // Dark patches on body
  setBlock(map, -2, 4, -1, COLORS.DKGREEN);
  setBlock(map, 2, 4, -1, COLORS.DKGREEN);
  setBlock(map, -1, 5, 0, COLORS.DKGREEN);
  setBlock(map, 1, 5, 0, COLORS.DKGREEN);

  // Bulb on back
  generateSphere(map, 0, 6.5, -0.5, 2.5, COLORS.GREEN, 1.0);
  generateSphere(map, 0, 8, -0.5, 1.8, COLORS.GREEN, 0.8);
  // Bulb leaves (petal tips)
  setBlock(map, -2, 8, -0.5, COLORS.DKGREEN);
  setBlock(map, 2, 8, -0.5, COLORS.DKGREEN);
  setBlock(map, 0, 8, -2.5, COLORS.DKGREEN);
  setBlock(map, 0, 8, 1.5, COLORS.DKGREEN);
  setBlock(map, 0, 9.5, -0.5, COLORS.RED);

  // Head (forward-facing)
  generateSphere(map, 0, 5, 3, 2.5, COLORS.TEAL);

  // Face
  generateSphere(map, 0, 5, 4, 1.5, COLORS.CREAM, 0.6);

  // Eyes (red, large)
  setBlock(map, -1.5, 5.5, 4.5, COLORS.RED);
  setBlock(map, 1.5, 5.5, 4.5, COLORS.RED);
  setBlock(map, -1.5, 6, 4.5, COLORS.WHITE);
  setBlock(map, 1.5, 6, 4.5, COLORS.WHITE);
  setBlock(map, -1.5, 5.5, 5, COLORS.BLACK);
  setBlock(map, 1.5, 5.5, 5, COLORS.BLACK);

  // Mouth
  setBlock(map, -0.5, 4.5, 5.5, COLORS.DARK);
  setBlock(map, 0.5, 4.5, 5.5, COLORS.DARK);

  return Array.from(map.values());
}

// Generate all presets with deterministic seeds
const eagleRand = mulberry32(42);
const catRand = mulberry32(123);
const rabbitRand = mulberry32(456);
const twinsRand = mulberry32(789);
const penguinRand = mulberry32(1337);
const pikachuRand = mulberry32(2001);
const charmanderRand = mulberry32(2002);
const squirtleRand = mulberry32(2003);
const bulbasaurRand = mulberry32(2004);

export const PRESETS = {
  Eagle: generateEagle(eagleRand),
  Cat: generateCat(catRand),
  Rabbit: generateRabbit(rabbitRand),
  Twins: generateTwins(twinsRand),
  Penguin: generatePenguin(penguinRand),
  Pikachu: generatePikachu(pikachuRand),
  Charmander: generateCharmander(charmanderRand),
  Squirtle: generateSquirtle(squirtleRand),
  Bulbasaur: generateBulbasaur(bulbasaurRand),
} as const;

export type PresetName = keyof typeof PRESETS;
export const PRESET_NAMES: PresetName[] = ["Eagle", "Cat", "Rabbit", "Twins", "Penguin"];
export const POKEMON_NAMES: PresetName[] = ["Bulbasaur", "Charmander", "Squirtle", "Pikachu"];

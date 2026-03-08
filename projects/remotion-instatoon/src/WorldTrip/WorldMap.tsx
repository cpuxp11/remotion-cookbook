import React from "react";
import { COLORS } from "./theme";

// Simplified world map SVG paths (major continents)
// viewBox="0 0 1920 960" equirectangular projection

const NORTH_AMERICA =
  "M 330 180 L 280 200 L 250 240 L 220 260 L 200 300 L 180 340 L 200 360 L 230 380 L 260 400 L 280 420 L 310 430 L 340 420 L 370 400 L 400 380 L 420 360 L 440 340 L 460 320 L 470 300 L 460 280 L 440 260 L 420 240 L 400 220 L 380 200 L 360 190 L 330 180 Z";

const USA_DETAIL =
  "M 250 260 L 230 280 L 220 310 L 230 340 L 250 360 L 280 370 L 310 380 L 340 375 L 370 360 L 400 340 L 420 320 L 430 300 L 420 280 L 400 265 L 370 255 L 340 250 L 310 248 L 280 252 L 250 260 Z";

const SOUTH_AMERICA =
  "M 360 450 L 340 480 L 330 520 L 340 560 L 360 600 L 380 640 L 390 680 L 380 720 L 360 750 L 370 770 L 380 740 L 400 700 L 410 660 L 400 620 L 390 580 L 380 540 L 370 500 L 375 470 L 370 450 L 360 450 Z";

const EUROPE =
  "M 910 180 L 880 200 L 870 230 L 880 260 L 900 280 L 920 290 L 950 285 L 980 270 L 1000 250 L 1010 230 L 1000 210 L 980 195 L 960 185 L 940 180 L 910 180 Z";

const AFRICA =
  "M 900 340 L 880 370 L 870 410 L 880 450 L 900 490 L 920 530 L 940 560 L 960 580 L 970 560 L 960 520 L 950 480 L 940 440 L 930 400 L 920 370 L 910 350 L 900 340 Z";

const ASIA =
  "M 1020 180 L 1000 200 L 990 230 L 1000 260 L 1020 280 L 1060 300 L 1100 320 L 1150 340 L 1200 350 L 1250 340 L 1300 320 L 1340 290 L 1360 260 L 1350 230 L 1320 200 L 1280 180 L 1240 170 L 1200 165 L 1160 170 L 1120 175 L 1080 178 L 1050 180 L 1020 180 Z";

const AUSTRALIA =
  "M 1400 520 L 1380 550 L 1390 580 L 1420 600 L 1460 610 L 1500 600 L 1520 580 L 1510 550 L 1490 530 L 1460 520 L 1430 518 L 1400 520 Z";

const GREENLAND =
  "M 430 100 L 410 120 L 420 145 L 440 160 L 470 155 L 490 140 L 485 120 L 470 105 L 450 98 L 430 100 Z";

const UK =
  "M 885 200 L 880 215 L 885 225 L 895 222 L 898 210 L 893 202 L 885 200 Z";

const JAPAN =
  "M 1420 240 L 1415 260 L 1420 280 L 1430 285 L 1435 270 L 1432 250 L 1425 240 L 1420 240 Z";

const continents = [
  { d: NORTH_AMERICA, id: "north-america" },
  { d: USA_DETAIL, id: "usa" },
  { d: SOUTH_AMERICA, id: "south-america" },
  { d: EUROPE, id: "europe" },
  { d: AFRICA, id: "africa" },
  { d: ASIA, id: "asia" },
  { d: AUSTRALIA, id: "australia" },
  { d: GREENLAND, id: "greenland" },
  { d: UK, id: "uk" },
  { d: JAPAN, id: "japan" },
];

// Grid lines for map feel
function GridLines() {
  const lines: React.ReactElement[] = [];
  // Latitude lines
  for (let lat = -60; lat <= 80; lat += 20) {
    const y = ((90 - lat) / 180) * 960;
    lines.push(
      <line
        key={`lat-${lat}`}
        x1={0}
        y1={y}
        x2={1920}
        y2={y}
        stroke={COLORS.mapStroke}
        strokeWidth={0.5}
        opacity={0.15}
      />
    );
  }
  // Longitude lines
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = ((lon + 180) / 360) * 1920;
    lines.push(
      <line
        key={`lon-${lon}`}
        x1={x}
        y1={0}
        x2={x}
        y2={960}
        stroke={COLORS.mapStroke}
        strokeWidth={0.5}
        opacity={0.15}
      />
    );
  }
  return <>{lines}</>;
}

export const WorldMap: React.FC = () => {
  return (
    <svg
      viewBox="0 0 1920 960"
      width={1920}
      height={960}
      style={{ position: "absolute", top: 60, left: 0 }}
    >
      <defs>
        <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.mapStroke} stopOpacity={0.1} />
          <stop offset="100%" stopColor={COLORS.bg} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Background glow */}
      <rect width={1920} height={960} fill="url(#mapGlow)" />

      {/* Grid */}
      <GridLines />

      {/* Continents */}
      {continents.map((c) => (
        <path
          key={c.id}
          d={c.d}
          fill={COLORS.mapFill}
          stroke={COLORS.mapStroke}
          strokeWidth={1.5}
          opacity={0.9}
        />
      ))}
    </svg>
  );
};

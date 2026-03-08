import React from "react";
import { hexToFacesRotated } from "../data/colors";
import { COS30 } from "../utils/isometric";

interface Props {
  sx: number;
  sy: number;
  color: number;
  cellSize: number;
  opacity?: number;
  scale?: number;
  rotation?: number;
}

export const IsometricVoxel: React.FC<Props> = ({
  sx,
  sy,
  color,
  cellSize,
  opacity = 1,
  scale = 1,
  rotation = 0,
}) => {
  const faces = hexToFacesRotated(color, rotation);
  const hw = COS30 * cellSize * scale;
  const hh = 0.5 * cellSize * scale;
  const h = cellSize * scale;

  // Top face: diamond at top of hexagon
  const topFace = `${sx},${sy - h} ${sx + hw},${sy - hh} ${sx},${sy} ${sx - hw},${sy - hh}`;
  // Right face: parallelogram on right
  const rightFace = `${sx + hw},${sy - hh} ${sx + hw},${sy + hh} ${sx},${sy + h} ${sx},${sy}`;
  // Left face: parallelogram on left
  const leftFace = `${sx - hw},${sy - hh} ${sx},${sy} ${sx},${sy + h} ${sx - hw},${sy + hh}`;

  return (
    <g opacity={opacity}>
      <polygon points={topFace} fill={faces.top} stroke={faces.top} strokeWidth={1.5} />
      <polygon points={leftFace} fill={faces.left} stroke={faces.left} strokeWidth={1.5} />
      <polygon points={rightFace} fill={faces.right} stroke={faces.right} strokeWidth={1.5} />
    </g>
  );
};

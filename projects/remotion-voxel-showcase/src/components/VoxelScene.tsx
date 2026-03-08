import React, { useMemo } from "react";
import { IsometricVoxel } from "./IsometricVoxel";
import { toScreen, depthKey, computeBounds, rotateY } from "../utils/isometric";

interface VoxelRenderData {
  x: number;
  y: number;
  z: number;
  color: number;
  opacity?: number;
  scale?: number;
}

interface Props {
  voxels: VoxelRenderData[];
  cellSize?: number;
  width?: number;
  height?: number;
  offsetX?: number;
  offsetY?: number;
  rotation?: number;
}

export const VoxelScene: React.FC<Props> = ({
  voxels,
  cellSize = 28,
  width = 1920,
  height = 1080,
  offsetX = 0,
  offsetY = 0,
  rotation = 0,
}) => {
  const rotatedAndSorted = useMemo(() => {
    return voxels
      .map((v) => {
        if (rotation === 0) return { ...v, rx: v.x, ry: v.y, rz: v.z };
        const [rx, ry, rz] = rotateY(v.x, v.y, v.z, rotation);
        return { ...v, rx, ry, rz };
      })
      .sort((a, b) => depthKey(a.rx, a.ry, a.rz) - depthKey(b.rx, b.ry, b.rz));
  }, [voxels, rotation]);

  const bounds = useMemo(() => {
    const pts = rotatedAndSorted.map((v) => ({
      x: v.rx,
      y: v.ry,
      z: v.rz,
    }));
    return computeBounds(pts, cellSize);
  }, [rotatedAndSorted, cellSize]);

  const centerX =
    width / 2 - (bounds.minX + bounds.maxX) / 2 + offsetX;
  const centerY =
    height / 2 - (bounds.minY + bounds.maxY) / 2 + offsetY;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      {rotatedAndSorted.map((v, i) => {
        const [sx, sy] = toScreen(v.rx, v.ry, v.rz, cellSize);
        return (
          <IsometricVoxel
            key={i}
            sx={sx + centerX}
            sy={sy + centerY}
            color={v.color}
            cellSize={cellSize}
            opacity={v.opacity ?? 1}
            scale={v.scale ?? 1}
            rotation={rotation}
          />
        );
      })}
    </svg>
  );
};

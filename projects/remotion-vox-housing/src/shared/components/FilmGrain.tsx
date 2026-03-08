import React from "react";
import { useCurrentFrame } from "remotion";
import { AbsoluteFill } from "remotion";

interface FilmGrainProps {
  opacity?: number;       // 기본 0.04 (subtle)
  baseFrequency?: number; // 노이즈 밀도 (기본 0.65)
  animated?: boolean;     // 매 프레임 seed 변경 여부 (기본 true)
  blendMode?: "overlay" | "screen" | "multiply";
}

/**
 * FilmGrain — SVG feTurbulence 기반 필름 노이즈
 *
 * - animated=true: 매 프레임 seed 변경 → "살아있는" 노이즈 (Vox 스타일)
 * - animated=false: seed 고정 → 정적 텍스처
 * - CSS transition 없음, Math.random() 없음 (Remotion 비결정적 렌더 방지)
 */
export const FilmGrain: React.FC<FilmGrainProps> = ({
  opacity = 0.04,
  baseFrequency = 0.65,
  animated = true,
  blendMode = "overlay",
}) => {
  const frame = useCurrentFrame();
  // frame % 30: 30프레임마다 패턴 순환 (충분히 랜덤해 보임)
  const seed = animated ? frame % 30 : 0;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        mixBlendMode: blendMode,
        opacity,
        zIndex: 9999,
      }}
    >
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
      >
        <filter id={`grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves={3}
            seed={seed}
            stitchTiles="stitch"
          />
          {/* 채도 제거 → 흑백 노이즈 */}
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter={`url(#grain-${seed})`}
        />
      </svg>
    </AbsoluteFill>
  );
};

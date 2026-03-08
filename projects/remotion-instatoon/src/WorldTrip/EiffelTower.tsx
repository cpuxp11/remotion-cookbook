import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS, SCENE_4_START } from "./theme";

export const EiffelTower: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tower rises from ground
  const riseProgress = spring({
    frame: frame - SCENE_4_START,
    fps,
    config: { damping: 14, stiffness: 80, mass: 1.2 },
  });

  // Slight rotation for 3D feel
  const rotateY = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_START + 90],
    [-15, 5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rotateX = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_START + 60],
    [20, 5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Twinkling lights timing
  const twinklePhase = (frame - SCENE_4_START) * 0.15;

  // Label fly-in
  const labelX = spring({
    frame: frame - SCENE_4_START - 20,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const towerOpacity = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_START + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Generate twinkling light positions
  const lights: Array<{ x: number; y: number; delay: number }> = [];
  for (let row = 0; row < 6; row++) {
    const rowY = 60 + row * 55;
    const widthAtRow = 30 + row * 22;
    const count = 3 + row * 2;
    for (let i = 0; i < count; i++) {
      lights.push({
        x: -widthAtRow / 2 + (widthAtRow / (count - 1)) * i,
        y: rowY,
        delay: (row * 3 + i) * 0.7,
      });
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: `translateX(-50%)`,
        opacity: towerOpacity,
      }}
    >
      {/* 3D Container */}
      <div
        style={{
          perspective: 800,
          perspectiveOrigin: "50% 40%",
        }}
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scaleY(${riseProgress})`,
            transformOrigin: "50% 100%",
            width: 300,
            height: 420,
            position: "relative",
          }}
        >
          {/* === Tower Base (two legs) === */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 200,
              height: 160,
            }}
          >
            {/* Left leg */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 10,
                width: 50,
                height: 160,
                background: `linear-gradient(135deg, ${COLORS.eiffelBody}, #a8854e)`,
                clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
                transformStyle: "preserve-3d",
                transform: "rotateY(-8deg)",
                boxShadow: `inset -5px 0 15px rgba(0,0,0,0.3)`,
              }}
            />
            {/* Right leg */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 10,
                width: 50,
                height: 160,
                background: `linear-gradient(225deg, ${COLORS.eiffelBody}, #a8854e)`,
                clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)",
                transformStyle: "preserve-3d",
                transform: "rotateY(8deg)",
                boxShadow: `inset 5px 0 15px rgba(0,0,0,0.3)`,
              }}
            />
            {/* Base arch */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 120,
                height: 50,
                borderRadius: "60px 60px 0 0",
                border: `3px solid ${COLORS.eiffelBody}`,
                borderBottom: "none",
                opacity: 0.7,
              }}
            />
          </div>

          {/* === Middle Section === */}
          <div
            style={{
              position: "absolute",
              bottom: 140,
              left: "50%",
              transform: "translateX(-50%)",
              width: 100,
              height: 120,
            }}
          >
            {/* Platform */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%) translateZ(5px)",
                width: 130,
                height: 8,
                background: COLORS.eiffelBody,
                borderRadius: 2,
                boxShadow: `0 2px 8px rgba(200,169,110,0.4)`,
                transformStyle: "preserve-3d",
              }}
            />
            {/* Middle body */}
            <div
              style={{
                position: "absolute",
                bottom: 8,
                left: "50%",
                transform: "translateX(-50%)",
                width: 60,
                height: 110,
                background: `linear-gradient(180deg, #b8955e, ${COLORS.eiffelBody})`,
                clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
              }}
            />
            {/* Cross beams */}
            {[0, 1, 2].map((i) => (
              <div
                key={`beam-${i}`}
                style={{
                  position: "absolute",
                  bottom: 25 + i * 30,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 70 - i * 10,
                  height: 2,
                  background: COLORS.eiffelBody,
                  opacity: 0.6,
                }}
              />
            ))}
          </div>

          {/* === Upper Section === */}
          <div
            style={{
              position: "absolute",
              bottom: 258,
              left: "50%",
              transform: "translateX(-50%)",
              width: 50,
              height: 80,
            }}
          >
            {/* Upper platform */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%) translateZ(3px)",
                width: 70,
                height: 6,
                background: COLORS.eiffelBody,
                borderRadius: 2,
                transformStyle: "preserve-3d",
              }}
            />
            {/* Upper body */}
            <div
              style={{
                position: "absolute",
                bottom: 6,
                left: "50%",
                transform: "translateX(-50%)",
                width: 30,
                height: 70,
                background: `linear-gradient(180deg, #d4b878, ${COLORS.eiffelBody})`,
                clipPath: "polygon(25% 0%, 75% 0%, 100% 100%, 0% 100%)",
              }}
            />
          </div>

          {/* === Spire === */}
          <div
            style={{
              position: "absolute",
              bottom: 335,
              left: "50%",
              transform: "translateX(-50%)",
              width: 6,
              height: 60,
              background: `linear-gradient(180deg, #e8d49a, ${COLORS.eiffelBody})`,
              borderRadius: "3px 3px 0 0",
            }}
          />

          {/* Antenna ball */}
          <div
            style={{
              position: "absolute",
              bottom: 393,
              left: "50%",
              transform: "translateX(-50%)",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: COLORS.eiffelLight,
              boxShadow: `0 0 20px ${COLORS.eiffelLight}, 0 0 40px ${COLORS.parisMarker}`,
            }}
          />

          {/* === Twinkling Lights === */}
          {lights.map((light, i) => {
            const brightness = Math.sin(twinklePhase + light.delay) * 0.5 + 0.5;
            return (
              <div
                key={`light-${i}`}
                style={{
                  position: "absolute",
                  bottom: 420 - light.y,
                  left: 150 + light.x,
                  width: 3,
                  height: 3,
                  borderRadius: "50%",
                  background: COLORS.eiffelLight,
                  opacity: brightness * 0.9 * riseProgress,
                  boxShadow: `0 0 ${4 + brightness * 6}px ${COLORS.eiffelLight}`,
                  transform: `scale(${0.5 + brightness * 0.5})`,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* === "Paris" Label === */}
      <div
        style={{
          position: "absolute",
          bottom: -40,
          left: "50%",
          transform: `translateX(${interpolate(labelX, [0, 1], [-200, -50])}px)`,
          opacity: labelX,
          whiteSpace: "nowrap",
          fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
          fontSize: 42,
          fontWeight: 800,
          color: COLORS.parisMarker,
          textShadow: `0 0 20px ${COLORS.parisMarker}80, 0 0 40px ${COLORS.parisMarker}40`,
          letterSpacing: 4,
        }}
      >
        PARIS
      </div>
    </div>
  );
};

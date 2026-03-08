import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { WorldMap } from "./WorldMap";
import { RouteAnimation } from "./RouteAnimation";
import { EiffelTower } from "./EiffelTower";
import { LA_SVG, NY_SVG, PARIS_SVG } from "./cities";
import {
  COLORS,
  SCENE_1_START,
  SCENE_1_END,
  SCENE_2_START,
  SCENE_2_END,
  SCENE_3_START,
  SCENE_3_END,
  SCENE_4_START,
  SCENE_4_END,
} from "./theme";

// Camera system: returns { scale, tx, ty }
function useCamera(frame: number, fps: number) {
  // Scene 1: Zoomed in on LA → zoom out to world
  const scene1Scale = interpolate(
    frame,
    [SCENE_1_START, SCENE_1_END],
    [8, 1.8],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene1Tx = interpolate(
    frame,
    [SCENE_1_START, SCENE_1_END],
    [-(LA_SVG.x - 960) * 7, -(LA_SVG.x - 960) * 0.8],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene1Ty = interpolate(
    frame,
    [SCENE_1_START, SCENE_1_END],
    [-(LA_SVG.y - 480) * 7, -(LA_SVG.y - 480) * 0.8],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scene 2: Pan from LA area to center between LA and NY
  const midLaNy_x = (LA_SVG.x + NY_SVG.x) / 2;
  const midLaNy_y = (LA_SVG.y + NY_SVG.y) / 2;

  const scene2Scale = interpolate(
    frame,
    [SCENE_2_START, SCENE_2_END],
    [1.8, 2.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene2Tx = interpolate(
    frame,
    [SCENE_2_START, SCENE_2_END],
    [-(LA_SVG.x - 960) * 0.8, -(midLaNy_x - 960) * 1.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene2Ty = interpolate(
    frame,
    [SCENE_2_START, SCENE_2_END],
    [-(LA_SVG.y - 480) * 0.8, -(midLaNy_y - 480) * 1.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scene 3: Pan from US to Atlantic, then to Paris
  const midNyParis_x = (NY_SVG.x + PARIS_SVG.x) / 2;
  const midNyParis_y = (NY_SVG.y + PARIS_SVG.y) / 2;

  const scene3Scale = interpolate(
    frame,
    [SCENE_3_START, SCENE_3_END - 30, SCENE_3_END],
    [2.2, 1.5, 2.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene3Tx = interpolate(
    frame,
    [SCENE_3_START, SCENE_3_END - 30, SCENE_3_END],
    [-(midLaNy_x - 960) * 1.2, -(midNyParis_x - 960) * 0.5, -(PARIS_SVG.x - 960) * 1.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene3Ty = interpolate(
    frame,
    [SCENE_3_START, SCENE_3_END - 30, SCENE_3_END],
    [-(midLaNy_y - 480) * 1.2, -(midNyParis_y - 480) * 0.5, -(PARIS_SVG.y - 480) * 1.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scene 4: Zoomed into Paris, then zoom more for Eiffel Tower
  const scene4Scale = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_END],
    [2.5, 6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene4Tx = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_END],
    [-(PARIS_SVG.x - 960) * 1.5, -(PARIS_SVG.x - 960) * 5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scene4Ty = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_END],
    [-(PARIS_SVG.y - 480) * 1.5, -(PARIS_SVG.y - 480) * 5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Blend between scenes
  if (frame < SCENE_1_END) {
    return { scale: scene1Scale, tx: scene1Tx, ty: scene1Ty };
  }
  if (frame < SCENE_2_END) {
    return { scale: scene2Scale, tx: scene2Tx, ty: scene2Ty };
  }
  if (frame < SCENE_3_END) {
    return { scale: scene3Scale, tx: scene3Tx, ty: scene3Ty };
  }
  return { scale: scene4Scale, tx: scene4Tx, ty: scene4Ty };
}

export const WorldTrip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camera = useCamera(frame, fps);

  // Vignette opacity
  const vignetteOpacity = interpolate(
    frame,
    [0, 30],
    [0.8, 0.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Title fade
  const titleOpacity = interpolate(
    frame,
    [10, 40, 120, 150],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const titleScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Eiffel scene overlay fade-in
  const eiffelOverlay = interpolate(
    frame,
    [SCENE_4_START, SCENE_4_START + 20],
    [0, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: COLORS.bg, overflow: "hidden" }}>
      {/* Camera wrapper */}
      <div
        style={{
          position: "absolute",
          width: 1920,
          height: 1080,
          transform: `scale(${camera.scale}) translate(${camera.tx}px, ${camera.ty}px)`,
          transformOrigin: "960px 540px",
        }}
      >
        {/* World Map */}
        <WorldMap />

        {/* Route Animations + City Markers */}
        <RouteAnimation />
      </div>

      {/* Vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 40%, ${COLORS.bg} 100%)`,
          opacity: vignetteOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Scene 1: "Los Angeles" title */}
      {frame < SCENE_1_END + 30 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: "50%",
            transform: `translateX(-50%) scale(${titleScale})`,
            opacity: titleOpacity,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
              fontSize: 18,
              fontWeight: 400,
              color: COLORS.routeLine,
              letterSpacing: 6,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Starting from
          </div>
          <div
            style={{
              fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
              fontSize: 56,
              fontWeight: 800,
              color: COLORS.labelText,
              textShadow: `0 0 30px ${COLORS.routeLine}60`,
              letterSpacing: 3,
            }}
          >
            LOS ANGELES
          </div>
        </div>
      )}

      {/* Scene 2: Route info */}
      {frame >= SCENE_2_START && frame < SCENE_2_END + 15 && (
        <div
          style={{
            position: "absolute",
            top: 50,
            right: 60,
            opacity: interpolate(
              frame,
              [SCENE_2_START, SCENE_2_START + 20, SCENE_2_END - 10, SCENE_2_END + 15],
              [0, 1, 1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
            fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            textAlign: "right",
          }}
        >
          <div style={{ fontSize: 14, color: COLORS.routeLine, letterSpacing: 4, marginBottom: 4 }}>
            FLIGHT PATH
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.labelText }}>
            LAX → JFK
          </div>
          <div style={{ fontSize: 16, color: "#ffffff80", marginTop: 4 }}>
            2,451 miles
          </div>
        </div>
      )}

      {/* Scene 3: Route info */}
      {frame >= SCENE_3_START && frame < SCENE_3_END + 15 && (
        <div
          style={{
            position: "absolute",
            top: 50,
            right: 60,
            opacity: interpolate(
              frame,
              [SCENE_3_START, SCENE_3_START + 20, SCENE_3_END - 10, SCENE_3_END + 15],
              [0, 1, 1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
            fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            textAlign: "right",
          }}
        >
          <div style={{ fontSize: 14, color: COLORS.parisMarker, letterSpacing: 4, marginBottom: 4 }}>
            TRANSATLANTIC
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.labelText }}>
            JFK → CDG
          </div>
          <div style={{ fontSize: 16, color: "#ffffff80", marginTop: 4 }}>
            3,628 miles
          </div>
        </div>
      )}

      {/* Scene 4: Eiffel Tower overlay */}
      {frame >= SCENE_4_START && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 70%, #0d1f3c ${eiffelOverlay * 30}%, ${COLORS.bg} 100%)`,
            opacity: eiffelOverlay,
          }}
        >
          <EiffelTower />

          {/* Starry sky */}
          {Array.from({ length: 30 }).map((_, i) => {
            const sx = ((i * 137.5) % 100);
            const sy = ((i * 73.7) % 40);
            const twinkle = Math.sin((frame - SCENE_4_START) * 0.1 + i * 2) * 0.5 + 0.5;
            return (
              <div
                key={`star-${i}`}
                style={{
                  position: "absolute",
                  left: `${sx}%`,
                  top: `${sy}%`,
                  width: 2,
                  height: 2,
                  borderRadius: "50%",
                  background: "#ffffff",
                  opacity: twinkle * 0.7 * eiffelOverlay,
                }}
              />
            );
          })}
        </AbsoluteFill>
      )}

      {/* Bottom progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: `${(frame / 600) * 100}%`,
          height: 3,
          background: `linear-gradient(90deg, ${COLORS.laMarker}, ${COLORS.routeLine}, ${COLORS.parisMarker})`,
          boxShadow: `0 0 10px ${COLORS.routeLine}`,
        }}
      />
    </AbsoluteFill>
  );
};

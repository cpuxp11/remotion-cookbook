import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { COLORS, SCENE_2_START, SCENE_2_END, SCENE_3_START, SCENE_3_END } from "./theme";
import { LA_SVG, NY_SVG, PARIS_SVG, curvedPath } from "./cities";

// Animated dot along a quadratic bezier path
function getPointOnQuadBezier(
  from: { x: number; y: number },
  cp: { x: number; y: number },
  to: { x: number; y: number },
  t: number
) {
  const x = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * cp.x + t * t * to.x;
  const y = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * cp.y + t * t * to.y;
  return { x, y };
}

function getControlPoint(
  from: { x: number; y: number },
  to: { x: number; y: number },
  curvature = 0.3
) {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  return { x: midX, y: midY - dist * curvature };
}

export const RouteAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pathLA_NY = curvedPath(LA_SVG, NY_SVG, 0.25);
  const pathNY_PARIS = curvedPath(NY_SVG, PARIS_SVG, 0.35);

  // Route 1: LA → NY
  const route1Progress = interpolate(
    frame,
    [SCENE_2_START + 15, SCENE_2_END - 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Route 2: NY → Paris
  const route2Progress = interpolate(
    frame,
    [SCENE_3_START + 15, SCENE_3_END - 30],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Dot positions
  const cp1 = getControlPoint(LA_SVG, NY_SVG, 0.25);
  const dot1 = getPointOnQuadBezier(LA_SVG, cp1, NY_SVG, route1Progress);

  const cp2 = getControlPoint(NY_SVG, PARIS_SVG, 0.35);
  const dot2 = getPointOnQuadBezier(NY_SVG, cp2, PARIS_SVG, route2Progress);

  // Pulse effect for traveling dot
  const pulse = Math.sin(frame * 0.3) * 0.4 + 1;

  // Estimated path lengths for dashoffset
  const pathLen1 = 600;
  const pathLen2 = 800;

  return (
    <svg
      viewBox="0 0 1920 960"
      width={1920}
      height={960}
      style={{ position: "absolute", top: 60, left: 0 }}
    >
      <defs>
        {/* Neon glow filter */}
        <filter id="routeGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Marker glow */}
        <filter id="markerGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>

        {/* Dot glow */}
        <filter id="dotGlow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* === Route 1: LA → NY === */}
      {frame >= SCENE_2_START && (
        <>
          {/* Trail glow */}
          <path
            d={pathLA_NY}
            fill="none"
            stroke={COLORS.routeGlow}
            strokeWidth={6}
            opacity={0.3}
            filter="url(#routeGlow)"
            strokeDasharray={pathLen1}
            strokeDashoffset={pathLen1 * (1 - route1Progress)}
          />
          {/* Main line */}
          <path
            d={pathLA_NY}
            fill="none"
            stroke={COLORS.routeLine}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray={pathLen1}
            strokeDashoffset={pathLen1 * (1 - route1Progress)}
          />
          {/* Traveling dot */}
          {route1Progress > 0 && route1Progress < 1 && (
            <>
              <circle
                cx={dot1.x}
                cy={dot1.y}
                r={8 * pulse}
                fill={COLORS.routeLine}
                opacity={0.3}
              />
              <circle
                cx={dot1.x}
                cy={dot1.y}
                r={4}
                fill="#ffffff"
                filter="url(#dotGlow)"
              />
            </>
          )}
        </>
      )}

      {/* === Route 2: NY → Paris === */}
      {frame >= SCENE_3_START && (
        <>
          {/* Keep route 1 visible */}
          <path
            d={pathLA_NY}
            fill="none"
            stroke={COLORS.routeLine}
            strokeWidth={2.5}
            strokeLinecap="round"
            opacity={0.5}
          />

          {/* Trail glow */}
          <path
            d={pathNY_PARIS}
            fill="none"
            stroke={COLORS.parisMarker}
            strokeWidth={6}
            opacity={0.3}
            filter="url(#routeGlow)"
            strokeDasharray={pathLen2}
            strokeDashoffset={pathLen2 * (1 - route2Progress)}
          />
          {/* Main line */}
          <path
            d={pathNY_PARIS}
            fill="none"
            stroke={COLORS.parisMarker}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray={pathLen2}
            strokeDashoffset={pathLen2 * (1 - route2Progress)}
          />
          {/* Traveling dot */}
          {route2Progress > 0 && route2Progress < 1 && (
            <>
              <circle
                cx={dot2.x}
                cy={dot2.y}
                r={8 * pulse}
                fill={COLORS.parisMarker}
                opacity={0.3}
              />
              <circle
                cx={dot2.x}
                cy={dot2.y}
                r={4}
                fill="#ffffff"
                filter="url(#dotGlow)"
              />
            </>
          )}
        </>
      )}

      {/* === City Markers === */}

      {/* LA marker - always visible */}
      <circle cx={LA_SVG.x} cy={LA_SVG.y} r={10} fill={COLORS.laMarker} opacity={0.25} filter="url(#markerGlow)" />
      <circle cx={LA_SVG.x} cy={LA_SVG.y} r={5} fill={COLORS.laMarker} />
      <circle cx={LA_SVG.x} cy={LA_SVG.y} r={2} fill="#ffffff" />

      {/* NY marker - appears when route arrives */}
      {frame >= SCENE_2_START && (
        <>
          <circle
            cx={NY_SVG.x}
            cy={NY_SVG.y}
            r={10}
            fill={COLORS.nyMarker}
            opacity={0.25 * route1Progress}
            filter="url(#markerGlow)"
          />
          <circle
            cx={NY_SVG.x}
            cy={NY_SVG.y}
            r={5 * Math.min(route1Progress * 2, 1)}
            fill={COLORS.nyMarker}
            opacity={route1Progress}
          />
          <circle
            cx={NY_SVG.x}
            cy={NY_SVG.y}
            r={2 * Math.min(route1Progress * 2, 1)}
            fill="#ffffff"
            opacity={route1Progress}
          />
        </>
      )}

      {/* Paris marker - appears when route arrives */}
      {frame >= SCENE_3_START && (
        <>
          <circle
            cx={PARIS_SVG.x}
            cy={PARIS_SVG.y}
            r={12}
            fill={COLORS.parisMarker}
            opacity={0.3 * route2Progress}
            filter="url(#markerGlow)"
          />
          <circle
            cx={PARIS_SVG.x}
            cy={PARIS_SVG.y}
            r={6 * Math.min(route2Progress * 2, 1)}
            fill={COLORS.parisMarker}
            opacity={route2Progress}
          />
          <circle
            cx={PARIS_SVG.x}
            cy={PARIS_SVG.y}
            r={2.5 * Math.min(route2Progress * 2, 1)}
            fill="#ffffff"
            opacity={route2Progress}
          />
        </>
      )}

      {/* === City Labels === */}

      {/* LA label */}
      <text
        x={LA_SVG.x}
        y={LA_SVG.y - 18}
        textAnchor="middle"
        fill={COLORS.labelText}
        fontSize={14}
        fontFamily="'Inter', 'Helvetica Neue', sans-serif"
        fontWeight={600}
        opacity={interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      >
        Los Angeles
      </text>

      {/* NY label */}
      {frame >= SCENE_2_START && (
        <text
          x={NY_SVG.x}
          y={NY_SVG.y - 18}
          textAnchor="middle"
          fill={COLORS.labelText}
          fontSize={14}
          fontFamily="'Inter', 'Helvetica Neue', sans-serif"
          fontWeight={600}
          opacity={interpolate(
            frame,
            [SCENE_2_END - 40, SCENE_2_END - 20],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )}
        >
          New York
        </text>
      )}

      {/* Paris label */}
      {frame >= SCENE_3_START && (
        <text
          x={PARIS_SVG.x}
          y={PARIS_SVG.y - 20}
          textAnchor="middle"
          fill={COLORS.parisMarker}
          fontSize={15}
          fontFamily="'Inter', 'Helvetica Neue', sans-serif"
          fontWeight={700}
          opacity={interpolate(
            frame,
            [SCENE_3_END - 40, SCENE_3_END - 20],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )}
        >
          Paris
        </text>
      )}
    </svg>
  );
};

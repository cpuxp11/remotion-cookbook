import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";

// ─── Grid background ──────────────────────────────────────────────────────────
const GridBackground: React.FC<{ cellSize?: number }> = ({ cellSize = 40 }) => {
  const { width, height } = useVideoConfig();
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", width: "100%", height: "100%" }}
    >
      <defs>
        <pattern
          id="vox-grid"
          width={cellSize}
          height={cellSize}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`}
            fill="none"
            stroke="rgba(0,0,0,0.09)"
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#vox-grid)" />
    </svg>
  );
};

// ─── Main composition ─────────────────────────────────────────────────────────
export const VoxTypographyComp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const cx = width / 2;   // 960
  const cy = height / 2;  // 540

  // ── Layout constants (derived from JSON spec) ─────────────────────────────
  // Vox logo box — centered, top area
  const VOX_W = 140;
  const VOX_H = 60;
  const VOX_X = cx - VOX_W / 2;          // 890
  const VOX_Y = cy - 310;                 // 230

  // Dashed center line — starts 10px below logo bottom
  const LINE_X = cx;                      // 960
  const LINE_START_Y = VOX_Y + VOX_H + 10; // 300
  const LINE_LENGTH = 300;               // animate up to 300px

  // TS — far left, align:"left" offsetX:130
  const TS_LEFT = 130;
  const TS_TOP = cy - 120;                // 420  (center at cy - 20 = 520)

  // CU — far right, align:"right" right-edge at (width - 140 = 1780)
  const CU_W = 300;
  const CU_RIGHT_EDGE = width - 140;      // 1780
  const CU_LEFT = CU_RIGHT_EDGE - CU_W;  // 1480
  const CU_TOP = cy - 120;               // 420

  // "LOOK SO SMOOTH" row — positioned visually below CU, fits in 1920px
  // (JSON anchor chain places these ~CU_LEFT + 50, CU_Y + 150)
  // Adjusted to avoid right-edge overflow (see analysis comments)
  const LOWER_Y = cy + 155;             // 695
  const LOOK_SO_LEFT = cx - 20;         // ~940  (centered on canvas)
  const SMOOTH_LEFT = LOOK_SO_LEFT + 370; // ~1310 (right after LOOK SO)

  // ── Animations ────────────────────────────────────────────────────────────

  // 1. Dashed line drawPath — delay 10 frames, 30 frame ramp
  const lineRaw = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });
  const lineDrawn = interpolate(lineRaw, [0, 1], [0, LINE_LENGTH]);

  // 2. CU splitReveal — delay 20, 15 frame slide-in from right
  const cuRaw = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 200 },
    durationInFrames: 15,
  });
  const cuOffset = interpolate(cuRaw, [0, 1], [70, 0]);

  // 3. LOOK SO popIn — delay 35, bouncy
  const lookSoScale = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 8, stiffness: 150 },
  });

  // 4. SMOOTH popIn — delay 40, bouncy
  const smoothScale = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: { damping: 8, stiffness: 150 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#f0f1ec" }}>

      {/* ── 1. Grid background ── */}
      <GridBackground cellSize={40} />

      {/* ── 2. Vox yellow logo box ── */}
      <div
        style={{
          position: "absolute",
          left: VOX_X,
          top: VOX_Y,
          width: VOX_W,
          height: VOX_H,
          backgroundColor: "#e8ea13",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 48,
            fontWeight: "bold",
            color: "#111111",
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          Vox
        </span>
      </div>

      {/* ── 3. Dashed red center line (drawPath) ── */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          overflow: "visible",
          pointerEvents: "none",
        }}
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* blendMode="multiply" so the dashes darken the grid below */}
        <line
          x1={LINE_X}
          y1={LINE_START_Y}
          x2={LINE_X}
          y2={LINE_START_Y + lineDrawn}
          stroke="#cc2200"
          strokeWidth={4}
          strokeDasharray="14 9"
          strokeLinecap="round"
          style={{ mixBlendMode: "multiply" }}
        />
      </svg>

      {/* ── 4. TS — static, far left ── */}
      <div
        style={{
          position: "absolute",
          left: TS_LEFT,
          top: TS_TOP,
          width: 300,
          height: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          fontSize: 180,
          fontWeight: 900,
          color: "#2c2c2c",
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        TS
      </div>

      {/* ── 5. CU — hollow outline, splitReveal from right ── */}
      {/* Clip container prevents overflow during slide-in */}
      <div
        style={{
          position: "absolute",
          left: CU_LEFT,
          top: CU_TOP,
          width: CU_W + 80,
          height: 200,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            transform: `translateX(${cuOffset}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            height: "100%",
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: 180,
            fontWeight: 900,
            color: "transparent",
            // WebkitTextStroke is the stroke equivalent of the JSON's strokeWidth:3
            WebkitTextStroke: "3px rgba(44,44,44,0.85)",
            lineHeight: 1,
            userSelect: "none",
            filter: "drop-shadow(0px 0px 1.5px rgba(0,0,0,0.4))",
          }}
        >
          CU
        </div>
      </div>

      {/* ── 6. "LOOK SO " — popIn, dark navy ── */}
      <div
        style={{
          position: "absolute",
          left: LOOK_SO_LEFT,
          top: LOWER_Y,
          width: 370,
          height: 90,
          display: "flex",
          alignItems: "center",
          transform: `scale(${lookSoScale})`,
          transformOrigin: "left center",
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          fontSize: 70,
          fontWeight: 900,
          color: "#333b45",
          letterSpacing: "0.02em",
          lineHeight: 1,
          userSelect: "none",
          whiteSpace: "nowrap",
        }}
      >
        LOOK SO
      </div>

      {/* ── 7. "SMOOTH" — popIn, Vox blue ── */}
      <div
        style={{
          position: "absolute",
          left: SMOOTH_LEFT,
          top: LOWER_Y,
          width: 340,
          height: 90,
          display: "flex",
          alignItems: "center",
          transform: `scale(${smoothScale})`,
          transformOrigin: "left center",
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          fontSize: 70,
          fontWeight: 900,
          color: "#30a6cd",
          letterSpacing: "0.02em",
          lineHeight: 1,
          userSelect: "none",
          whiteSpace: "nowrap",
        }}
      >
        SMOOTH
      </div>

      {/* ── 8. Vignette overlay ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.42) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

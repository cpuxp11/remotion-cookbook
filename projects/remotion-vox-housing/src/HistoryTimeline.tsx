import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

// ── Colors ──────────────────────────────────────────────────
const BG = "#F4F1E1";
const DARK = "#2C2F29";
const GREEN = "#53A567";
const GRAY = "#4A4A4A";

// ── Layout ──────────────────────────────────────────────────
const TIMELINE_X = 960;
const NODE_Y = 440;
const NODE_R = 8;

// Title block: right-aligned, right edge at 930
const TITLE_RIGHT = 930; // node left edge - 30px offset
const TITLE_WIDTH = 660;
const TITLE_LEFT = TITLE_RIGHT - TITLE_WIDTH; // 270
const TITLE_TOP = 315;
const TITLE_BOTTOM = 445; // ~2 lines × 42px × 1.35 ≈ 113px

// Underline (below title)
const UL_Y = TITLE_BOTTOM + 10;
const UL_X1 = TITLE_LEFT;
const UL_X2 = TITLE_RIGHT;
const UL_LEN = UL_X2 - UL_X1; // 660

// Arrow: from below underline, curving to image top
const ARROW_START_X = 600;
const ARROW_START_Y = UL_Y + 22;
const ARROW_CP_X = 480;
const ARROW_CP_Y = 590;
const ARROW_END_X = 340;
const ARROW_END_Y = 645;
const ARROW_PATH_LEN = 420; // 실제 bezier 경로 길이보다 크게 설정해야 dasharray가 반복 안 됨

// Image placeholder
const IMG_LEFT = 55;
const IMG_TOP = 658;
const IMG_W = 600;
const IMG_H = 310;

// ── Main Component ───────────────────────────────────────────
export const HistoryTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Timeline line — drawDown [0→30]
  const lineProgress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  // 2. Node — popIn [delay 15, spring bouncy]
  const nodeScale = Math.max(
    0,
    spring({ frame: frame - 15, fps, config: { damping: 8, stiffness: 220 } })
  );

  // 3. Year — fadeIn [delay 20→42]
  const yearOpacity = interpolate(frame, [20, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const yearY = interpolate(frame, [20, 42], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // 4. Title — slideInFromRight [delay 25→55]
  const titleT = interpolate(frame, [25, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const titleSlideX = interpolate(titleT, [0, 1], [72, 0]);

  // 5. Underline — drawRight [delay 35→72]
  const ulProgress = interpolate(frame, [35, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

  // 6. Arrow — drawPath [delay 45→88]
  const arrowP = interpolate(frame, [45, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });
  const arrowHeadOpacity = interpolate(frame, [82, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 7. Image — fadeUp [delay 55→90]
  const imgT = interpolate(frame, [55, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });
  const imgOffsetY = interpolate(imgT, [0, 1], [38, 0]);

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: BG,
        position: "relative",
        overflow: "hidden",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      {/* ── SVG layer: line / node / underline / arrow ── */}
      <svg
        style={{ position: "absolute", top: 0, left: 0 }}
        width={1920}
        height={1080}
      >
        <defs>
          {/* Clip mask: reveal line top-to-bottom */}
          <clipPath id="lineReveal">
            <rect
              x={TIMELINE_X - 8}
              y={0}
              width={16}
              height={1080 * lineProgress}
            />
          </clipPath>
        </defs>

        {/* ── Vertical dashed timeline line ── */}
        <line
          x1={TIMELINE_X}
          y1={0}
          x2={TIMELINE_X}
          y2={1080}
          stroke={DARK}
          strokeWidth={5}
          strokeDasharray="15 15"
          clipPath="url(#lineReveal)"
        />

        {/* ── Node circle (spring pop) ── */}
        <circle
          cx={TIMELINE_X}
          cy={NODE_Y}
          r={NODE_R * nodeScale}
          fill={BG}
          stroke={GREEN}
          strokeWidth={4}
        />

        {/* ── Title underline: draw left→right ── */}
        <line
          x1={UL_X1}
          y1={UL_Y}
          x2={UL_X1 + UL_LEN * ulProgress}
          y2={UL_Y}
          stroke={GREEN}
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* ── Hand-drawn arrow (quadratic bezier) ── */}
        <path
          d={`M ${ARROW_START_X} ${ARROW_START_Y} Q ${ARROW_CP_X} ${ARROW_CP_Y} ${ARROW_END_X} ${ARROW_END_Y}`}
          fill="none"
          stroke={GRAY}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={ARROW_PATH_LEN}
          strokeDashoffset={ARROW_PATH_LEN * (1 - arrowP)}
        />

        {/* ── Arrowhead (V shape at tip) ── */}
        <g opacity={arrowHeadOpacity}>
          {/* top-right prong */}
          <line
            x1={ARROW_END_X + 18}
            y1={ARROW_END_Y - 14}
            x2={ARROW_END_X}
            y2={ARROW_END_Y}
            stroke={GRAY}
            strokeWidth={3}
            strokeLinecap="round"
          />
          {/* bottom-right prong */}
          <line
            x1={ARROW_END_X + 16}
            y1={ARROW_END_Y + 8}
            x2={ARROW_END_X}
            y2={ARROW_END_Y}
            stroke={GRAY}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* ── Year "1766" — RIGHT of node ── */}
      <div
        style={{
          position: "absolute",
          left: TIMELINE_X + 36,
          top: NODE_Y - 60 + yearY,
          fontFamily: "'Courier Prime', 'Courier New', Courier, monospace",
          fontSize: 96,
          fontWeight: "bold",
          color: DARK,
          opacity: yearOpacity,
          lineHeight: 1,
          letterSpacing: "-2px",
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        1766
      </div>

      {/* ── Sub-label under year ── */}
      <div
        style={{
          position: "absolute",
          left: TIMELINE_X + 38,
          top: NODE_Y + 46,
          fontFamily: "'Courier Prime', 'Courier New', Courier, monospace",
          fontSize: 18,
          color: DARK,
          opacity: yearOpacity * 0.65,
          letterSpacing: "3px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        Industrial Revolution
      </div>

      {/* ── Title — LEFT of node, right-aligned ── */}
      <div
        style={{
          position: "absolute",
          top: TITLE_TOP,
          right: 1920 - TITLE_RIGHT,
          width: TITLE_WIDTH,
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 42,
          fontWeight: "bold",
          color: DARK,
          textAlign: "right",
          lineHeight: 1.35,
          opacity: titleT,
          transform: `translateX(${titleSlideX}px)`,
          userSelect: "none",
        }}
      >
        James Watt's Prototype Steam
        <br />
        Engine
      </div>

      {/* ── Image placeholder ── */}
      <div
        style={{
          position: "absolute",
          left: IMG_LEFT,
          top: IMG_TOP + imgOffsetY,
          width: IMG_W,
          opacity: imgT,
        }}
      >
        <SteamEngineSVG width={IMG_W} height={IMG_H} />
      </div>
    </div>
  );
};

// ── Steam Engine Illustration SVG (engraving style, grayscale) ──
const SteamEngineSVG: React.FC<{ width: number; height: number }> = ({
  width,
  height,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 600 310"
    style={{
      display: "block",
      filter: "grayscale(100%) contrast(1.25) sepia(0.15)",
      mixBlendMode: "multiply",
    }}
  >
    {/* Parchment background */}
    <rect width={600} height={310} fill="#c4bfb0" />

    {/* Crosshatch texture lines (engraving feel) */}
    {Array.from({ length: 20 }).map((_, i) => (
      <line
        key={`h${i}`}
        x1={0}
        y1={i * 16}
        x2={600}
        y2={i * 16}
        stroke="#a09a8e"
        strokeWidth={0.4}
        opacity={0.4}
      />
    ))}

    {/* ── Boiler cylinder ── */}
    <rect
      x={130}
      y={82}
      width={280}
      height={110}
      rx={18}
      fill="#8a8378"
      stroke="#4a453e"
      strokeWidth={3}
    />
    {/* Boiler highlight */}
    <rect
      x={135}
      y={88}
      width={270}
      height={20}
      rx={8}
      fill="#a09890"
      opacity={0.5}
    />
    {/* Boiler rivets */}
    {[145, 165, 185, 360, 380, 400].map((x) => (
      <circle key={x} cx={x} cy={137} r={4} fill="#5a5248" stroke="#3a3530" strokeWidth={1} />
    ))}

    {/* ── Chimney ── */}
    <rect
      x={155}
      y={10}
      width={44}
      height={75}
      rx={6}
      fill="#7a7468"
      stroke="#4a453e"
      strokeWidth={3}
    />
    {/* Chimney top cap */}
    <rect x={148} y={7} width={58} height={10} rx={3} fill="#6a6458" stroke="#4a453e" strokeWidth={2} />

    {/* Steam puffs */}
    <ellipse cx={172} cy={0} rx={18} ry={10} fill="#bab5aa" opacity={0.7} />
    <ellipse cx={192} cy={-8} rx={13} ry={8} fill="#bab5aa" opacity={0.5} />
    <ellipse cx={158} cy={-5} rx={10} ry={6} fill="#bab5aa" opacity={0.45} />

    {/* ── Piston cylinder ── */}
    <rect
      x={408}
      y={120}
      width={115}
      height={28}
      rx={4}
      fill="#7a7468"
      stroke="#4a453e"
      strokeWidth={2.5}
    />

    {/* ── Large flywheel ── */}
    <circle cx={488} cy={208} r={68} fill="none" stroke="#4a453e" strokeWidth={7} />
    <circle cx={488} cy={208} r={58} fill="none" stroke="#7a7468" strokeWidth={2} opacity={0.5} />
    {/* Spokes */}
    {[0, 60, 120, 180, 240, 300].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      return (
        <line
          key={angle}
          x1={488}
          y1={208}
          x2={488 + Math.cos(rad) * 60}
          y2={208 + Math.sin(rad) * 60}
          stroke="#4a453e"
          strokeWidth={4}
        />
      );
    })}
    <circle cx={488} cy={208} r={10} fill="#5a5248" stroke="#3a3530" strokeWidth={2} />

    {/* ── Connecting rod (boiler → flywheel) ── */}
    <line
      x1={410}
      y1={135}
      x2={488}
      y2={208}
      stroke="#4a453e"
      strokeWidth={6}
      strokeLinecap="round"
    />

    {/* ── Small wheel (front) ── */}
    <circle cx={112} cy={208} r={42} fill="none" stroke="#4a453e" strokeWidth={6} />
    {[0, 90, 180, 270].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      return (
        <line
          key={angle}
          x1={112}
          y1={208}
          x2={112 + Math.cos(rad) * 36}
          y2={208 + Math.sin(rad) * 36}
          stroke="#4a453e"
          strokeWidth={4}
        />
      );
    })}
    <circle cx={112} cy={208} r={7} fill="#5a5248" stroke="#3a3530" strokeWidth={1.5} />

    {/* ── Base frame / rails ── */}
    <rect x={55} y={248} width={510} height={14} rx={3} fill="#6a6458" stroke="#3a3530" strokeWidth={2} />
    <rect x={55} y={260} width={510} height={6} rx={2} fill="#5a5248" opacity={0.5} />

    {/* ── Valve pipe ── */}
    <rect x={268} y={60} width={16} height={28} rx={4} fill="#7a7468" stroke="#4a453e" strokeWidth={2} />
    <circle cx={276} cy={57} r={9} fill="#6a6458" stroke="#4a453e" strokeWidth={2} />

    {/* ── Caption ── */}
    <text
      x={300}
      y={292}
      textAnchor="middle"
      fill="#4a453e"
      fontSize={13}
      fontFamily="Georgia, serif"
      fontStyle="italic"
    >
      Fig. 1 — Watt's Separate Condenser Steam Engine, c. 1766
    </text>
  </svg>
);

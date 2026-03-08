import React, { useMemo } from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
} from 'remotion';
import rough from 'roughjs';

// ─── Image natural dimensions (1438 × 696) ───────────────────────────────────
const IMG_W = 1438;
const IMG_H = 696;
const PADDING = 160; // generous padding around image in the 1920×1080 canvas

// ─── Highlight bounding boxes (in natural image px) ─────────────────────────
// Verified against the screenshot visually:
//   Line 1: "government shutdown" — starts after "Partial "
//   Line 2: "funding lapses"      — left-aligned from article margin
const HIGHLIGHT_COLOR = '#FFE566';

const HIGHLIGHT_DEFS = [
  { x: 290, y: 163, w: 558, h: 110, seed: 42 }, // "government shutdown"
  { x: 112, y: 260, w: 397, h: 110, seed: 77 }, // "funding lapses"
];

// ─── rough.js path helpers (no DOM — uses generator API) ────────────────────
type Op = { op: string; data: number[] };
type OpSet = { type: string; ops: Op[] };

function opsToD(ops: Op[]): string {
  return ops
    .map((op) => {
      if (op.op === 'move')
        return `M ${op.data[0].toFixed(1)} ${op.data[1].toFixed(1)}`;
      if (op.op === 'lineTo')
        return `L ${op.data[0].toFixed(1)} ${op.data[1].toFixed(1)}`;
      if (op.op === 'bcurveTo')
        return `C ${op.data[0].toFixed(1)} ${op.data[1].toFixed(1)}, ${op.data[2].toFixed(1)} ${op.data[3].toFixed(1)}, ${op.data[4].toFixed(1)} ${op.data[5].toFixed(1)}`;
      return '';
    })
    .join(' ')
    .trim();
}

interface RoughPath {
  d: string;
  isStroke: boolean; // true = outline stroke, false = fill path
}

function buildHighlightPaths(
  x: number,
  y: number,
  w: number,
  h: number,
  seed: number,
): RoughPath[] {
  const gen = rough.generator();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const drawable = gen.rectangle(x, y, w, h, {
    roughness: 1.7,
    seed,
    stroke: HIGHLIGHT_COLOR,
    strokeWidth: 2,
    fill: HIGHLIGHT_COLOR,
    fillStyle: 'solid',
    fillWeight: 3,
  }) as { sets: OpSet[] };

  return drawable.sets
    .filter((set) => set.ops.length > 0)
    .map((set) => ({
      d: opsToD(set.ops),
      isStroke: set.type === 'path',
    }));
}

// ─── Composition ─────────────────────────────────────────────────────────────
export const ArticleHighlight: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();

  const BLUR_END = fps; // 1 second = 30 frames

  // ── Displayed image dimensions ─────────────────────────────────────────────
  const availW = width - PADDING * 2;
  const availH = height - PADDING * 2;
  const scale = Math.min(availW / IMG_W, availH / IMG_H);
  const dispW = IMG_W * scale;
  const dispH = IMG_H * scale;

  // ── Pre-generate rough.js paths (once per scale via useMemo) ──────────────
  const allPaths = useMemo(
    () =>
      HIGHLIGHT_DEFS.map((def) =>
        buildHighlightPaths(
          def.x * scale,
          def.y * scale,
          def.w * scale,
          def.h * scale,
          def.seed,
        ),
      ),
    [scale],
  );

  // ── Animations ────────────────────────────────────────────────────────────

  // 1. Blur: 8px → 0 over first 1 second
  const blur = interpolate(frame, [0, BLUR_END], [8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Slow subtle zoom: 1.0 → 1.08 over full duration
  const zoomScale = interpolate(
    frame,
    [0, durationInFrames - 1],
    [1.0, 1.08],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // 3. 3D rotation: sweeps from left to right, ±7.5° each axis
  const rotY = interpolate(
    frame,
    [0, durationInFrames - 1],
    [-7.5, 7.5],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const rotX = interpolate(
    frame,
    [0, durationInFrames - 1],
    [7.5, -7.5],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  // 4. Highlighter sweep — starts after blur finishes
  const HL_START = BLUR_END + 5; // small beat after unblur
  const HL_DUR = 28; // ~0.9s each highlight
  const HL_GAP = 18; // gap between hl1 and hl2

  const p0 = interpolate(frame, [HL_START, HL_START + HL_DUR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const p1 = interpolate(
    frame,
    [HL_START + HL_GAP, HL_START + HL_GAP + HL_DUR],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const progresses = [p0, p1];

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: 'white',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Outer wrapper: blur + 3D transform + zoom */}
      <div
        style={{
          position: 'relative',
          width: dispW,
          height: dispH,
          filter: `blur(${blur}px)`,
          transform: `scale(${zoomScale}) perspective(1200px) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          transformOrigin: 'center center',
        }}
      >
        {/* ── LAYER 1: Rough.js highlight SVG (behind text) ─────────────── */}
        <svg
          viewBox={`0 0 ${dispW} ${dispH}`}
          style={{
            position: 'absolute',
            inset: 0,
            width: dispW,
            height: dispH,
            overflow: 'visible',
          }}
        >
          <defs>
            {HIGHLIGHT_DEFS.map((def, i) => {
              // Clip rect sweeps from left to right as progress goes 0→1
              const cx = def.x * scale - 6;
              const cy = def.y * scale - 12;
              const cw = Math.max(0, def.w * scale * progresses[i] + 10);
              const ch = def.h * scale + 24;
              return (
                <clipPath key={i} id={`hlclip${i}`}>
                  <rect x={cx} y={cy} width={cw} height={ch} />
                </clipPath>
              );
            })}
          </defs>

          {allPaths.map((paths, di) => (
            <g key={di} clipPath={`url(#hlclip${di})`} opacity={0.88}>
              {paths.map((p, pi) => (
                <path
                  key={pi}
                  d={p.d}
                  fill={p.isStroke ? 'none' : HIGHLIGHT_COLOR}
                  stroke={p.isStroke ? HIGHLIGHT_COLOR : 'none'}
                  strokeWidth={p.isStroke ? 2 : 0}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          ))}
        </svg>

        {/* ── LAYER 2: Article image                                     ─── */}
        {/* mix-blend-mode: multiply → white areas become transparent,       */}
        {/* so the rough.js highlight below shows through; black text stays.  */}
        <img
          src={staticFile('article.png')}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
            mixBlendMode: 'multiply',
          }}
        />
      </div>
    </div>
  );
};

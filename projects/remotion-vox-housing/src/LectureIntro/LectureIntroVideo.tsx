import React, { useState, useEffect } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  random,
} from "remotion";

// ============================================================
// LectureIntro — Cyberpunk/Tech-Corporate Reels (1080×1920, 210f)
// 강사: 최병찬 | AI 취업 완전정복 | HIGH OUTPUT CLUB
// Data source: user-provided (static copy)
// ============================================================

export const LECTURE_INTRO_FRAMES = 210;
export const LECTURE_INTRO_FPS = 30;
export const LECTURE_INTRO_WIDTH = 1080;
export const LECTURE_INTRO_HEIGHT = 1920;

// ─── Color tokens (cyberpunk brand) ─────────────────────────
const C = {
  bg:     "#0A0A1A",
  accent: "#4A90FF",
  cyan:   "#00D4AA",
  text:   "#F5F5F5",
  muted:  "#B8B8B8",
  dim:    "#6A7A9A",
  panel:  "rgba(14, 22, 48, 0.82)",
  border: "rgba(74, 144, 255, 0.4)",
  glow:   "rgba(74, 144, 255, 0.2)",
} as const;

// ─── Pretendard font ─────────────────────────────────────────
const FONT_STYLE = `
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-ExtraBold.woff2') format('woff2');
    font-weight: 900; font-style: normal; font-display: block;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
    font-weight: 700; font-style: normal; font-display: block;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-SemiBold.woff2') format('woff2');
    font-weight: 600; font-style: normal; font-display: block;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Medium.woff2') format('woff2');
    font-weight: 500; font-style: normal; font-display: block;
  }
  * { box-sizing: border-box; }
`;

// ─── Background noise (SVG feTurbulence) ────────────────────
const NoiseTexture: React.FC = () => (
  <AbsoluteFill
    style={{ opacity: 0.04, mixBlendMode: "overlay", pointerEvents: "none" }}
  >
    <svg width="100%" height="100%">
      <filter id="noise-li">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise-li)" />
    </svg>
  </AbsoluteFill>
);

// ─── Vignette ────────────────────────────────────────────────
const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(ellipse at center, transparent 38%, rgba(0,0,10,0.78) 100%)",
      }}
    />
  </AbsoluteFill>
);

// ─── Corner brackets ─────────────────────────────────────────
const CornerBrackets: React.FC<{ opacity: number }> = ({ opacity }) => {
  const sz = 52;
  const thick = 3;
  const pad = 36;

  const bracket = (
    posStyle: React.CSSProperties,
    borderStyle: React.CSSProperties
  ) => (
    <div
      style={{
        position: "absolute",
        width: sz,
        height: sz,
        borderColor: C.accent,
        borderStyle: "solid",
        borderWidth: 0,
        boxShadow: `0 0 12px ${C.glow}`,
        opacity,
        ...posStyle,
        ...borderStyle,
      }}
    />
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* top-left */}
      {bracket(
        { top: pad, left: pad },
        { borderTopWidth: thick, borderLeftWidth: thick }
      )}
      {/* top-right */}
      {bracket(
        { top: pad, right: pad },
        { borderTopWidth: thick, borderRightWidth: thick }
      )}
      {/* bottom-left */}
      {bracket(
        { bottom: pad, left: pad },
        { borderBottomWidth: thick, borderLeftWidth: thick }
      )}
      {/* bottom-right */}
      {bracket(
        { bottom: pad, right: pad },
        { borderBottomWidth: thick, borderRightWidth: thick }
      )}
    </AbsoluteFill>
  );
};

// ─── Tech rings ──────────────────────────────────────────────
const TechRings: React.FC<{ frame: number }> = ({ frame }) => {
  const rings = [
    { r: 340, speed: 0.36,  dash: "14 8",  color: C.accent, op: 0.18 },
    { r: 460, speed: -0.27, dash: "6 16",  color: C.cyan,   op: 0.13 },
    { r: 580, speed: 0.18,  dash: "22 6",  color: C.accent, op: 0.08 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920">
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx={540}
            cy={880}
            r={ring.r}
            fill="none"
            stroke={ring.color}
            strokeWidth={1.5}
            strokeDasharray={ring.dash}
            opacity={ring.op}
            transform={`rotate(${(frame * ring.speed) % 360}, 540, 880)`}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ─── Matrix data stream ──────────────────────────────────────
const CHARS = "01アイウEFABCD▓▒░█";
const MatrixStream: React.FC<{ frame: number }> = ({ frame }) => {
  const cols = 7;
  const rows = 16;
  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", overflow: "hidden", opacity: 0.07 }}
    >
      {Array.from({ length: cols }).map((_, ci) => {
        const x = (ci / cols) * 1060 + 10 + random(`mx-${ci}`) * 60;
        const speed = 0.7 + random(`ms-${ci}`) * 0.9;
        return (
          <div
            key={ci}
            style={{
              position: "absolute",
              left: x,
              top: 0,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {Array.from({ length: rows }).map((_, ri) => {
              const idx = Math.floor(
                (frame * speed + ri * 9 + random(`mc-${ci}-${ri}`) * 40) %
                  CHARS.length
              );
              return (
                <div
                  key={ri}
                  style={{
                    fontFamily: "monospace",
                    fontSize: 16,
                    fontWeight: 700,
                    color: ri === 0 ? "#FFFFFF" : C.cyan,
                    opacity: 1 - ri / rows,
                    lineHeight: 1.3,
                  }}
                >
                  {CHARS[Math.max(0, Math.min(idx, CHARS.length - 1))]}
                </div>
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── Scanner line ─────────────────────────────────────────────
const ScannerLine: React.FC<{ frame: number }> = ({ frame }) => {
  const t = (frame % 84) / 84;
  const y = t * 1920;
  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          top: y,
          left: 0,
          width: "100%",
          height: 2,
          background: `linear-gradient(to right, transparent 0%, ${C.accent} 30%, ${C.cyan} 70%, transparent 100%)`,
          opacity: 0.5,
          boxShadow: `0 0 20px 4px ${C.accent}`,
        }}
      />
    </AbsoluteFill>
  );
};

// ─── Floating particles (triangle / hexagon) ──────────────────
const Particle: React.FC<{ frame: number; seed: number }> = ({
  frame,
  seed,
}) => {
  const x = random(`px-${seed}`) * 1080;
  const y = random(`py-${seed}`) * 1920;
  const spd = 0.12 + random(`ps-${seed}`) * 0.22;
  const sz = 7 + random(`pz-${seed}`) * 12;
  const isHex = random(`ph-${seed}`) > 0.5;
  const rot = (frame * spd + random(`pr-${seed}`) * 360) % 360;
  const op = 0.1 + random(`po-${seed}`) * 0.16;
  const col = random(`pc-${seed}`) > 0.5 ? C.accent : C.cyan;

  const path = isHex
    ? `M${sz},0 L${sz * 0.5},${sz * 0.866} L${-sz * 0.5},${sz * 0.866} L${-sz},0 L${-sz * 0.5},${-sz * 0.866} L${sz * 0.5},${-sz * 0.866} Z`
    : `M0,${-sz} L${sz * 0.866},${sz * 0.5} L${-sz * 0.866},${sz * 0.5} Z`;

  return (
    <svg
      width={sz * 2 + 4}
      height={sz * 2 + 4}
      style={{
        position: "absolute",
        left: x - sz,
        top: y - sz,
        opacity: op,
        pointerEvents: "none",
        transform: `rotate(${rot}deg)`,
      }}
    >
      <path d={path} fill={col} transform={`translate(${sz + 2},${sz + 2})`} />
    </svg>
  );
};

const FloatingParticles: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {Array.from({ length: 10 }).map((_, i) => (
      <Particle key={i} frame={frame} seed={i} />
    ))}
  </AbsoluteFill>
);

// ─── Glitch overlay ──────────────────────────────────────────
const GlitchOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const epoch = Math.floor(frame / 38);
  const trigger = random(`gt-${epoch}`);
  const localF = frame % 38;
  const active = trigger > 0.68 && localF < 3;
  if (!active) return null;
  const skew = (random(`gsk-${frame}`) - 0.5) * 5;
  const hue = random(`gh-${frame}`) * 28;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        transform: `skewX(${skew}deg)`,
        filter: `hue-rotate(${hue}deg)`,
        mixBlendMode: "screen",
        opacity: 0.15,
        background: `linear-gradient(to bottom, transparent 20%, rgba(74,144,255,0.07) ${
          40 + random(`gb-${frame}`) * 30
        }%, transparent 80%)`,
      }}
    />
  );
};

// ─── HUD monospace tag ────────────────────────────────────────
const HudTag: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = C.dim,
}) => (
  <span
    style={{
      fontFamily: "'Courier New', Courier, monospace",
      fontSize: 26,
      fontWeight: 700,
      color,
      letterSpacing: "0.12em",
    }}
  >
    {children}
  </span>
);

// ─── Gradient accent line ─────────────────────────────────────
const AccentLine: React.FC<{ widthPx: number; height?: number }> = ({
  widthPx,
  height = 3,
}) => (
  <div
    style={{
      width: widthPx,
      height,
      background: `linear-gradient(to right, ${C.accent}, ${C.cyan})`,
      borderRadius: 2,
      boxShadow: `0 0 16px rgba(74,144,255,0.55)`,
    }}
  />
);

// ============================================================
// Scene 1 — 강사 이름 팝인 (local frame 0~50)
// ============================================================
const Scene1Name: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // name: scale 3→1 bouncy pop-in
  const nameS = Math.max(0, spring({ frame, fps, config: { damping: 8, stiffness: 140 } }));
  // Clamp scale so it never goes above 3 initially
  const nameScale = Math.max(0.05, 3 - 2 * Math.min(nameS, 1));
  const nameOpacity = Math.min(nameS * 1.5, 1);

  // HUD label: smooth fade (delay 12f)
  const hudS = Math.max(0, spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 200 } }));
  const hudOpacity = Math.min(hudS, 1);
  const hudY = (1 - hudS) * 18;

  // Accent line: smooth grow (delay 10f)
  const lineS = Math.max(0, spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 200 } }));
  const lineW = lineS * 320;

  // Sub label: fade (delay 18f)
  const subS = Math.max(0, spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 200 } }));
  const subOpacity = Math.min(subS, 1);
  const subY = (1 - subS) * 16;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        // No overflow:hidden — let text breathe during scale animation
      }}
    >
      {/* HUD tag */}
      <div
        style={{
          opacity: hudOpacity,
          transform: `translateY(${hudY}px)`,
          marginBottom: 32,
        }}
      >
        <HudTag color={C.dim}>[ PRESENTER ]</HudTag>
      </div>

      {/* 이름 — 128px, weight 900, scale 3→1 */}
      <div
        style={{
          fontSize: 128,
          fontWeight: 900,
          color: C.text,
          letterSpacing: "-0.03em",
          textAlign: "center",
          opacity: nameOpacity,
          transform: `scale(${nameScale})`,
          transformOrigin: "center center",
          textShadow: `0 0 60px rgba(74,144,255,0.55), 0 0 120px rgba(74,144,255,0.22)`,
          lineHeight: 1.0,
          // Give room so scaled-up version doesn't clip visually
          padding: "0 40px",
        }}
      >
        최병찬
      </div>

      {/* Accent gradient line */}
      <div style={{ marginTop: 28 }}>
        <AccentLine widthPx={lineW} />
      </div>

      {/* Sub label */}
      <div
        style={{
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          fontSize: 48,
          fontWeight: 600,
          color: C.cyan,
          letterSpacing: "0.08em",
          marginTop: 28,
          textAlign: "center",
        }}
      >
        AI 취업 전문가
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Scene 2 — 강의 타이틀 슬라이드인 (local frame 0~60)
// ============================================================
const Scene2Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "AI로" — translateX(-600)→0
  const l1S = Math.max(0, spring({ frame, fps, config: { damping: 15, mass: 1.4 } }));
  const l1X = (1 - Math.min(l1S, 1)) * (-580);
  const l1Op = Math.min(l1S * 1.8, 1);

  // "취업 완전정복" — delay 10f
  const l2S = Math.max(0, spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 15, mass: 1.4 } }));
  const l2X = (1 - Math.min(l2S, 1)) * (-580);
  const l2Op = Math.min(l2S * 1.8, 1);

  // decoration + sub — delay 22f
  const decS = Math.max(0, spring({ frame: Math.max(0, frame - 22), fps, config: { damping: 200 } }));
  const decOp = Math.min(decS, 1);
  const decY = (1 - decS) * 20;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          opacity: decOp,
          transform: `translateY(${decY}px)`,
          marginBottom: 36,
        }}
      >
        <AccentLine widthPx={72} height={5} />
      </div>

      {/* "AI로" */}
      <div
        style={{
          fontSize: 100,
          fontWeight: 900,
          color: C.accent,
          letterSpacing: "-0.025em",
          lineHeight: 1.05,
          transform: `translateX(${l1X}px)`,
          opacity: l1Op,
          textShadow: `0 0 40px rgba(74,144,255,0.5)`,
        }}
      >
        AI로
      </div>

      {/* "취업 완전정복" */}
      <div
        style={{
          fontSize: 84,
          fontWeight: 900,
          color: C.text,
          letterSpacing: "-0.022em",
          lineHeight: 1.1,
          transform: `translateX(${l2X}px)`,
          opacity: l2Op,
          marginTop: 6,
        }}
      >
        취업 완전정복
      </div>

      {/* Category labels (no emoji) */}
      <div
        style={{
          opacity: decOp,
          transform: `translateY(${decY}px)`,
          display: "flex",
          gap: 12,
          marginTop: 44,
          flexWrap: "wrap",
        }}
      >
        {["자소서", "면접", "포트폴리오"].map((label, i) => (
          <div
            key={i}
            style={{
              background: "rgba(74,144,255,0.14)",
              border: `1px solid ${C.border}`,
              borderRadius: 6,
              padding: "8px 22px",
              fontFamily: "Pretendard, sans-serif",
              fontSize: 36,
              fontWeight: 600,
              color: C.accent,
              letterSpacing: "0.04em",
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Sub line */}
      <div
        style={{
          opacity: decOp,
          transform: `translateY(${decY}px)`,
          fontSize: 36,
          fontWeight: 500,
          color: C.muted,
          marginTop: 28,
          letterSpacing: "0.03em",
        }}
      >
        AI 도구로 완성하는 취업 서류 3종 세트
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Scene 3 — HUD 글라스모피즘 패널 (local frame 0~70)
// ============================================================
const Scene3HUD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Panel slide up
  const panelS = Math.max(0, spring({ frame, fps, config: { damping: 200 } }));
  const panelY = (1 - panelS) * 640;
  const panelOp = Math.min(panelS * 2.5, 1);

  const items = [
    { label: "AI 자소서 작성법",  tag: "✦", delay: 16 },
    { label: "AI 면접 대비",      tag: "▶", delay: 26 },
    { label: "AI 포트폴리오 구성", tag: "◆", delay: 36 },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        paddingLeft: 48,
        paddingRight: 48,
      }}
    >
      <div
        style={{
          width: "100%",
          background: C.panel,
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: `1.5px solid ${C.border}`,
          // cut-corner clip
          clipPath:
            "polygon(20px 0%, 100% 0%, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0% 100%, 0% 20px)",
          padding: "48px 44px 52px",
          transform: `translateY(${panelY}px)`,
          opacity: panelOp,
          boxShadow: `
            0 0 0 1px rgba(74,144,255,0.12),
            0 0 48px rgba(74,144,255,0.14),
            inset 0 1px 0 rgba(255,255,255,0.05)
          `,
        }}
      >
        {/* Panel header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 40,
            paddingBottom: 28,
            borderBottom: `1px solid rgba(74,144,255,0.25)`,
          }}
        >
          {/* Status dot */}
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: C.cyan,
              boxShadow: `0 0 8px ${C.cyan}, 0 0 16px ${C.cyan}`,
            }}
          />
          <HudTag color={C.cyan}>커리큘럼</HudTag>
          <div style={{ flex: 1 }} />
          <HudTag color={C.dim}>SYS.ONLINE</HudTag>
        </div>

        {/* Curriculum items */}
        {items.map((item, i) => {
          const iS = Math.max(0, spring({
            frame: Math.max(0, frame - item.delay),
            fps,
            config: { damping: 20, stiffness: 200 },
          }));
          const iOp = Math.min(iS, 1);
          const iY = (1 - iS) * 24;

          const barS = Math.max(0, spring({
            frame: Math.max(0, frame - item.delay - 6),
            fps,
            config: { damping: 200 },
          }));

          return (
            <div
              key={i}
              style={{
                opacity: iOp,
                transform: `translateY(${iY}px)`,
                marginBottom: i < items.length - 1 ? 36 : 0,
              }}
            >
              {/* Row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    color: C.cyan,
                    fontWeight: 700,
                    width: 28,
                    flexShrink: 0,
                  }}
                >
                  {item.tag}
                </span>
                <span
                  style={{
                    fontFamily: "Pretendard, sans-serif",
                    fontSize: 40,
                    fontWeight: 700,
                    color: C.text,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.label}
                </span>
              </div>
              {/* Progress bar */}
              <div
                style={{
                  width: "100%",
                  height: 3,
                  background: "rgba(74,144,255,0.12)",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.min(barS, 1) * 100}%`,
                    height: "100%",
                    background: `linear-gradient(to right, ${C.accent}, ${C.cyan})`,
                    boxShadow: `0 0 8px ${C.accent}`,
                    borderRadius: 2,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Scene 4 — HOC 브랜딩 + CTA (local frame 0~60)
// ============================================================
const Scene4HOC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo: bouncy scale 0→1
  const logoS = Math.max(0, spring({ frame, fps, config: { damping: 8, stiffness: 120 } }));
  const logoScale = Math.min(logoS, 1.1); // slight overshoot capped
  const logoOp = Math.min(logoS * 2, 1);

  // HOC name: delay 18f
  const nameS = Math.max(0, spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 200 } }));
  const nameOp = Math.min(nameS, 1);
  const nameY = (1 - nameS) * 20;

  // CTA: delay 28f
  const ctaS = Math.max(0, spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 200 } }));
  const ctaOp = Math.min(ctaS, 1);
  const ctaY = (1 - ctaS) * 20;

  // Particle burst progress (0→1 over frames 8~26)
  const burstP = interpolate(frame, [8, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      {/* Burst particles */}
      <svg
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none",
          opacity: Math.max(0, 1 - burstP * 1.2),
        }}
      >
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i / 18) * Math.PI * 2;
          const dist = burstP * (140 + random(`bd-${i}`) * 110);
          const cx = 540 + Math.cos(angle) * dist;
          const cy = 880 + Math.sin(angle) * dist;
          const r = 3 + random(`br-${i}`) * 5;
          const col = random(`bc-${i}`) > 0.5 ? C.accent : C.cyan;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill={col}
              opacity={1 - burstP * 0.7}
            />
          );
        })}
      </svg>

      {/* HOC Logo */}
      <div
        style={{
          opacity: logoOp,
          transform: `scale(${Math.max(0.01, logoScale)})`,
          transformOrigin: "center center",
          width: 280,
          height: 280,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 36,
          filter: `drop-shadow(0 0 28px rgba(74,144,255,0.5)) drop-shadow(0 0 60px rgba(74,144,255,0.22))`,
        }}
      >
        <Img
          src={staticFile("high_output_club_logo.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* HOC name */}
      <div
        style={{
          opacity: nameOp,
          transform: `translateY(${nameY}px)`,
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: 28,
          fontWeight: 700,
          color: C.muted,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          textAlign: "center",
          marginBottom: 44,
        }}
      >
        HIGH OUTPUT CLUB
      </div>

      {/* Divider */}
      <div
        style={{
          opacity: nameOp,
          marginBottom: 44,
        }}
      >
        <AccentLine widthPx={180} height={2} />
      </div>

      {/* CTA */}
      <div
        style={{
          opacity: ctaOp,
          transform: `translateY(${ctaY}px)`,
          fontSize: 60,
          fontWeight: 900,
          color: C.text,
          textAlign: "center",
          letterSpacing: "-0.015em",
          lineHeight: 1.2,
          textShadow: `0 0 40px rgba(74,144,255,0.35)`,
        }}
      >
        지금 시작하세요
      </div>

      {/* Down arrow */}
      <div
        style={{
          opacity: ctaOp,
          marginTop: 28,
          fontSize: 48,
          color: C.accent,
          fontWeight: 700,
          textShadow: `0 0 20px ${C.accent}`,
        }}
      >
        ↓
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Root composition
// ============================================================
export const LectureIntroVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Loading Pretendard fonts"));

  useEffect(() => {
    // Inject @font-face rules and wait for browser to load all weights
    const styleEl = document.createElement("style");
    styleEl.textContent = FONT_STYLE;
    document.head.appendChild(styleEl);

    Promise.all([
      document.fonts.load("900 48px Pretendard"),
      document.fonts.load("700 48px Pretendard"),
      document.fonts.load("600 48px Pretendard"),
    ])
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));

    return () => {
      document.head.removeChild(styleEl);
    };
  }, [handle]);

  // Fade in first 8 frames
  const globalOp = Math.min(frame / 8, 1);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        opacity: globalOp,
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      <style>{FONT_STYLE}</style>

      {/* ── Persistent BG layers ── */}
      <TechRings frame={frame} />
      <MatrixStream frame={frame} />
      <NoiseTexture />
      <Vignette />

      {/* ── Scene 1: 강사 이름 팝인 (0→50f) ── */}
      <Sequence from={0} durationInFrames={50} premountFor={30}>
        <Scene1Name />
      </Sequence>

      {/* ── Scene 2: 강의 타이틀 (40→100f) ── */}
      <Sequence from={40} durationInFrames={60} premountFor={30}>
        <Scene2Title />
      </Sequence>

      {/* ── Scene 3: HUD 패널 (90→160f) ── */}
      <Sequence from={90} durationInFrames={70} premountFor={30}>
        <Scene3HUD />
      </Sequence>

      {/* ── Scene 4: HOC 브랜딩 (150→210f) ── */}
      <Sequence from={150} durationInFrames={60} premountFor={30}>
        <Scene4HOC />
      </Sequence>

      {/* ── Persistent overlay layers ── */}
      <ScannerLine frame={frame} />
      <FloatingParticles frame={frame} />
      <CornerBrackets opacity={0.72} />
      <GlitchOverlay frame={frame} />
    </AbsoluteFill>
  );
};

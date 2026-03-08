// ============================================================
// LOTO Safety — Shared Components & SVG Icons
// ============================================================
import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONT_FAMILY, TYPE, LAYOUT, SPRING } from "./data";

// --- Scene Wrapper (consistent background + font) ---
interface SceneWrapperProps {
  bg?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  bg = COLORS.bg,
  children,
  style,
}) => (
  <div
    style={{
      width: LAYOUT.width,
      height: LAYOUT.height,
      backgroundColor: bg,
      fontFamily: FONT_FAMILY,
      overflow: "hidden",
      position: "relative",
      ...style,
    }}
  >
    {children}
  </div>
);

// --- Lock Icon SVG ---
interface IconProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const LockIcon: React.FC<IconProps> = ({
  size = 80,
  color = COLORS.accent,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={style}
  >
    <rect x="20" y="45" width="60" height="45" rx="8" fill={color} />
    <path
      d="M32 45V35C32 22 40 15 50 15C60 15 68 22 68 35V45"
      stroke={color}
      strokeWidth="8"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="50" cy="65" r="6" fill={COLORS.bgDark} />
    <rect x="47" y="68" width="6" height="10" rx="2" fill={COLORS.bgDark} />
  </svg>
);

// --- Tag Icon SVG ---
export const TagIcon: React.FC<IconProps> = ({
  size = 80,
  color = COLORS.accent,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={style}
  >
    <rect x="20" y="10" width="50" height="80" rx="4" fill={color} />
    <circle cx="45" cy="25" r="6" fill={COLORS.bgDark} />
    <line x1="30" y1="45" x2="60" y2="45" stroke={COLORS.bgDark} strokeWidth="3" />
    <line x1="30" y1="55" x2="55" y2="55" stroke={COLORS.bgDark} strokeWidth="3" />
    <line x1="30" y1="65" x2="50" y2="65" stroke={COLORS.bgDark} strokeWidth="3" />
    <path d="M70 10L80 20V30L70 20Z" fill={color} opacity={0.7} />
  </svg>
);

// --- Warning/Lightning Icon ---
export const LightningIcon: React.FC<IconProps> = ({
  size = 60,
  color = COLORS.accent,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
    <polygon points="35,5 15,32 28,32 25,55 45,28 32,28" fill={color} />
  </svg>
);

// --- Gear/Machine Icon ---
export const GearIcon: React.FC<IconProps> = ({
  size = 60,
  color = COLORS.accent,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
    <circle cx="30" cy="30" r="10" stroke={color} strokeWidth="4" fill="none" />
    <circle cx="30" cy="30" r="4" fill={color} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 30 + 14 * Math.cos(rad);
      const y1 = 30 + 14 * Math.sin(rad);
      const x2 = 30 + 20 * Math.cos(rad);
      const y2 = 30 + 20 * Math.sin(rad);
      return (
        <line
          key={angle}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

// --- No Entry / Forbidden Icon ---
export const ForbiddenIcon: React.FC<IconProps> = ({
  size = 60,
  color = COLORS.danger,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
    <circle cx="30" cy="30" r="24" stroke={color} strokeWidth="4" fill="none" />
    <line x1="13" y1="13" x2="47" y2="47" stroke={color} strokeWidth="4" />
  </svg>
);

// --- Plug/Power Icon ---
export const PlugIcon: React.FC<IconProps> = ({
  size = 60,
  color = COLORS.accent,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
    <rect x="22" y="30" width="16" height="20" rx="3" fill={color} />
    <line x1="28" y1="15" x2="28" y2="30" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <line x1="38" y1="15" x2="38" y2="30" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <line x1="30" y1="50" x2="30" y2="55" stroke={color} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

// --- Animated Yellow Highlight (형광펜 효과) ---
interface HighlightProps {
  children: React.ReactNode;
  delay?: number;
  color?: string;
}

export const YellowHighlight: React.FC<HighlightProps> = ({
  children,
  delay = 0,
  color = COLORS.highlight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.min(
    1,
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: SPRING.snappy,
    })
  );

  return (
    <span style={{ position: "relative", display: "inline" }}>
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: -4,
          right: -4,
          height: "40%",
          backgroundColor: color,
          opacity: 0.4,
          transform: `scaleX(${progress})`,
          transformOrigin: "left",
        }}
      />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

// --- Noise Grain Overlay ---
interface GrainOverlayProps {
  opacity?: number;
  seed?: number;
}

export const GrainOverlay: React.FC<GrainOverlayProps> = ({
  opacity = 0.15,
}) => {
  const frame = useCurrentFrame();
  const stutterFrame = Math.floor(frame / 2) * 2;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        zIndex: 50,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' seed='${stutterFrame}' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
      }}
    />
  );
};

// --- Icon Circle Badge ---
interface IconBadgeProps {
  children: React.ReactNode;
  size?: number;
  bg?: string;
  delay?: number;
}

export const IconBadge: React.FC<IconBadgeProps> = ({
  children,
  size = 80,
  bg = COLORS.accent,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: SPRING.bouncy,
    })
  );

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scale})`,
      }}
    >
      {children}
    </div>
  );
};

// --- Animated Number Counter ---
interface CounterProps {
  from: number;
  to: number;
  delay?: number;
  duration?: number;
  suffix?: string;
  style?: React.CSSProperties;
}

export const Counter: React.FC<CounterProps> = ({
  from,
  to,
  delay = 0,
  duration = 60,
  suffix = "",
  style,
}) => {
  const frame = useCurrentFrame();

  const value = interpolate(
    Math.max(0, frame - delay),
    [0, duration],
    [from, to],
    { extrapolateRight: "clamp" }
  );

  return (
    <span style={style}>
      {Math.round(value).toLocaleString()}
      {suffix}
    </span>
  );
};

// --- Spring Fade-In Text ---
interface FadeInTextProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  springConfig?: Record<string, number>;
  style?: React.CSSProperties;
}

export const FadeInText: React.FC<FadeInTextProps> = ({
  children,
  delay = 0,
  direction = "up",
  distance = 40,
  springConfig = SPRING.smooth,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: springConfig,
  });

  const translateMap = {
    up: `translateY(${(1 - progress) * distance}px)`,
    down: `translateY(${(1 - progress) * -distance}px)`,
    left: `translateX(${(1 - progress) * distance}px)`,
    right: `translateX(${(1 - progress) * -distance}px)`,
  };

  return (
    <div
      style={{
        opacity: progress,
        transform: translateMap[direction],
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// --- Stamp Effect (X mark, etc.) ---
interface StampProps {
  children: React.ReactNode;
  delay?: number;
  rotation?: number;
  style?: React.CSSProperties;
}

export const Stamp: React.FC<StampProps> = ({
  children,
  delay = 0,
  rotation = -15,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: SPRING.bouncy,
    })
  );

  const finalScale = interpolate(scale, [0, 0.5, 1], [0, 1.5, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${finalScale}) rotate(${rotation}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

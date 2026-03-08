import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

// ── Types ─────────────────────────────────────────────────────────

interface Scene {
  text: string;
  startFrame: number;
  endFrame: number;
  animation: "slideUp" | "scalePop" | "scaleDown" | "fadeIn" | "slam";
  fontSize: number;
  color: string;
  invertBg: boolean;
  letterSpacing: number;
}

// ── Config ────────────────────────────────────────────────────────

const THEME = {
  bg: "#1a1a2e",
  fg: "#FFFFFF",
  accent: "#e94560",
};

const FONT = {
  family: '"Pretendard", sans-serif',
  weight: 900,
};

const SCENES: Scene[] = [
  {
    "text": "3년간",
    "startFrame": 0,
    "endFrame": 21,
    "animation": "slideUp",
    "fontSize": 140,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "취준생",
    "startFrame": 21,
    "endFrame": 36,
    "animation": "scalePop",
    "fontSize": 160,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "인생\n망했나요?",
    "startFrame": 36,
    "endFrame": 78,
    "animation": "scaleDown",
    "fontSize": 130,
    "color": "accent",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "눈오지",
    "startFrame": 78,
    "endFrame": 123,
    "animation": "slam",
    "fontSize": 180,
    "color": "fg",
    "invertBg": true,
    "letterSpacing": -2
  }
];

const TOTAL_FRAMES = 123;

// ── Color resolver ────────────────────────────────────────────────

const resolveColor = (key: string, inverted: boolean): string => {
  if (inverted) {
    if (key === "fg") return THEME.bg;
    if (key === "bg") return THEME.fg;
  }
  return (THEME as Record<string, string>)[key] ?? key;
};

// ── AnimatedText component ────────────────────────────────────────

const AnimatedText: React.FC<{ scene: Scene; inverted: boolean }> = ({
  scene,
  inverted,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = scene.endFrame - scene.startFrame;

  const springVal = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  let transform = "";
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, duration - 8), duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const opacity = Math.min(fadeIn, fadeOut);

  switch (scene.animation) {
    case "slideUp":
      transform = `translateY(${interpolate(springVal, [0, 1], [80, 0])}px)`;
      break;
    case "scalePop":
      transform = `scale(${interpolate(springVal, [0, 1], [0.8, 1])})`;
      break;
    case "scaleDown":
      transform = `scale(${interpolate(springVal, [0, 1], [1.5, 1])})`;
      break;
    case "fadeIn":
      transform = "scale(1)";
      break;
    case "slam":
      transform = `scale(${interpolate(
        spring({ frame, fps, config: { damping: 8, stiffness: 300, mass: 0.8 } }),
        [0, 1],
        [3.0, 1]
      )})`;
      break;
  }

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontFamily: FONT.family,
          fontWeight: FONT.weight,
          fontSize: scene.fontSize,
          color: resolveColor(scene.color, inverted),
          letterSpacing: scene.letterSpacing,
          transform,
          opacity,
          textAlign: "center",
          margin: 0,
          padding: "0 60px",
          lineHeight: 1.1,
          whiteSpace: "pre-line",
        }}
      >
        {scene.text}
      </h1>
    </AbsoluteFill>
  );
};

// ── Main composition ──────────────────────────────────────────────

export const NoonojiHookKinetic: React.FC = () => {
  const frame = useCurrentFrame();

  let inverted = false;
  for (const scene of SCENES) {
    if (frame >= scene.startFrame && scene.invertBg) {
      inverted = true;
      break;
    }
  }

  const bg = inverted ? THEME.accent : THEME.bg;

  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      {SCENES.map((scene, i) => (
        <Sequence
          key={i}
          from={scene.startFrame}
          durationInFrames={scene.endFrame - scene.startFrame}
        >
          <AnimatedText scene={scene} inverted={inverted} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// ── Frame calculation ─────────────────────────────────────────────

export function calculateNoonojiHookKineticFrames(): number {
  return TOTAL_FRAMES;
}

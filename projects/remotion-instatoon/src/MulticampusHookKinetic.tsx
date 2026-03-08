import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  delayRender,
  continueRender,
} from "remotion";
import { useEffect, useState } from "react";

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
  bg: "#0F0F0F",
  fg: "#FFFFFF",
  accent: "#FFD43B",
};

const FONT = {
  family: '"Paperozi", sans-serif',
  weight: 700,
};

const SCENES: Scene[] = [
  {
    "text": "3년 준비한 시험",
    "startFrame": 0,
    "endFrame": 45,
    "animation": "slideUp",
    "fontSize": 100,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "포기하기로\n했습니다",
    "startFrame": 49,
    "endFrame": 103,
    "animation": "slam",
    "fontSize": 110,
    "color": "accent",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "저만 뒤처지는 것\n같았습니다",
    "startFrame": 107,
    "endFrame": 161,
    "animation": "fadeIn",
    "fontSize": 90,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "기준을\n세웠습니다",
    "startFrame": 165,
    "endFrame": 210,
    "animation": "scalePop",
    "fontSize": 110,
    "color": "accent",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "검증된 교육기관인가",
    "startFrame": 214,
    "endFrame": 253,
    "animation": "slideUp",
    "fontSize": 80,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "끝나고 뭐가 남는가",
    "startFrame": 257,
    "endFrame": 296,
    "animation": "slideUp",
    "fontSize": 80,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "취업까지\n연결되는가",
    "startFrame": 300,
    "endFrame": 339,
    "animation": "slideUp",
    "fontSize": 80,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "100대 기업 90%를\n교육해온 곳",
    "startFrame": 343,
    "endFrame": 403,
    "animation": "scaleDown",
    "fontSize": 90,
    "color": "accent",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "내 돈이 거의\n안 든다고...?",
    "startFrame": 407,
    "endFrame": 461,
    "animation": "slam",
    "fontSize": 100,
    "color": "accent",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "6개월은\n안 날리겠다\n싶었습니다",
    "startFrame": 465,
    "endFrame": 525,
    "animation": "fadeIn",
    "fontSize": 90,
    "color": "fg",
    "invertBg": false,
    "letterSpacing": -2
  },
  {
    "text": "프로필 링크\n확인해보세요!",
    "startFrame": 529,
    "endFrame": 574,
    "animation": "scalePop",
    "fontSize": 85,
    "color": "accent",
    "invertBg": false,
    "letterSpacing": -2
  }
];

const TOTAL_FRAMES = 574;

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

// ── Font Loading ──────────────────────────────────────────────────

const loadFont = async () => {
  const font = new FontFace(
    "Paperozi",
    `url(https://cdn.jsdelivr.net/gh/projectnoonnu/2408-3@1.0/Paperlogy-7Bold.woff2)`,
    { weight: "700" }
  );
  await font.load();
  (document.fonts as any).add(font);
};

// ── Main composition ──────────────────────────────────────────────

export const MulticampusHookKinetic: React.FC = () => {
  const [handle] = useState(() => delayRender());
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    loadFont()
      .then(() => {
        setFontLoaded(true);
        continueRender(handle);
      })
      .catch((err) => {
        console.error("Font loading failed:", err);
        continueRender(handle);
      });
  }, [handle]);

  const frame = useCurrentFrame();

  let inverted = false;
  for (const scene of SCENES) {
    if (frame >= scene.startFrame && scene.invertBg) {
      inverted = true;
      break;
    }
  }

  const bg = inverted ? THEME.accent : THEME.bg;

  if (!fontLoaded) {
    return <AbsoluteFill style={{ backgroundColor: bg }} />;
  }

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

export function calculateMulticampusHookKineticFrames(): number {
  return TOTAL_FRAMES;
}

import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
  random,
  Img,
  staticFile,
} from "remotion";

// ─── 디자인 토큰 ─────────────────────────────────────────────────────────────
const W = 1920;
const H = 1080;

const BG = "#FFFFFF";
const BG_CENTER = "#F0F8FF";
const BG_EDGE = "#E0E8FF";
const HOC_BLUE = "#0000CC";
const HOC_BLUE_GLASS = "rgba(0, 0, 180, 0.15)";
const HOC_BLUE_BORDER = "rgba(0, 0, 255, 0.4)";
const HOC_BLUE_SCAN = "rgba(0, 0, 255, 0.6)";
const HOC_BLUE_PARTICLE = "rgba(0, 0, 200, 0.4)";
const HOC_BLUE_STREAM = "rgba(0, 0, 255, 0.2)";
const GRAY_SUB = "#555577";
const GRAY_MUTED = "#999BBB";
const MONO_FONT = "'Courier New', 'Consolas', monospace";

// ─── 총 프레임 ────────────────────────────────────────────────────────────────
// Scene 1 (팝인):   0  ~ 40f  — 메인 텍스트 팝인 + 회전 링
// Scene 2 (HUD):    40 ~ 120f — HUD 패널 + HOC 로고
// Scene 3 (클라이맥스): 120 ~ 180f — 스캐너 + 파티클 + 데이터스트림
export const HOC_THANKS_FRAMES = 180;

// ─── 폰트 CSS ─────────────────────────────────────────────────────────────────
const fontStyle = `
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Black.woff2') format('woff2');
    font-weight: 900;
    font-style: normal;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: 'Pretendard';
    src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Medium.woff2') format('woff2');
    font-weight: 500;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
`;

// ─── 배경 (방사형 그라데이션 + 노이즈 텍스처) ───────────────────────────────
const Background: React.FC = () => (
  <AbsoluteFill>
    {/* 방사형 그라데이션 */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 80% 80% at 50% 50%, ${BG_CENTER} 0%, ${BG_EDGE} 100%)`,
      }}
    />
    {/* SVG 노이즈 텍스처 */}
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.03, mixBlendMode: "overlay" }}
    >
      <filter id="bg-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#bg-noise)" />
    </svg>
  </AbsoluteFill>
);

// ─── 회전 링 (배경 파란 점선 원) ─────────────────────────────────────────────
const RotatingRing: React.FC<{
  cx: number;
  cy: number;
  r: number;
  strokeDasharray: string;
  speed: number;
  frame: number;
  opacity: number;
}> = ({ cx, cy, r, strokeDasharray, speed, frame, opacity }) => {
  const angle = (frame * speed) % 360;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke={HOC_BLUE}
      strokeWidth="1.5"
      strokeDasharray={strokeDasharray}
      strokeOpacity={opacity}
      transform={`rotate(${angle}, ${cx}, ${cy})`}
    />
  );
};

// ─── Scene 1: 메인 텍스트 팝인 (0~40f) ──────────────────────────────────────
const Scene1TextPopIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "HIGH OUTPUT CLUB" — scale 3.0 → 1.0, spring bouncy (frame 0부터 즉시 시작)
  const popScale = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.7 },
  });
  const clampedScale = Math.max(0, popScale);
  // 3.0 → 1.0 매핑
  const displayScale = interpolate(clampedScale, [0, 1], [3.0, 1.0]);

  const textOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 서브타이틀 페이드인
  const subOpacity = interpolate(frame, [18, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subY = interpolate(frame, [18, 32], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 링 opacity
  const ringOpacity = interpolate(frame, [5, 20], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* 회전 링들 */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox={`0 0 ${W} ${H}`}>
        <RotatingRing cx={W / 2} cy={H / 2} r={340} strokeDasharray="12 18" speed={0.4} frame={frame} opacity={ringOpacity} />
        <RotatingRing cx={W / 2} cy={H / 2} r={460} strokeDasharray="6 24" speed={-0.25} frame={frame} opacity={ringOpacity * 0.7} />
        <RotatingRing cx={W / 2} cy={H / 2} r={560} strokeDasharray="3 30" speed={0.15} frame={frame} opacity={ringOpacity * 0.5} />
      </svg>

      {/* 메인 텍스트 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: textOpacity,
          transform: `scale(${displayScale})`,
        }}
      >
        <div
          style={{
            fontFamily: "'Pretendard', 'Impact', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: 148,
            color: HOC_BLUE,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            textAlign: "center",
            textShadow: `0 4px 40px rgba(0,0,200,0.18)`,
          }}
        >
          HIGH OUTPUT CLUB
        </div>
      </div>

      {/* 서브타이틀 */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "'Pretendard', sans-serif",
            fontWeight: 500,
            fontSize: 40,
            color: GRAY_SUB,
            letterSpacing: "0.12em",
          }}
        >
          최고의 커뮤니티
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── HUD 패널 내부 텍스트 줄 (stagger 등장) ──────────────────────────────────
const HUDLine: React.FC<{
  text: string;
  frame: number;
  fps: number;
  startFrame: number;
  fontSize?: number;
  color?: string;
  isBar?: boolean;
  barProgress?: number;
}> = ({ text, frame, fps, startFrame, fontSize = 22, color = "#CCDDFF", isBar, barProgress = 0 }) => {
  const s = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 200 },
  });
  const opacity = Math.max(0, s);
  const y = interpolate(Math.max(0, s), [0, 1], [10, 0]);

  if (isBar) {
    return (
      <div
        style={{
          opacity,
          transform: `translateY(${y}px)`,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: MONO_FONT,
          fontSize,
          color,
        }}
      >
        <span>MEMBERS: 활성화</span>
        <div style={{ display: "flex", gap: 2 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 14,
                height: 14,
                background: i / 8 < barProgress ? HOC_BLUE : "rgba(0,0,150,0.2)",
                border: `1px solid rgba(0,0,200,0.4)`,
                transition: "none",
              }}
            />
          ))}
        </div>
        <span>100%</span>
      </div>
    );
  }

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        fontFamily: MONO_FONT,
        fontSize,
        color,
        lineHeight: 1.6,
        whiteSpace: "pre",
      }}
    >
      {text}
    </div>
  );
};

// ─── Scene 2: HUD 패널 + HOC 로고 (로컬 frame 0~80) ─────────────────────────
const Scene2HUD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 왼쪽 HUD 패널 슬라이드인
  const hudSlide = spring({
    frame: frame - 5,
    fps,
    config: { damping: 20, stiffness: 160 },
  });
  const hudX = interpolate(Math.max(0, hudSlide), [0, 1], [-600, 0]);
  const hudOpacity = interpolate(frame, [5, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 오른쪽 HOC 로고 슬라이드인 (bouncy)
  const logoSlide = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, stiffness: 140 },
  });
  const logoX = interpolate(Math.max(0, logoSlide), [0, 1], [800, 0]);
  const logoOpacity = interpolate(frame, [10, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 로고 부유 모션
  const floatY = Math.sin(frame * 0.07) * 15;

  // 글리치 효과 (random seed 기반)
  const glitchSeed = Math.floor(frame / 8);
  const isGlitch = random(`glitch-trigger-${glitchSeed}`) > 0.8;
  const glitchSkew = isGlitch ? random(`glitch-skew-${glitchSeed}`) * 3 : 0;
  const glitchHue = isGlitch ? random(`glitch-hue-${glitchSeed}`) * 30 : 0;

  // 링 회전
  const ringOpacity = interpolate(frame, [0, 15], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // HUD 바 진행도
  const barProgress = interpolate(frame, [50, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 구분선 grow
  const dividerGrow = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  // 1920x1080 기준 세로 중앙 픽셀값
  // HUD: height=560 → top = 540 - 280 = 260
  // Logo: height=600 → top = 540 - 300 = 240

  return (
    <AbsoluteFill>
      {/* HUD 패널 (왼쪽) — 640px 너비, 560px 높이, 세로 중앙 */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 260,
          transform: `translateX(${hudX}px)`,
          opacity: hudOpacity,
          width: 640,
          height: 560,
          background: HOC_BLUE_GLASS,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: `1px solid ${HOC_BLUE_BORDER}`,
          clipPath: "polygon(0 0, 100% 0, 100% 88%, 88% 100%, 0 100%)",
          padding: "40px 36px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* 상단 헤더 */}
        <HUDLine
          text={`┌─ HIGH OUTPUT CLUB ──────────────────┐`}
          frame={frame}
          fps={fps}
          startFrame={8}
          fontSize={18}
          color={HOC_BLUE}
        />

        <HUDLine
          text={`  커뮤니티 운영자`}
          frame={frame}
          fps={fps}
          startFrame={16}
          fontSize={28}
          color="#3344FF"
        />
        <HUDLine
          text={`  데스커 라운지 홍대`}
          frame={frame}
          fps={fps}
          startFrame={22}
          fontSize={22}
          color={GRAY_SUB}
        />

        {/* 구분선 */}
        <div
          style={{
            overflow: "hidden",
            opacity: Math.max(0, dividerGrow),
          }}
        >
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 16,
              color: "rgba(0,0,200,0.5)",
              whiteSpace: "pre",
            }}
          >
            {"  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"}
          </div>
        </div>

        <HUDLine
          text={`  최고의 커뮤니티를`}
          frame={frame}
          fps={fps}
          startFrame={36}
          fontSize={28}
          color="#1122EE"
        />
        <HUDLine
          text={`  운영해주셔서`}
          frame={frame}
          fps={fps}
          startFrame={44}
          fontSize={28}
          color="#1122EE"
        />
        <HUDLine
          text={`  진심으로 감사합니다 🙏`}
          frame={frame}
          fps={fps}
          startFrame={52}
          fontSize={28}
          color={HOC_BLUE}
        />

        {/* 구분선 2 */}
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 16,
            color: "rgba(0,0,200,0.4)",
            opacity: interpolate(frame, [55, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            whiteSpace: "pre",
          }}
        >
          {"  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"}
        </div>

        {/* 바 게이지 */}
        <HUDLine
          text=""
          frame={frame}
          fps={fps}
          startFrame={58}
          fontSize={20}
          color="#3344FF"
          isBar
          barProgress={barProgress}
        />

        <HUDLine
          text={`└──────────────────────────────────────┘`}
          frame={frame}
          fps={fps}
          startFrame={68}
          fontSize={18}
          color={HOC_BLUE}
        />
      </div>

      {/* 오른쪽 HOC 로고 + 링들 — 600px, 세로 중앙 */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: 240,
          transform: `translate(${logoX}px, ${floatY}px)`,
          opacity: logoOpacity,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 600,
          height: 600,
        }}
      >
        {/* 배경 회전 링들 */}
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          viewBox="0 0 600 600"
        >
          <RotatingRing cx={300} cy={300} r={240} strokeDasharray="12 18" speed={0.5} frame={frame} opacity={ringOpacity} />
          <RotatingRing cx={300} cy={300} r={275} strokeDasharray="6 26" speed={-0.3} frame={frame} opacity={ringOpacity * 0.6} />
          <RotatingRing cx={300} cy={300} r={200} strokeDasharray="8 16" speed={0.2} frame={frame} opacity={ringOpacity * 0.4} />
        </svg>

        {/* HOC 로고 이미지 */}
        <div
          style={{
            position: "relative",
            width: 460,
            height: 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            filter: isGlitch
              ? `hue-rotate(${glitchHue}deg) drop-shadow(0 0 30px rgba(0,0,200,0.5))`
              : "drop-shadow(0 0 24px rgba(0,0,200,0.35))",
            transform: `skewX(${glitchSkew}deg)`,
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("high_output_club_logo.png")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 파티클 데이터 ────────────────────────────────────────────────────────────
interface Particle {
  x: number;
  y: number;
  size: number;
  delay: number;
  vx: number;
  vy: number;
  shape: "triangle" | "hexagon";
  opacity: number;
}

function buildParticles(): Particle[] {
  return Array.from({ length: 14 }, (_, i) => ({
    x: random(`ptx-${i}`) * W,
    y: -60 + random(`pty-${i}`) * 200,
    size: 12 + random(`pts-${i}`) * 20,
    delay: random(`ptd-${i}`) * 40,
    vx: (random(`pvx-${i}`) - 0.5) * 1.2,
    vy: 1.0 + random(`pvy-${i}`) * 1.5,
    shape: random(`psh-${i}`) > 0.5 ? "triangle" : "hexagon",
    opacity: 0.3 + random(`pop-${i}`) * 0.3,
  }));
}

// ─── 매트릭스 데이터 스트림 ───────────────────────────────────────────────────
const STREAM_CHARS =
  "アイウエオカキクケコABCDEFG가나다라마바사01234ランダム지식데이터HOC";

function buildStreams() {
  return Array.from({ length: 7 }, (_, i) => ({
    x: 1400 + i * 72,
    charCount: 20 + Math.floor(random(`sc-${i}`) * 15),
    speed: 0.6 + random(`ss-${i}`) * 0.8,
    delay: random(`sd-${i}`) * 30,
    opacity: 0.5 + random(`sop-${i}`) * 0.4,
    seed: i,
  }));
}

// ─── Scene 3: 클라이맥스 (로컬 frame 0~60) ───────────────────────────────────
const Scene3Climax: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const particles = useMemo(buildParticles, []);
  const streams = useMemo(buildStreams, []);

  // 스캐너 라인 x
  const scanX = interpolate(frame, [0, 55], [0, W], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 코너 브래킷 scale (1.5 → 1.0, spring snappy)
  const bracketScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 20, stiffness: 200 },
  });
  const bracketS = interpolate(Math.max(0, bracketScale), [0, 1], [1.5, 1.0]);
  const bracketOpacity = interpolate(frame, [5, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // HOC 텍스트 대형 페이드인
  const textOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const displayTextScale = interpolate(Math.max(0, textScale), [0, 1], [0.85, 1]);

  return (
    <AbsoluteFill>
      {/* 매트릭스 데이터 스트림 */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
        viewBox={`0 0 ${W} ${H}`}
      >
        {streams.map((stream, si) => {
          const streamFrame = Math.max(0, frame - stream.delay);
          return Array.from({ length: stream.charCount }, (_, ci) => {
            const charIdx = Math.floor(
              (streamFrame * stream.speed + ci * 28 + random(`schar-${si}-${ci}`) * 100) %
                STREAM_CHARS.length
            );
            const fy = (streamFrame * stream.speed * 14 + ci * 32) % (H + 60) - 30;
            const charOpacity = interpolate(
              streamFrame,
              [stream.delay, stream.delay + 20],
              [0, stream.opacity ?? 0.5],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ) * (0.5 + random(`sop-${si}-${ci}`) * 0.5);
            return (
              <text
                key={`${si}-${ci}`}
                x={stream.x}
                y={Math.max(0, fy)}
                fontSize={14}
                fill={HOC_BLUE_STREAM}
                fontFamily={MONO_FONT}
                opacity={charOpacity}
                textAnchor="middle"
              >
                {STREAM_CHARS[charIdx % STREAM_CHARS.length]}
              </text>
            );
          });
        })}

        {/* 파티클 */}
        {particles.map((p, i) => {
          const elapsed = Math.max(0, frame - p.delay);
          const px = p.x + p.vx * elapsed;
          const py = p.y + p.vy * elapsed;
          const wiggle = Math.sin(elapsed * 0.15 + i) * 8;
          const pOpacity = interpolate(frame, [p.delay, p.delay + 15], [0, p.opacity], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          if (p.shape === "triangle") {
            const cx = px + wiggle;
            const cy = py;
            const s = p.size;
            const pts = `${cx},${cy - s} ${cx - s * 0.866},${cy + s * 0.5} ${cx + s * 0.866},${cy + s * 0.5}`;
            return (
              <polygon
                key={i}
                points={pts}
                fill={HOC_BLUE_PARTICLE}
                opacity={pOpacity}
              />
            );
          } else {
            // 육각형
            const cx = px + wiggle;
            const cy = py;
            const s = p.size;
            const hex = Array.from({ length: 6 }, (_, k) => {
              const angle = (k * 60 - 30) * (Math.PI / 180);
              return `${cx + s * Math.cos(angle)},${cy + s * Math.sin(angle)}`;
            }).join(" ");
            return (
              <polygon
                key={i}
                points={hex}
                fill="none"
                stroke={HOC_BLUE_PARTICLE}
                strokeWidth="1.5"
                opacity={pOpacity}
              />
            );
          }
        })}
      </svg>

      {/* 수직 스캐너 라인 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: scanX,
          width: 2,
          background: HOC_BLUE_SCAN,
          boxShadow: `0 0 18px 6px rgba(0,0,255,0.25)`,
        }}
      />

      {/* 코너 브래킷 — 4 모서리 */}
      {[
        { top: 40, left: 40, origin: "top left", rotate: 0 },
        { top: 40, right: 40, origin: "top right", rotate: 90 },
        { bottom: 40, left: 40, origin: "bottom left", rotate: -90 },
        { bottom: 40, right: 40, origin: "bottom right", rotate: 180 },
      ].map((corner, ci) => (
        <div
          key={ci}
          style={{
            position: "absolute",
            ...("top" in corner ? { top: corner.top } : {}),
            ...("bottom" in corner ? { bottom: corner.bottom } : {}),
            ...("left" in corner ? { left: corner.left } : {}),
            ...("right" in corner ? { right: corner.right } : {}),
            opacity: bracketOpacity,
            transformOrigin: corner.origin,
            transform: `scale(${bracketS}) rotate(${corner.rotate}deg)`,
          }}
        >
          <svg width={60} height={60} viewBox="0 0 60 60">
            <path
              d="M0 50 L0 0 L50 0"
              fill="none"
              stroke={HOC_BLUE}
              strokeWidth="3"
              strokeLinecap="square"
            />
          </svg>
        </div>
      ))}

      {/* 중앙 클라이맥스 텍스트 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: textOpacity,
          transform: `scale(${displayTextScale})`,
        }}
      >
        <div
          style={{
            fontFamily: "'Pretendard', 'Impact', sans-serif",
            fontWeight: 900,
            fontSize: 96,
            color: HOC_BLUE,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            textAlign: "center",
            textShadow: `0 0 60px rgba(0,0,200,0.2), 0 4px 20px rgba(0,0,150,0.15)`,
          }}
        >
          감사합니다
        </div>
        <div
          style={{
            marginTop: 28,
            fontFamily: MONO_FONT,
            fontSize: 24,
            color: HOC_BLUE,
            letterSpacing: "0.22em",
            opacity: 0.7,
          }}
        >
          HIGH OUTPUT CLUB
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 메인 컴포넌트 ───────────────────────────────────────────────────────────
export const HighOutputClubThanksVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <style>{fontStyle}</style>

      {/* 배경 (전체) */}
      <Background />

      {/* Scene 1: 메인 텍스트 팝인 (0~45f, premount 포함) */}
      <Sequence from={0} durationInFrames={45} premountFor={30}>
        <Scene1TextPopIn />
      </Sequence>

      {/* Scene 2: HUD 패널 + 로고 (40~125f) */}
      <Sequence from={40} durationInFrames={85} premountFor={30}>
        <Scene2HUD />
      </Sequence>

      {/* Scene 3: 클라이맥스 (120~180f) */}
      <Sequence from={120} durationInFrames={60} premountFor={30}>
        <Scene3Climax />
      </Sequence>
    </AbsoluteFill>
  );
};

import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from "remotion";

// ─── 디자인 토큰 ────────────────────────────────────────────
const C = {
  bg: "#0A0A0A",
  surface: "#141414",
  green: "#76B900", // NVIDIA 그린
  white: "#F0F0F0",
  muted: "#666",
  red: "#FF4444",
  yellow: "#FFD700",
  blue: "#4FC3F7",
};

const FONT_STACK = "'Helvetica Neue', Arial, sans-serif";

// ─── 헬퍼 ──────────────────────────────────────────────────
function useFadeIn(frame: number, fps: number, delay = 0, duration = 15) {
  return interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function useSlideUp(
  frame: number,
  fps: number,
  delay = 0,
  config = { damping: 18, stiffness: 120 }
) {
  const s = spring({ frame: frame - delay, fps, config });
  const y = interpolate(s, [0, 1], [60, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);
  return { y, opacity };
}

// ─── 씬 1: Hook ─────────────────────────────────────────────
// 0~90f (0~3s) — 충격 통계
function SceneHook() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelSlide = useSlideUp(frame, fps, 5);
  const numFade = useFadeIn(frame, fps, 20, 20);
  const subFade = useFadeIn(frame, fps, 40, 20);

  const pct = interpolate(frame, [20, 70], [0, 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center" }}>
      {/* 배경 노이즈 */}
      <svg style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.04 }}>
        <filter id="n1">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n1)" />
      </svg>

      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* 레이블 */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 22,
            letterSpacing: 6,
            color: C.green,
            textTransform: "uppercase",
            fontWeight: 700,
            marginBottom: 24,
            transform: `translateY(${labelSlide.y}px)`,
            opacity: labelSlide.opacity,
          }}
        >
          AI 칩 시장 점유율
        </div>

        {/* 거대한 숫자 */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 180,
            fontWeight: 900,
            color: C.green,
            lineHeight: 1,
            opacity: numFade,
          }}
        >
          {Math.round(pct)}%
        </div>

        {/* 설명 */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 28,
            color: C.white,
            marginTop: 16,
            opacity: subFade,
            fontWeight: 400,
          }}
        >
          단 한 회사가 AI 칩 시장을 장악했다
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── 씬 2: 회사 소개 ─────────────────────────────────────────
// 90~210f (3~7s)
function SceneIntro() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSlide = useSlideUp(frame, fps, 5, { damping: 14, stiffness: 100 });
  const year1 = useFadeIn(frame, fps, 20, 15);
  const year2 = useFadeIn(frame, fps, 35, 15);
  const year3 = useFadeIn(frame, fps, 50, 15);

  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center" }}>
      <svg style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.04 }}>
        <filter id="n2">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n2)" />
      </svg>

      <div style={{ textAlign: "center", zIndex: 1 }}>
        {/* NVIDIA 로고 텍스트 */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 96,
            fontWeight: 900,
            color: C.green,
            letterSpacing: -2,
            transform: `translateY(${logoSlide.y}px)`,
            opacity: logoSlide.opacity,
          }}
        >
          NVIDIA
        </div>

        {/* 타임라인 */}
        <div
          style={{
            display: "flex",
            gap: 80,
            marginTop: 60,
            justifyContent: "center",
          }}
        >
          {[
            { year: "1993", label: "설립", color: C.muted, opacity: year1 },
            { year: "2006", label: "CUDA 발명", color: C.blue, opacity: year2 },
            { year: "2023", label: "AI 독점", color: C.green, opacity: year3 },
          ].map(({ year, label, color, opacity }) => (
            <div key={year} style={{ opacity, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONT_STACK,
                  fontSize: 42,
                  fontWeight: 700,
                  color,
                }}
              >
                {year}
              </div>
              <div
                style={{
                  fontFamily: FONT_STACK,
                  fontSize: 18,
                  color: C.muted,
                  marginTop: 8,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* 연결선 */}
        <div
          style={{
            position: "absolute",
            top: "calc(50% + 38px)",
            left: "50%",
            transform: "translate(-50%, 0)",
            width: 400,
            height: 2,
            background: `linear-gradient(90deg, ${C.muted}, ${C.blue}, ${C.green})`,
            opacity: interpolate(frame, [15, 45], [0, 0.4], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      </div>
    </AbsoluteFill>
  );
}

// ─── 씬 3: 파이차트 ──────────────────────────────────────────
// 210~420f (7~14s)
function ScenePieChart() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSlide = useSlideUp(frame, fps, 5);

  const progress = interpolate(frame, [20, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const nvidiaShare = 80;
  const amdShare = 12;
  const otherShare = 8;

  // SVG 파이차트
  const r = 160;
  const cx = 300;
  const cy = 200;
  const circumference = 2 * Math.PI * r;

  function slice(startPct: number, pct: number, color: string, animated = true) {
    const actualPct = animated ? Math.min(pct, pct * progress) : pct;
    const startAngle = (startPct / 100) * 360 - 90;
    const endAngle = ((startPct + actualPct) / 100) * 360 - 90;
    const start = polarToCartesian(cx, cy, r, startAngle);
    const end = polarToCartesian(cx, cy, r, endAngle);
    const largeArc = actualPct > 50 ? 1 : 0;
    return (
      <path
        d={`M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`}
        fill={color}
      />
    );
  }

  function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
    const rad = (angle * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  const legendFade = [
    useFadeIn(frame, fps, 30, 15),
    useFadeIn(frame, fps, 45, 15),
    useFadeIn(frame, fps, 60, 15),
  ];

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.04 }}>
        <filter id="n3">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n3)" />
      </svg>

      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 80,
          fontFamily: FONT_STACK,
          fontSize: 36,
          fontWeight: 700,
          color: C.white,
          transform: `translateY(${titleSlide.y}px)`,
          opacity: titleSlide.opacity,
        }}
      >
        AI 가속 칩 시장 점유율 (2024)
      </div>

      {/* 파이차트 */}
      <div style={{ position: "absolute", left: 80, top: 120 }}>
        <svg width={600} height={400}>
          {slice(0, nvidiaShare * progress, C.green)}
          {slice(nvidiaShare, amdShare * progress, C.blue)}
          {slice(nvidiaShare + amdShare, otherShare * progress, C.muted)}
          {/* 중앙 원 (도넛 효과) */}
          <circle cx={cx} cy={cy} r={70} fill={C.bg} />
          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill={C.green}
            fontSize={32}
            fontWeight={700}
            fontFamily={FONT_STACK}
          >
            {Math.round(nvidiaShare * progress)}%
          </text>
          <text
            x={cx}
            y={cy + 22}
            textAnchor="middle"
            fill={C.muted}
            fontSize={14}
            fontFamily={FONT_STACK}
          >
            NVIDIA
          </text>
        </svg>
      </div>

      {/* 레전드 */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {[
          { color: C.green, label: "NVIDIA", pct: "80%", opacity: legendFade[0] },
          { color: C.blue, label: "AMD", pct: "12%", opacity: legendFade[1] },
          { color: C.muted, label: "기타", pct: "8%", opacity: legendFade[2] },
        ].map(({ color, label, pct, opacity }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 16, opacity }}>
            <div style={{ width: 20, height: 20, borderRadius: 4, background: color }} />
            <div>
              <div style={{ fontFamily: FONT_STACK, fontSize: 22, color: C.white, fontWeight: 600 }}>
                {label}
              </div>
              <div style={{ fontFamily: FONT_STACK, fontSize: 32, color, fontWeight: 700 }}>
                {pct}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
}

// ─── 씬 4: 매출 폭발 바차트 ──────────────────────────────────
// 420~660f (14~22s)
function SceneRevenue() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSlide = useSlideUp(frame, fps, 5);

  const data = [
    { year: "2020", revenue: 10.9, color: C.muted },
    { year: "2021", revenue: 16.7, color: C.muted },
    { year: "2022", revenue: 26.9, color: C.muted },
    { year: "2023", revenue: 44.9, color: C.blue },
    { year: "2024", revenue: 130.5, color: C.green },
  ];

  const maxRevenue = 130.5;
  const chartH = 280;

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.04 }}>
        <filter id="n4">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n4)" />
      </svg>

      <div
        style={{
          position: "absolute",
          top: 60,
          left: 80,
          fontFamily: FONT_STACK,
          fontSize: 36,
          fontWeight: 700,
          color: C.white,
          transform: `translateY(${titleSlide.y}px)`,
          opacity: titleSlide.opacity,
        }}
      >
        NVIDIA 연간 매출 (단위: 억 달러)
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 80,
          right: 80,
          display: "flex",
          alignItems: "flex-end",
          gap: 32,
          height: chartH + 60,
        }}
      >
        {data.map(({ year, revenue, color }, i) => {
          const delay = 15 + i * 12;
          const barProgress = interpolate(frame, [delay, delay + 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const barH = (revenue / maxRevenue) * chartH * barProgress;
          const labelFade = useFadeIn(frame, fps, delay + 35, 10);

          return (
            <div
              key={year}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              {/* 숫자 레이블 */}
              <div
                style={{
                  fontFamily: FONT_STACK,
                  fontSize: year === "2024" ? 22 : 16,
                  fontWeight: 700,
                  color,
                  opacity: labelFade,
                  marginBottom: 4,
                }}
              >
                ${revenue}B
              </div>

              {/* 막대 */}
              <div
                style={{
                  width: "100%",
                  height: barH,
                  background: year === "2024"
                    ? `linear-gradient(180deg, ${C.green} 0%, #4a7800 100%)`
                    : color,
                  borderRadius: "6px 6px 0 0",
                  boxShadow: year === "2024" ? `0 0 30px ${C.green}66` : "none",
                }}
              />

              {/* 연도 레이블 */}
              <div
                style={{
                  fontFamily: FONT_STACK,
                  fontSize: 16,
                  color: C.muted,
                  marginTop: 8,
                }}
              >
                {year}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

// ─── 씬 5: CUDA 설명 ─────────────────────────────────────────
// 660~870f (22~29s)
function SceneCuda() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSlide = useSlideUp(frame, fps, 5);

  const items = [
    { icon: "🎮", text: "2006: 게임 GPU용 CUDA 출시", delay: 15 },
    { icon: "🔬", text: "2012: AlexNet이 CUDA로 AI 혁명 시작", delay: 30 },
    { icon: "🔒", text: "개발자 수백만 명이 CUDA에 종속", delay: 45 },
    { icon: "🏆", text: "결과: 경쟁사는 진입 자체가 불가능", delay: 60 },
  ];

  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center" }}>
      <svg style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.04 }}>
        <filter id="n5">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n5)" />
      </svg>

      <div style={{ zIndex: 1, width: "80%" }}>
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 36,
            fontWeight: 700,
            color: C.white,
            marginBottom: 48,
            transform: `translateY(${titleSlide.y}px)`,
            opacity: titleSlide.opacity,
          }}
        >
          왜 독점이 가능했나? —{" "}
          <span style={{ color: C.green }}>CUDA 생태계</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {items.map(({ icon, text, delay }) => {
            const s = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 120 } });
            const x = interpolate(s, [0, 1], [-80, 0]);
            const opacity = interpolate(s, [0, 1], [0, 1]);

            return (
              <div
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  background: C.surface,
                  borderRadius: 12,
                  padding: "20px 28px",
                  borderLeft: `4px solid ${C.green}`,
                  transform: `translateX(${x}px)`,
                  opacity,
                }}
              >
                <span style={{ fontSize: 32 }}>{icon}</span>
                <span
                  style={{
                    fontFamily: FONT_STACK,
                    fontSize: 22,
                    color: C.white,
                    fontWeight: 500,
                  }}
                >
                  {text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── 씬 6: 결론 ──────────────────────────────────────────────
// 870~1080f (29~36s)
function SceneConclusion() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const question = useSlideUp(frame, fps, 10, { damping: 12, stiffness: 100 });
  const sub1 = useFadeIn(frame, fps, 35, 20);
  const sub2 = useFadeIn(frame, fps, 55, 20);
  const tag = useFadeIn(frame, fps, 75, 20);

  const glowPulse = interpolate(
    Math.sin((frame / 30) * Math.PI),
    [-1, 1],
    [0.4, 1.0]
  );

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, #0d1a00 0%, ${C.bg} 70%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.04 }}>
        <filter id="n6">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n6)" />
      </svg>

      {/* 글로우 원 */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.green}22 0%, transparent 70%)`,
          opacity: glowPulse,
        }}
      />

      <div style={{ textAlign: "center", zIndex: 1, padding: "0 80px" }}>
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 52,
            fontWeight: 900,
            color: C.white,
            lineHeight: 1.2,
            marginBottom: 32,
            transform: `translateY(${question.y}px)`,
            opacity: question.opacity,
          }}
        >
          다음 AI 혁명도{" "}
          <span
            style={{
              color: C.green,
              textShadow: `0 0 40px ${C.green}88`,
            }}
          >
            NVIDIA
          </span>
          가<br />독점할까?
        </div>

        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 22,
            color: C.muted,
            marginBottom: 12,
            opacity: sub1,
          }}
        >
          AMD, Intel, 구글 TPU가 도전 중...
        </div>

        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 22,
            color: C.muted,
            marginBottom: 48,
            opacity: sub2,
          }}
        >
          하지만 CUDA의 벽은 여전히 높다
        </div>

        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 16,
            color: C.green,
            letterSpacing: 3,
            textTransform: "uppercase",
            opacity: tag,
          }}
        >
          #AI #NVIDIA #반도체 #테크
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── 씬 전환 ─────────────────────────────────────────────────
function SceneTransition({ children, startFrame, endFrame }: {
  children: React.ReactNode;
  startFrame: number;
  endFrame: number;
}) {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [endFrame - startFrame - 10, endFrame - startFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ opacity: Math.min(fadeIn, fadeOut), width: "100%", height: "100%" }}>
      {children}
    </div>
  );
}

// ─── 메인 컴포지션 ────────────────────────────────────────────
export function NvidiaVox() {
  const scenes = [
    { start: 0, end: 90, component: <SceneHook /> },
    { start: 90, end: 210, component: <SceneIntro /> },
    { start: 210, end: 420, component: <ScenePieChart /> },
    { start: 420, end: 660, component: <SceneRevenue /> },
    { start: 660, end: 870, component: <SceneCuda /> },
    { start: 870, end: 1080, component: <SceneConclusion /> },
  ];

  return (
    <AbsoluteFill style={{ background: "#0A0A0A" }}>
      {scenes.map(({ start, end, component }, i) => (
        <Sequence key={i} from={start} durationInFrames={end - start} premountFor={30}>
          <SceneTransition startFrame={start} endFrame={end}>
            {component}
          </SceneTransition>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

export const NVIDIA_VOX_DURATION = 1080; // 36초 @ 30fps

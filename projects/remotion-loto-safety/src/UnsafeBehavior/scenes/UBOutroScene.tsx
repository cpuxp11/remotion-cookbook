// ============================================================
// Scene 8: UBOutroScene (600f / 20s)
// Yellow Card + 마무리
// ============================================================
import React from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import {
  SceneWrapper,
  GrainOverlay,
  FadeInText,
  YellowHighlight,
} from "../../LotoSafety/components";
import {
  COLORS,
  TYPE,
  LAYOUT,
  SPRING,
  FONT_FAMILY,
} from "../data";

// ============================================================
// Phase 1: Yellow Card Icon (0~120f)
// ============================================================
const YellowCardIconComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bouncy scale entrance
  const scale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.bouncy,
    })
  );

  // Opacity fade in
  const opacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frame),
      fps,
      config: SPRING.smooth,
    })
  );

  const cardWidth = 200;
  const cardHeight = 280;

  return (
    <div
      style={{
        position: "absolute",
        top: "20%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
      }}
    >
      {/* Card */}
      <div
        style={{
          width: cardWidth,
          height: cardHeight,
          backgroundColor: COLORS.highlight,
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 12px 24px rgba(255, 235, 0, 0.3), 0 4px 8px rgba(0, 0, 0, 0.12)",
        }}
      >
        {/* "Yellow Card" Text */}
        <div
          style={{
            fontSize: TYPE.label.size,
            fontWeight: 700,
            color: COLORS.bgDark,
            textAlign: "center",
          }}
        >
          Yellow Card
        </div>
      </div>
    </div>
  );
};

// ============================================================
// Phase 2: Flow Chart (120~240f)
// ============================================================
const FlowChartComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 120;

  // Arrow animation with strokeDashoffset
  const arrowProgress = interpolate(
    Math.max(0, frame - delay),
    [0, 60],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // Fade in caption
  const captionOpacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frame - delay - 30),
      fps,
      config: SPRING.smooth,
    })
  );

  const arrowDasharray = 80;
  const arrowDashoffset = arrowDasharray * (1 - arrowProgress);

  return (
    <div
      style={{
        position: "absolute",
        top: "45%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        alignItems: "center",
        gap: "24px",
      }}
    >
      {/* "Yellow Card" label */}
      <div
        style={{
          fontSize: TYPE.subtitle.size,
          fontWeight: 600,
          color: COLORS.highlight,
          minWidth: "180px",
        }}
      >
        Yellow Card
      </div>

      {/* Arrow SVG */}
      <svg
        width="120"
        height="60"
        viewBox="0 0 120 60"
        style={{
          overflow: "visible",
        }}
      >
        <line
          x1="0"
          y1="30"
          x2="100"
          y2="30"
          stroke={COLORS.highlight}
          strokeWidth="4"
          strokeDasharray={arrowDasharray}
          strokeDashoffset={arrowDashoffset}
          strokeLinecap="round"
        />
        {/* Arrowhead */}
        <polygon
          points="100,30 85,20 90,30 85,40"
          fill={COLORS.highlight}
          opacity={arrowProgress}
        />
      </svg>

      {/* "Safety Academy 입과" label */}
      <div
        style={{
          fontSize: TYPE.subtitle.size,
          fontWeight: 600,
          color: COLORS.text,
          minWidth: "180px",
        }}
      >
        Safety Academy 입과
      </div>
    </div>
  );
};

// ============================================================
// Phase 2b: Flow Chart Caption (120~240f)
// ============================================================
const FlowChartCaptionComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 120;

  const captionOpacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frame - delay - 30),
      fps,
      config: SPRING.smooth,
    })
  );

  return (
    <div
      style={{
        position: "absolute",
        top: "55%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: captionOpacity,
      }}
    >
      <div
        style={{
          fontSize: TYPE.caption.size,
          color: COLORS.muted,
          fontWeight: 500,
        }}
      >
        연 2회 운영 (상/하반기)
      </div>
    </div>
  );
};

// ============================================================
// Phase 3: Main Slogan (240~420f)
// ============================================================
const MainSloganComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 240;

  // Subtitle entrance
  const subtitleProgress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING.smooth,
  });

  const subtitleOpacity = Math.min(1, subtitleProgress);
  const subtitleTranslate = (1 - subtitleProgress) * 40;

  // Impact text with heavy bouncy scale
  const impactScale = Math.max(
    0,
    spring({
      frame: Math.max(0, frame - (delay + 60)),
      fps,
      config: SPRING.bouncy,
    })
  );

  const impactOpacity = Math.min(1, impactScale);

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center",
        width: "100%",
        maxWidth: "900px",
        paddingLeft: "60px",
        paddingRight: "60px",
      }}
    >
      {/* Subtitle: "징계보다 교육으로" */}
      <div
        style={{
          fontSize: TYPE.subtitle.size,
          fontWeight: 600,
          color: COLORS.text,
          marginBottom: "20px",
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleTranslate}px)`,
        }}
      >
        징계보다 교육으로
      </div>

      {/* Impact: "안전은 습관입니다" */}
      <div
        style={{
          fontSize: TYPE.impact.size,
          fontWeight: 800,
          color: COLORS.text,
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          transform: `scale(${impactScale})`,
          opacity: impactOpacity,
          transformOrigin: "center",
        }}
      >
        안전은{" "}
        <YellowHighlight delay={delay + 80}>
          습관
        </YellowHighlight>
        입니다
      </div>
    </div>
  );
};

// ============================================================
// Phase 4: Fade to Black + Final Messages (420~600f)
// ============================================================
const FinalMessagesComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade in final message at 420f
  const finalDelay = 420;
  const finalOpacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frame - finalDelay),
      fps,
      config: SPRING.smooth,
    })
  );

  // Fade in credit at 480f
  const creditDelay = 480;
  const creditOpacity = Math.min(
    1,
    spring({
      frame: Math.max(0, frame - creditDelay),
      fps,
      config: SPRING.smooth,
    })
  );

  // Fade out everything at ~570f
  const fadeOutStart = 570;
  const fadeOutOpacity = interpolate(
    frame,
    [fadeOutStart, 600],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        top: "60%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center",
        width: "100%",
        maxWidth: "800px",
        paddingLeft: "60px",
        paddingRight: "60px",
        opacity: fadeOutOpacity,
      }}
    >
      {/* Final message */}
      <div
        style={{
          fontSize: TYPE.body.size,
          fontWeight: 500,
          color: COLORS.text,
          marginBottom: "40px",
          opacity: finalOpacity,
        }}
      >
        오늘부터 12가지를 기억합시다
      </div>

      {/* Credit */}
      <div
        style={{
          fontSize: TYPE.caption.size,
          fontWeight: 500,
          color: COLORS.muted,
          opacity: creditOpacity,
        }}
      >
        한솔제지 / 환경사업안전팀
      </div>
    </div>
  );
};

// ============================================================
// Background Transition (420~600f)
// ============================================================
const BackgroundTransitionComponent: React.FC = () => {
  const frame = useCurrentFrame();

  // Transition from COLORS.bg to COLORS.bgDark starting at frame 420
  const transitionStart = 420;
  const bgColor = interpolate(
    frame,
    [transitionStart, 600],
    [
      parseInt(COLORS.bg.slice(1), 16),
      parseInt(COLORS.bgDark.slice(1), 16),
    ],
    { extrapolateRight: "clamp" }
  );

  // Convert interpolated number back to hex color (simple approximation)
  const transitionProgress = Math.max(
    0,
    Math.min(1, (frame - transitionStart) / (600 - transitionStart))
  );

  // Blend between light and dark
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: transitionProgress > 0.5 ? COLORS.bgDark : COLORS.bg,
        opacity: transitionProgress,
        zIndex: -1,
      }}
    />
  );
};

// ============================================================
// Main Scene Component
// ============================================================
export const UBOutroScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Determine background based on frame progress
  const transitionStart = 420;
  const bgProgress = Math.max(0, Math.min(1, (frame - transitionStart) / 180));
  const bgColor = bgProgress > 0.5 ? COLORS.bgDark : COLORS.bg;

  return (
    <SceneWrapper bg={bgColor}>
      {/* Yellow Card Icon (0~120f) */}
      <YellowCardIconComponent />

      {/* Flow Chart (120~240f) */}
      {frame >= 120 && frame < 240 && (
        <>
          <FlowChartComponent />
          <FlowChartCaptionComponent />
        </>
      )}

      {/* Main Slogan (240~420f) */}
      {frame >= 240 && (
        <MainSloganComponent />
      )}

      {/* Final Messages (420~600f) */}
      {frame >= 420 && (
        <FinalMessagesComponent />
      )}

      {/* Grain Overlay */}
      <GrainOverlay opacity={0.1} />
    </SceneWrapper>
  );
};

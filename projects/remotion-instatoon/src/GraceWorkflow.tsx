import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
  staticFile,
  Easing,
} from 'remotion';

/**
 * GraceWorkflow - Opacity Fade-in Animation (CORRECTED)
 *
 * Based on frame-by-frame analysis of Grace Leung's video.
 *
 * CORRECTED Analysis (2026-02-09):
 * - Previous assumption was WRONG: assumed spring/scale animation
 * - Actual animation: OPACITY FADE-IN (icons appear and stay in place)
 *
 * Measured Parameters:
 * - Icon first appears: frame 15 (0.50s)
 * - Fade duration: ~6 frames (0.2s)
 * - Easing pattern: ease-out (fast start, slow finish)
 *
 * Opacity data (saturation as proxy):
 *   frame 15: 63% → frame 19: 99%
 *
 * Applied Formula:
 *   opacity(t) = interpolate(t, [0, duration], [0, 1], easing: ease-out-cubic)
 */

/**
 * CORRECTED Animation Analysis (2026-02-09)
 *
 * Previous analysis was WRONG:
 * - Assumed spring/scale animation
 * - Actually it's opacity fade-in
 *
 * Correct measurements from opacity analysis:
 * - Icon first appears: frame 15 (0.50s)
 * - Fade duration: ~5-6 frames (0.17-0.2s)
 * - Pattern: ease-out (fast start, slow finish)
 *
 * Opacity data:
 *   frame 15: 63% → frame 19: 99%
 */
const FADE_DURATION_FRAMES = 6;  // ~0.2s at 30fps


// Icon Components - CORRECTED: use opacity instead of scale
const ChatbotIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    }}
  >
    <Img
      src={staticFile('assets/chatbot_hq.png')}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </div>
);

const CoworkIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    }}
  >
    <Img
      src={staticFile('assets/cowork_hq.png')}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </div>
);

const CodeIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      width: 80,
      height: 70,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
    }}
  >
    <Img
      src={staticFile('assets/code_hq.png')}
      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
    />
  </div>
);

const PlusSign: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      fontSize: 32,
      fontWeight: 300,
      color: '#374151',
      opacity,
      margin: '0 20px',
    }}
  >
    +
  </div>
);

const Label: React.FC<{ text: string; opacity: number; translateY: number }> = ({
  text,
  opacity,
  translateY,
}) => (
  <div
    style={{
      backgroundColor: '#6366f1',
      color: 'white',
      padding: '6px 16px',
      borderRadius: 4,
      fontSize: 16,
      fontWeight: 600,
      opacity,
      transform: `translateY(${translateY}px)`,
      marginTop: 12,
    }}
  >
    {text}
  </div>
);

// Hand-drawn circle (SVG path animation)
const HandDrawnCircle: React.FC<{ progress: number }> = ({ progress }) => {
  const pathLength = 600;
  const dashOffset = pathLength * (1 - progress);

  return (
    <svg
      width="500"
      height="200"
      viewBox="0 0 500 200"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }}
    >
      <ellipse
        cx="250"
        cy="100"
        rx="220"
        ry="70"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
        style={{ filter: 'url(#roughen)' }}
      />
      <ellipse
        cx="250"
        cy="100"
        rx="225"
        ry="75"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset * 1.1}
        transform="rotate(-2, 250, 100)"
      />
      <defs>
        <filter id="roughen">
          <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" />
          <feDisplacementMap in="SourceGraphic" scale="2" />
        </filter>
      </defs>
    </svg>
  );
};

// Title banner
const TitleBanner: React.FC<{ scale: number; opacity: number }> = ({
  scale,
  opacity,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 60,
      left: '50%',
      transform: `translateX(-50%) scale(${scale}) rotate(-2deg)`,
      backgroundColor: '#fee2e2',
      padding: '8px 20px',
      borderRadius: 4,
      opacity,
    }}
  >
    <span
      style={{
        fontSize: 18,
        fontWeight: 600,
        color: '#1a1a1a',
        fontStyle: 'italic',
        fontFamily: 'Comic Sans MS, cursive',
      }}
    >
      Marketing Workflow System
    </span>
  </div>
);

// Main Composition
export const GraceWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /**
   * Timing (measured from frame analysis):
   * - Chatbot appears at frame 17 in extracted clip
   * - Using relative timing with measured intervals
   */
  const CHATBOT_START = 17;                   // Measured: frame 17
  const COWORK_START = CHATBOT_START + 45;    // ~1.5s gap
  const CODE_START = COWORK_START + 35;       // ~1.2s gap
  const CIRCLE_START = CODE_START + 25;       // ~0.8s gap
  const TITLE_START = CIRCLE_START + 30;      // ~1.0s gap

  /**
   * CORRECTED: Icon animations use opacity fade-in, not spring scale
   * Measured: 6 frames (~0.2s), ease-out pattern
   */

  // Chatbot animation (opacity fade-in)
  const chatbotOpacity = interpolate(
    frame,
    [CHATBOT_START, CHATBOT_START + FADE_DURATION_FRAMES],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const chatbotLabelOpacity = interpolate(
    frame,
    [CHATBOT_START + 10, CHATBOT_START + 16],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  // Plus 1 animation
  const plus1Opacity = interpolate(
    frame,
    [COWORK_START - 10, COWORK_START - 4],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // Cowork animation (opacity fade-in)
  const coworkOpacity = interpolate(
    frame,
    [COWORK_START, COWORK_START + FADE_DURATION_FRAMES],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const coworkLabelOpacity = interpolate(
    frame,
    [COWORK_START + 10, COWORK_START + 16],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  // Plus 2 animation
  const plus2Opacity = interpolate(
    frame,
    [CODE_START - 10, CODE_START - 4],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // Code animation (opacity fade-in)
  const codeOpacity = interpolate(
    frame,
    [CODE_START, CODE_START + FADE_DURATION_FRAMES],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const codeLabelOpacity = interpolate(
    frame,
    [CODE_START + 10, CODE_START + 16],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  // Circle drawing animation
  const circleProgress = interpolate(
    frame,
    [CIRCLE_START, CIRCLE_START + 20],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );

  // Title banner animation
  const titleScale = spring({
    frame: frame - TITLE_START,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.6 },
  });

  const titleOpacity = interpolate(
    frame,
    [TITLE_START, TITLE_START + 10],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#f5f5f4',
        backgroundImage:
          'radial-gradient(circle, #d4d4d4 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Hand-drawn circle */}
      {frame >= CIRCLE_START && <HandDrawnCircle progress={circleProgress} />}

      {/* Title banner */}
      {frame >= TITLE_START && (
        <TitleBanner scale={titleScale} opacity={titleOpacity} />
      )}

      {/* Icons container */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Chatbot - CORRECTED: opacity fade-in */}
        {frame >= CHATBOT_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ChatbotIcon opacity={chatbotOpacity} />
            <Label text="Chatbot" opacity={chatbotLabelOpacity} translateY={10 * (1 - chatbotLabelOpacity)} />
          </div>
        )}

        {/* Plus 1 */}
        {frame >= COWORK_START - 10 && <PlusSign opacity={plus1Opacity} />}

        {/* Cowork - CORRECTED: opacity fade-in */}
        {frame >= COWORK_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CoworkIcon opacity={coworkOpacity} />
            <Label text="Cowork" opacity={coworkLabelOpacity} translateY={10 * (1 - coworkLabelOpacity)} />
          </div>
        )}

        {/* Plus 2 */}
        {frame >= CODE_START - 10 && <PlusSign opacity={plus2Opacity} />}

        {/* Code - CORRECTED: opacity fade-in */}
        {frame >= CODE_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CodeIcon opacity={codeOpacity} />
            <Label text="Code" opacity={codeLabelOpacity} translateY={10 * (1 - codeLabelOpacity)} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Duration calculation:
 * TITLE_START = 17 + 45 + 35 + 25 + 30 = 152
 * + buffer for title animation = 40
 * Total = 192 frames (~6.4s at 30fps)
 */
export const GRACE_WORKFLOW_DURATION = 192;

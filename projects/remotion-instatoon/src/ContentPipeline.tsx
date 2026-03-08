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
 * ContentPipeline - "AI Content Creation Pipeline"
 *
 * Different title/theme variation of the workflow animation.
 * Uses opacity fade-in animation (corrected approach).
 */

const FADE_DURATION_FRAMES = 6;

// Icon Components
const IdeaIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: '50%',
      backgroundColor: '#fbbf24',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    }}
  >
    <span style={{ fontSize: 36 }}>💡</span>
  </div>
);

const AIIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: 12,
      backgroundColor: '#8b5cf6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    }}
  >
    <span style={{ fontSize: 36 }}>🤖</span>
  </div>
);

const ContentIcon: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: 12,
      backgroundColor: '#10b981',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    }}
  >
    <span style={{ fontSize: 36 }}>📝</span>
  </div>
);

const Arrow: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      fontSize: 28,
      fontWeight: 300,
      color: '#6b7280',
      opacity,
      margin: '0 16px',
    }}
  >
    →
  </div>
);

const Label: React.FC<{ text: string; opacity: number; translateY: number }> = ({
  text,
  opacity,
  translateY,
}) => (
  <div
    style={{
      backgroundColor: '#1f2937',
      color: 'white',
      padding: '6px 14px',
      borderRadius: 6,
      fontSize: 14,
      fontWeight: 600,
      opacity,
      transform: `translateY(${translateY}px)`,
      marginTop: 12,
    }}
  >
    {text}
  </div>
);

// Hand-drawn underline
const HandDrawnUnderline: React.FC<{ progress: number }> = ({ progress }) => {
  const pathLength = 500;
  const dashOffset = pathLength * (1 - progress);

  return (
    <svg
      width="460"
      height="30"
      viewBox="0 0 460 30"
      style={{
        position: 'absolute',
        bottom: -5,
        left: '50%',
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
      }}
    >
      <path
        d="M10,20 Q115,5 230,18 T450,15"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
      />
      <path
        d="M15,22 Q120,8 235,20 T445,17"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset * 1.1}
        opacity={0.5}
      />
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
      top: 50,
      left: '50%',
      transform: `translateX(-50%) scale(${scale})`,
      opacity,
    }}
  >
    <div
      style={{
        backgroundColor: '#dbeafe',
        padding: '10px 24px',
        borderRadius: 8,
        border: '2px solid #3b82f6',
      }}
    >
      <span
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: '#1e40af',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        AI Content Creation Pipeline
      </span>
    </div>
  </div>
);

// Main Composition
export const ContentPipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing
  const IDEA_START = 15;
  const AI_START = IDEA_START + 40;
  const CONTENT_START = AI_START + 40;
  const UNDERLINE_START = CONTENT_START + 30;
  const TITLE_START = UNDERLINE_START + 25;

  // Idea animation
  const ideaOpacity = interpolate(
    frame,
    [IDEA_START, IDEA_START + FADE_DURATION_FRAMES],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const ideaLabelOpacity = interpolate(
    frame,
    [IDEA_START + 8, IDEA_START + 14],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  // Arrow 1
  const arrow1Opacity = interpolate(
    frame,
    [AI_START - 12, AI_START - 6],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // AI animation
  const aiOpacity = interpolate(
    frame,
    [AI_START, AI_START + FADE_DURATION_FRAMES],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const aiLabelOpacity = interpolate(
    frame,
    [AI_START + 8, AI_START + 14],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  // Arrow 2
  const arrow2Opacity = interpolate(
    frame,
    [CONTENT_START - 12, CONTENT_START - 6],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // Content animation
  const contentOpacity = interpolate(
    frame,
    [CONTENT_START, CONTENT_START + FADE_DURATION_FRAMES],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  const contentLabelOpacity = interpolate(
    frame,
    [CONTENT_START + 8, CONTENT_START + 14],
    [0, 1],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );

  // Underline animation
  const underlineProgress = interpolate(
    frame,
    [UNDERLINE_START, UNDERLINE_START + 18],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // Title animation
  const titleScale = spring({
    frame: frame - TITLE_START,
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.6 },
  });

  const titleOpacity = interpolate(
    frame,
    [TITLE_START, TITLE_START + 8],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#fafafa',
        backgroundImage:
          'linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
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
        {/* Hand-drawn underline */}
        {frame >= UNDERLINE_START && (
          <HandDrawnUnderline progress={underlineProgress} />
        )}

        {/* Idea */}
        {frame >= IDEA_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <IdeaIcon opacity={ideaOpacity} />
            <Label text="Idea" opacity={ideaLabelOpacity} translateY={8 * (1 - ideaLabelOpacity)} />
          </div>
        )}

        {/* Arrow 1 */}
        {frame >= AI_START - 12 && <Arrow opacity={arrow1Opacity} />}

        {/* AI */}
        {frame >= AI_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <AIIcon opacity={aiOpacity} />
            <Label text="AI Agent" opacity={aiLabelOpacity} translateY={8 * (1 - aiLabelOpacity)} />
          </div>
        )}

        {/* Arrow 2 */}
        {frame >= CONTENT_START - 12 && <Arrow opacity={arrow2Opacity} />}

        {/* Content */}
        {frame >= CONTENT_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ContentIcon opacity={contentOpacity} />
            <Label text="Content" opacity={contentLabelOpacity} translateY={8 * (1 - contentLabelOpacity)} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Duration: 15+40+40+30+25 = 150 + buffer 30 = 180 frames (~6s at 30fps)
 */
export const CONTENT_PIPELINE_DURATION = 180;

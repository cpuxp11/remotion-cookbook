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

// 아이콘 컴포넌트들
const ChatbotIcon: React.FC<{ scale: number }> = ({ scale }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: '50%',
      // backgroundColor: '#f97316', // Remove background color
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${scale})`,
      overflow: 'hidden', // Mask to circle
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)', // Add slight shadow for depth
    }}
  >
    <Img
      src={staticFile('assets/chatbot_hq.png')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  </div>
);

const CoworkIcon: React.FC<{ scale: number }> = ({ scale }) => (
  <div
    style={{
      width: 80,
      height: 80,
      borderRadius: 12,
      // backgroundColor: '#dc7a6e', // Remove background color
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${scale})`,
      overflow: 'hidden', // Mask to rounded rect
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    }}
  >
    <Img
      src={staticFile('assets/cowork_hq.png')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  </div>
);

const CodeIcon: React.FC<{ scale: number }> = ({ scale }) => (
  <div
    style={{
      width: 80,
      height: 70,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${scale})`,
    }}
  >
    {/* Pixel Ox - using image directly */}
    <Img
      src={staticFile('assets/code_hq.png')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        // Optional: blend mode if background is white
        // mixBlendMode: 'multiply', 
      }}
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

// 손그림 원 (SVG Path Animation)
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
      {/* 불규칙한 타원 - 손그림 느낌 */}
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
        style={{
          filter: 'url(#roughen)',
        }}
      />
      {/* 두 번째 선 (겹침 효과) */}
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

// 상단 배너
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

// 메인 컴포지션
export const MarketingWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이밍 (측정된 간격 기반 - 30fps)
  const CHATBOT_START = 10;                    // 시작
  const COWORK_START = CHATBOT_START + 45;     // +45프레임 (1.5초 후)
  const CODE_START = COWORK_START + 35;        // +35프레임 (1.2초 후)
  const CIRCLE_START = CODE_START + 25;        // +25프레임 (0.8초 후)
  const TITLE_START = CIRCLE_START + 30;       // +30프레임 (1초 후)

  // Chatbot 애니메이션 (더 부드럽게: damping↓, stiffness↓)
  const chatbotScale = spring({
    frame: frame - CHATBOT_START,
    fps,
    config: { damping: 8, stiffness: 80, mass: 0.8 },
  });

  const chatbotLabelOpacity = interpolate(
    frame,
    [CHATBOT_START + 10, CHATBOT_START + 20],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  // Plus 1 애니메이션
  const plus1Opacity = interpolate(
    frame,
    [COWORK_START - 10, COWORK_START],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  // Cowork 애니메이션 (부드럽게 + 약간의 바운스)
  const coworkScale = spring({
    frame: frame - COWORK_START,
    fps,
    config: { damping: 8, stiffness: 80, mass: 0.8 },
  });

  const coworkLabelOpacity = interpolate(
    frame,
    [COWORK_START + 10, COWORK_START + 20],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  // Plus 2 애니메이션
  const plus2Opacity = interpolate(
    frame,
    [CODE_START - 10, CODE_START],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  // Code 애니메이션 (부드럽게)
  const codeScale = spring({
    frame: frame - CODE_START,
    fps,
    config: { damping: 8, stiffness: 80, mass: 0.8 },
  });

  const codeLabelOpacity = interpolate(
    frame,
    [CODE_START + 10, CODE_START + 20],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  // 원 그리기 애니메이션 (20프레임, ease-out으로 자연스럽게)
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

  // 타이틀 배너 애니메이션 (부드럽게)
  const titleScale = spring({
    frame: frame - TITLE_START,
    fps,
    config: { damping: 10, stiffness: 100, mass: 0.6 },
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
      {/* 손그림 원 */}
      {frame >= CIRCLE_START && <HandDrawnCircle progress={circleProgress} />}

      {/* 타이틀 배너 */}
      {frame >= TITLE_START && (
        <TitleBanner scale={titleScale} opacity={titleOpacity} />
      )}

      {/* 아이콘들 컨테이너 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Chatbot */}
        {frame >= CHATBOT_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ChatbotIcon scale={chatbotScale} />
            <Label text="Chatbot" opacity={chatbotLabelOpacity} translateY={10 * (1 - chatbotLabelOpacity)} />
          </div>
        )}

        {/* Plus 1 */}
        {frame >= COWORK_START - 10 && <PlusSign opacity={plus1Opacity} />}

        {/* Cowork */}
        {frame >= COWORK_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CoworkIcon scale={coworkScale} />
            <Label text="Cowork" opacity={coworkLabelOpacity} translateY={10 * (1 - coworkLabelOpacity)} />
          </div>
        )}

        {/* Plus 2 */}
        {frame >= CODE_START - 10 && <PlusSign opacity={plus2Opacity} />}

        {/* Code */}
        {frame >= CODE_START && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CodeIcon scale={codeScale} />
            <Label text="Code" opacity={codeLabelOpacity} translateY={10 * (1 - codeLabelOpacity)} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// Duration 계산: 10+45+35+25+30 = 145 + 여유 35 = 180프레임 (6초)
export const MARKETING_WORKFLOW_DURATION = 180;

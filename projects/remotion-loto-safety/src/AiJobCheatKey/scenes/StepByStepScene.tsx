import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.stepByStep;

// Sub-scene A: steps 1-3 (0-119), B: steps 4-6 (120-239), C: steps 7-8 (240-359)
const SUB_DURATION = 120;

interface StepNodeProps {
  num: number;
  text: string;
  side: 'left' | 'right';
  yPos: number;
  delay: number;
  isLast?: boolean;
}

const StepNode: React.FC<StepNodeProps> = ({ num, text, side, yPos, delay, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: SPRING.snappy,
  });

  const opacity = Math.min(1, enter);
  const scale = 0.6 + 0.4 * enter;
  const circleSize = isLast ? 48 : 32;

  return (
    <div
      style={{
        position: 'absolute',
        top: yPos,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        opacity,
        flexDirection: side === 'left' ? 'row-reverse' : 'row',
      }}
    >
      {/* Circle */}
      <div
        style={{
          width: circleSize,
          height: circleSize,
          borderRadius: circleSize / 2,
          background: COLOR.accent,
          transform: `scale(${scale})`,
          boxShadow: isLast
            ? `0 0 24px ${COLOR.accentGlow}, 0 0 48px ${COLOR.accentGlow}`
            : `0 0 12px ${COLOR.accentGlow}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: FONT.kr,
            fontSize: isLast ? 28 : 18,
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          {num}
        </span>
      </div>

      {/* Text */}
      <span
        style={{
          fontFamily: FONT.kr,
          fontSize: isLast ? TYPE.body.fontSize : TYPE.label.fontSize,
          fontWeight: isLast ? 700 : TYPE.label.fontWeight,
          color: isLast ? COLOR.text : COLOR.textSub,
          textShadow: isLast ? `0 0 20px ${COLOR.accentGlow}` : 'none',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
    </div>
  );
};

interface SubSceneProps {
  steps: Array<{ num: number; text: string }>;
  startIdx: number;
}

const SubScene: React.FC<SubSceneProps> = ({ steps, startIdx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalSteps = steps.length;
  const lineHeight = totalSteps * 120;
  const startY = (1080 - lineHeight) / 2 + 20;

  // Timeline dashed line - evolvePath
  const lineProgress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const linePath = `M 0 0 L 0 ${lineHeight}`;
  const { strokeDasharray, strokeDashoffset } = evolvePath(lineProgress, linePath);

  const isLastSubScene = startIdx + steps.length >= 8;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Vertical dashed timeline at center */}
      <svg
        style={{
          position: 'absolute',
          left: '50%',
          top: startY,
          transform: 'translateX(-1px)',
        }}
        width={2}
        height={lineHeight}
      >
        <path
          d={linePath}
          stroke={COLOR.accent}
          strokeWidth={2}
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          opacity={0.5}
        />
      </svg>

      {/* Step nodes */}
      {steps.map((step, i) => {
        const globalIdx = startIdx + i;
        const side = globalIdx % 2 === 0 ? 'left' : 'right';
        const isLast = isLastSubScene && i === steps.length - 1;
        return (
          <StepNode
            key={globalIdx}
            num={step.num}
            text={step.text}
            side={side}
            yPos={startY + i * 120}
            delay={10 + i * 15}
            isLast={isLast}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const StepByStepScene: React.FC = () => {
  const allSteps = d.steps;

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Sub-scene A: Steps 1-3 */}
      <Sequence from={0} durationInFrames={SUB_DURATION} premountFor={10}>
        <SubScene
          steps={allSteps.slice(0, 3)}
          startIdx={0}
        />
      </Sequence>

      {/* Sub-scene B: Steps 4-6 */}
      <Sequence from={SUB_DURATION} durationInFrames={SUB_DURATION} premountFor={10}>
        <SubScene
          steps={allSteps.slice(3, 6)}
          startIdx={3}
        />
      </Sequence>

      {/* Sub-scene C: Steps 7-8 */}
      <Sequence from={SUB_DURATION * 2} durationInFrames={SUB_DURATION} premountFor={10}>
        <SubScene
          steps={allSteps.slice(6, 8)}
          startIdx={6}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

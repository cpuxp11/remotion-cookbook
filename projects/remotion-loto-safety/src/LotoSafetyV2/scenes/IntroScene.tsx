import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { Badge } from '../components/Badge';
import { BlurFadeText } from '../components/TextEffects';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.intro;
const C = COLOR.phaseA;

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀 — BlurFadeText (delay 20f)
  // 질문 텍스트 (delay 70f)
  const questionEntry = spring({ frame: Math.max(0, frame - 70), fps, config: SPRING.smooth });
  const questionOpacity = interpolate(frame, [70, 90], [0, 1], { extrapolateRight: 'clamp' });

  // 구분선 애니메이션
  const lineWidth = interpolate(frame, [50, 90], [0, 600], { extrapolateRight: 'clamp' });

  // 배지 라벨 (이모지 제거 버전)
  const badgeText = '불안전한 행동 #1';

  return (
    <AbsoluteFill>
      <Background fromColor="#0F1623" toColor="#0F1623" crossfadeFrames={1} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 52,
          padding: '0 120px',
        }}
      >
        {/* 배지 */}
        <div style={{ alignSelf: 'flex-start' }}>
          <Badge text={badgeText} variant="info" delay={0} />
        </div>

        {/* 타이틀 — BlurFadeText */}
        <BlurFadeText
          text={d.title}
          fontSize={TYPE.title.fontSize}
          fontWeight={700}
          color={C.text}
          fontFamily={FONT.kr}
          delay={20}
          fadeDuration={45}
          textAlign="center"
          whiteSpace="pre-line"
          lineHeight={1.3}
          letterSpacing="-0.01em"
          textShadow={`0 0 40px rgba(58,123,213,0.4)`}
        />

        {/* 구분선 */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`,
            borderRadius: 1,
          }}
        />

        {/* 질문 */}
        <div
          style={{
            opacity: questionOpacity,
            transform: `translateY(${(1 - questionEntry) * 30}px)`,
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.subtitle.fontSize,
              fontWeight: 600,
              color: C.textSub,
              lineHeight: 1.5,
              letterSpacing: '0em',
              margin: 0,
              whiteSpace: 'pre-line',
            }}
          >
            {d.question}
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

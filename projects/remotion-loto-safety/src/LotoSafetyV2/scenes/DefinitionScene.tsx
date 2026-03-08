import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { SlideUpChars, BlurFadeText } from '../components/TextEffects';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.definition;
const C = COLOR.phaseA;

interface KineticCardProps {
  heading: string;
  description: string;
  side: 'left' | 'right';
  delay: number;
}

const KineticCard: React.FC<KineticCardProps> = ({ heading, description, side, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const entry = spring({ frame: localFrame, fps, config: SPRING.snappy });
  const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const xOffset = side === 'left' ? -1 : 1;
  const tx = (1 - entry) * 80 * xOffset;

  return (
    <div
      style={{
        flex: 1,
        background: C.panel,
        border: `1px solid ${C.border}`,
        borderRadius: 24,
        padding: '52px 44px',
        backdropFilter: 'blur(16px)',
        boxShadow: `0 0 40px rgba(58,123,213,0.12), inset 0 0 30px rgba(58,123,213,0.04)`,
        opacity,
        transform: `translateX(${tx}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 28,
        minHeight: 280,
        justifyContent: 'center',
      }}
    >
      {/* SlideUpChars: Lock Out / Tag Out */}
      <SlideUpChars
        text={heading}
        fontSize={TYPE.impact.fontSize}
        fontWeight={800}
        color={C.accent}
        fontFamily={FONT.en}
        delay={delay + 10}
        charDelay={4}
        slideDistance={60}
        gap={2}
        textShadow={`0 0 30px rgba(58,123,213,0.5)`}
      />
      <p
        style={{
          fontFamily: FONT.kr,
          fontSize: TYPE.body.fontSize,
          fontWeight: 500,
          color: C.textSub,
          lineHeight: 1.5,
          margin: 0,
          textAlign: 'center',
          whiteSpace: 'pre-line',
        }}
      >
        {description}
      </p>
    </div>
  );
};

export const DefinitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀 — BlurFadeText
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleEntry = spring({ frame, fps, config: SPRING.impact });

  return (
    <AbsoluteFill>
      <Background fromColor="#0F1623" toColor="#0F1623" crossfadeFrames={1} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '80px 120px',
          gap: 56,
          justifyContent: 'center',
        }}
      >
        {/* 타이틀 — BlurFadeText */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${(1 - titleEntry) * -40}px)`,
            textAlign: 'center',
          }}
        >
          <BlurFadeText
            text={d.title}
            fontSize={TYPE.title.fontSize}
            fontWeight={700}
            color={C.text}
            fontFamily={FONT.kr}
            delay={0}
            fadeDuration={30}
            textAlign="center"
            letterSpacing="-0.01em"
          />
        </div>

        {/* 글라스 카드 2개 — SVG 아이콘 없이 키네틱 타이포로 */}
        <div style={{ display: 'flex', gap: 48 }}>
          <KineticCard
            heading={d.lockOut.heading}
            description={d.lockOut.description}
            side="left"
            delay={25}
          />
          <KineticCard
            heading={d.tagOut.heading}
            description={d.tagOut.description}
            side="right"
            delay={45}
          />
        </div>

        {/* 3단계 흐름도 스태거 — ScalePopChars 대신 텍스트 계층 유지 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0,
          }}
        >
          {d.steps.map((step, i) => {
            const delay = 80 + i * 18;
            const localFrame = Math.max(0, frame - delay);
            const entry = spring({ frame: localFrame, fps, config: SPRING.snappy });
            const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
            const ty = (1 - entry) * 30;

            return (
              <React.Fragment key={i}>
                <div
                  style={{
                    opacity,
                    transform: `translateY(${ty}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 32,
                      background: `rgba(58,123,213,0.2)`,
                      border: `2px solid ${C.accent}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 0 20px rgba(58,123,213,0.3)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT.kr,
                        fontSize: TYPE.body.fontSize,
                        fontWeight: 700,
                        color: C.accent,
                      }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT.kr,
                      fontSize: TYPE.label.fontSize,
                      fontWeight: 600,
                      color: C.text,
                    }}
                  >
                    {step.text}
                  </span>
                </div>
                {i < d.steps.length - 1 && (
                  <div
                    style={{
                      width: interpolate(frame, [90 + i * 18, 130 + i * 18], [0, 120], {
                        extrapolateRight: 'clamp',
                      }),
                      height: 2,
                      background: `linear-gradient(90deg, ${C.accent}, rgba(58,123,213,0.3))`,
                      marginBottom: 30,
                      flexShrink: 0,
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

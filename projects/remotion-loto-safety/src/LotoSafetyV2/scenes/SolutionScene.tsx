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
import { ScalePopChars, NeonGlowText } from '../components/TextEffects';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.solution;
const C = COLOR.phaseB2;

const CTA_START = 300;

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀
  const titleEntry = spring({ frame: Math.max(0, frame - 20), fps, config: SPRING.impact });
  const titleOpacity = interpolate(frame, [20, 38], [0, 1], { extrapolateRight: 'clamp' });

  // CTA
  const ctaLocalFrame = Math.max(0, frame - CTA_START);
  const ctaEntry = spring({ frame: ctaLocalFrame, fps, config: SPRING.bouncy });
  const ctaOpacity = interpolate(ctaLocalFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // CTA 호흡 효과
  const CYCLE = 90;
  const cycleFrame = frame % CYCLE;
  const breathe = spring({ frame: cycleFrame, fps, config: { damping: 12, stiffness: 100 } });
  const ctaBreath = cycleFrame < CYCLE / 2
    ? 1 + 0.015 * breathe
    : 1 + 0.015 * (1 - breathe);

  return (
    <AbsoluteFill>
      <Background fromColor="#0A1A10" toColor="#0C1E14" crossfadeFrames={30} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '48px 120px',
          gap: 28,
          justifyContent: 'flex-start',
        }}
      >
        {/* 배지 — 이모지 제거 */}
        <Badge text="올바른 절차" variant="safe" delay={0} />

        {/* 타이틀 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${(1 - titleEntry) * -40}px)`,
          }}
        >
          <p
            style={{
              fontFamily: FONT.kr,
              fontSize: TYPE.title.fontSize,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.3,
              letterSpacing: '-0.01em',
              margin: 0,
              whiteSpace: 'pre-line',
              textShadow: `0 0 30px rgba(46,204,113,0.3)`,
            }}
          >
            {d.title}
          </p>
        </div>

        {/* 체크리스트 3단계 — ScalePopChars 타이틀 + 텍스트 계층 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {d.checklist.map((item, i) => {
            const delay = 50 + i * 25;
            const lf = Math.max(0, frame - delay);
            const entry = spring({ frame: lf, fps, config: SPRING.snappy });
            const op = interpolate(lf, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
            const tx = (1 - entry) * 50;

            // 스텝 번호 팝인 (더 늦게)
            const numDelay = delay + 10;
            const numLf = Math.max(0, frame - numDelay);
            const numScale = spring({ frame: numLf, fps, config: { damping: 8, stiffness: 160 } });

            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  opacity: op,
                  transform: `translateX(${tx}px)`,
                  background: 'rgba(46,204,113,0.06)',
                  border: `1.5px solid rgba(46,204,113,0.22)`,
                  borderRadius: 20,
                  padding: '24px 36px',
                }}
              >
                {/* 스텝 번호 — bouncy pop */}
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: 'rgba(46,204,113,0.18)',
                    border: '2px solid rgba(46,204,113,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 0 20px rgba(46,204,113,0.2)',
                    transform: `scale(${numScale})`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT.en,
                      fontSize: TYPE.label.fontSize,
                      fontWeight: 700,
                      color: C.accentSafe,
                    }}
                  >
                    {item.step}
                  </span>
                </div>

                {/* 텍스트 — ScalePopChars 타이틀 */}
                <div style={{ flex: 1 }}>
                  <ScalePopChars
                    text={item.title}
                    fontSize={TYPE.subtitle.fontSize}
                    fontWeight={700}
                    color={C.text}
                    fontFamily={FONT.kr}
                    delay={delay + 15}
                    charDelay={4}
                    gap={2}
                    style={{ marginBottom: 8 }}
                  />
                  <p
                    style={{
                      fontFamily: FONT.kr,
                      fontSize: TYPE.body.fontSize,
                      fontWeight: 500,
                      color: C.textSub,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* 체크마크 — SVG 대신 텍스트 기호 */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: interpolate(Math.max(0, frame - (delay + 18)), [0, 20], [0, 1], { extrapolateRight: 'clamp' }),
                    transform: `scale(${spring({ frame: Math.max(0, frame - (delay + 18)), fps, config: { damping: 8 } })})`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT.en,
                      fontSize: TYPE.subtitle.fontSize,
                      fontWeight: 700,
                      color: C.accentSafe,
                      textShadow: `0 0 16px rgba(46,204,113,0.6)`,
                    }}
                  >
                    OK
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA — NeonGlowText */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaEntry * ctaBreath})`,
            textAlign: 'center',
            marginTop: 0,
          }}
        >
          {/* 구분선 */}
          <div
            style={{
              width: '100%',
              height: 2,
              background: `linear-gradient(90deg, transparent, ${C.accentSafe}, transparent)`,
              marginBottom: 36,
            }}
          />
          <NeonGlowText
            text={d.cta}
            fontSize={TYPE.impact.fontSize}
            fontWeight={700}
            color={C.accentSafe}
            glowColor="#2ECC71"
            fontFamily={FONT.kr}
            delay={CTA_START}
            pulseSeed={0.15}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

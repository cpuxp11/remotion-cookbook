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
import { GlitchText, ShakeText, PeakOverlay } from '../components/TextEffects';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.danger1;
const C = COLOR.phaseB1;

const PEAK_START = 310;

export const DangerCase1Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀
  const titleEntry = spring({ frame: Math.max(0, frame - 20), fps, config: SPRING.impact });
  const titleOpacity = interpolate(frame, [20, 38], [0, 1], { extrapolateRight: 'clamp' });

  // 피크 로컬 프레임
  const peakLocalFrame = Math.max(0, frame - PEAK_START);

  // 나쁜 사례 카드
  const badDelay = 40;
  const badLf = Math.max(0, frame - badDelay);
  const badEntry = spring({ frame: badLf, fps, config: SPRING.snappy });
  const badOp = interpolate(badLf, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // 좋은 사례 카드
  const goodDelay = 55;
  const goodLf = Math.max(0, frame - goodDelay);
  const goodEntry = spring({ frame: goodLf, fps, config: SPRING.snappy });
  const goodOp = interpolate(goodLf, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <Background fromColor="#1A0A08" toColor="#1A0A08" crossfadeFrames={30} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '72px 120px',
          gap: 44,
        }}
      >
        {/* 배지 — 이모지 제거 */}
        <Badge text="위험 사례 1" variant="warning" delay={0} />

        {/* 타이틀 */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${(1 - titleEntry) * 50}px)`,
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
            }}
          >
            {d.title}
          </p>
        </div>

        {/* 대비 카드 — SVG 아이콘 없이 텍스트 계층으로 */}
        <div style={{ display: 'flex', gap: 32 }}>
          {/* 나쁜 사례 */}
          <div
            style={{
              flex: 1,
              background: 'rgba(232,64,64,0.1)',
              border: `2px solid rgba(232,64,64,0.35)`,
              borderRadius: 20,
              padding: '40px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              opacity: badOp,
              transform: `translateX(${(1 - badEntry) * -60}px)`,
            }}
          >
            {/* X 텍스트 레이블 */}
            <div
              style={{
                fontFamily: FONT.en,
                fontSize: TYPE.label.fontSize,
                fontWeight: 700,
                color: C.accentDanger,
                letterSpacing: '0.04em',
              }}
            >
              WRONG
            </div>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.subtitle.fontSize, fontWeight: 700, color: C.accentDanger, margin: 0 }}>
              {d.contrast.bad.label}
            </p>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.body.fontSize, fontWeight: 500, color: 'rgba(240,244,250,0.6)', margin: 0 }}>
              {d.contrast.bad.sub}
            </p>
          </div>

          {/* 화살표 — 단순 텍스트 기호 */}
          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <span
              style={{
                fontFamily: FONT.en,
                fontSize: TYPE.title.fontSize,
                fontWeight: 300,
                color: 'rgba(240,244,250,0.3)',
                opacity: interpolate(frame, [55, 80], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              →
            </span>
          </div>

          {/* 올바른 사례 */}
          <div
            style={{
              flex: 1,
              background: 'rgba(46,204,113,0.08)',
              border: `2px solid rgba(46,204,113,0.3)`,
              borderRadius: 20,
              padding: '40px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              opacity: goodOp,
              transform: `translateX(${(1 - goodEntry) * 60}px)`,
            }}
          >
            {/* OK 텍스트 레이블 */}
            <div
              style={{
                fontFamily: FONT.en,
                fontSize: TYPE.label.fontSize,
                fontWeight: 700,
                color: '#2ECC71',
                letterSpacing: '0.04em',
              }}
            >
              CORRECT
            </div>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.subtitle.fontSize, fontWeight: 700, color: '#2ECC71', margin: 0 }}>
              {d.contrast.good.label}
            </p>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.body.fontSize, fontWeight: 500, color: 'rgba(240,244,250,0.6)', margin: 0 }}>
              {d.contrast.good.sub}
            </p>
          </div>
        </div>

        {/* 4단계 타임라인 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {d.timeline.map((item, i) => {
            const delay = 80 + i * 16;
            const lf = Math.max(0, frame - delay);
            const entry = spring({ frame: lf, fps, config: SPRING.snappy });
            const op = interpolate(lf, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
            const tx = (1 - entry) * 40;

            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  opacity: op,
                  transform: `translateX(${tx}px)`,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    background: 'rgba(232,134,42,0.2)',
                    border: '2px solid rgba(232,134,42,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT.en,
                      fontSize: TYPE.label.fontSize,
                      fontWeight: 700,
                      color: C.accentWarn,
                    }}
                  >
                    {item.step}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: FONT.kr,
                    fontSize: TYPE.body.fontSize,
                    fontWeight: 500,
                    color: C.text,
                    margin: 0,
                  }}
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* 피크 오버레이 — GlitchText + ShakeText 조합 */}
      <PeakOverlay
        visible={frame >= PEAK_START}
        localFrame={peakLocalFrame}
        bgColor="rgba(26,10,8,"
        maxBgOpacity={0.95}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 0,
          }}
        >
          {/* GlitchText — RGB 분리 글리치로 강렬한 임팩트 */}
          <GlitchText
            text={d.peakText}
            fontSize={TYPE.impact.fontSize}
            fontWeight={700}
            color={C.accentDanger}
            fontFamily={FONT.kr}
            delay={PEAK_START}
            glitchStart={5}
            glitchIntensity={1.2}
            textShadow={`0 0 40px rgba(232,64,64,0.8), 0 0 80px rgba(232,64,64,0.4)`}
            style={{ letterSpacing: '-0.02em', lineHeight: 1.3 }}
          />
        </div>
      </PeakOverlay>
    </AbsoluteFill>
  );
};

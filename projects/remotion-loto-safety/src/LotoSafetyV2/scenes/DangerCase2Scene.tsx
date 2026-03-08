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
import { SliceOffsetText, PeakOverlay } from '../components/TextEffects';
import { COLOR, FONT, SPRING, TYPE } from '../theme';
import { SCENE_DATA } from '../data';

const d = SCENE_DATA.danger2;
const C = COLOR.phaseB1;

const PEAK_START = 320;

export const DangerCase2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이틀
  const titleEntry = spring({ frame: Math.max(0, frame - 20), fps, config: SPRING.impact });
  const titleOpacity = interpolate(frame, [20, 38], [0, 1], { extrapolateRight: 'clamp' });

  const peakLocalFrame = Math.max(0, frame - PEAK_START);

  // 나쁜 사례
  const badLf = Math.max(0, frame - 40);
  const badEntry = spring({ frame: badLf, fps, config: SPRING.snappy });
  const badOp = interpolate(badLf, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // 올바른 사례
  const goodLf = Math.max(0, frame - 55);
  const goodEntry = spring({ frame: goodLf, fps, config: SPRING.snappy });
  const goodOp = interpolate(goodLf, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <Background fromColor="#1A0A08" toColor="#200C0A" crossfadeFrames={30} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '72px 120px',
          gap: 44,
        }}
      >
        {/* 배지 — 이모지 제거 */}
        <Badge text="위험 사례 2" variant="danger" delay={0} />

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

        {/* 대비 카드 — 텍스트 태그로 대체 */}
        <div style={{ display: 'flex', gap: 32 }}>
          {/* 잘못된 사례 — 자물쇠O / 태그X */}
          <div
            style={{
              flex: 1,
              background: 'rgba(232,134,42,0.1)',
              border: `2px solid rgba(232,134,42,0.4)`,
              borderRadius: 20,
              padding: '40px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              opacity: badOp,
              transform: `translateX(${(1 - badEntry) * -60}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT.en,
                fontSize: TYPE.label.fontSize,
                fontWeight: 700,
                color: C.accentWarn,
                letterSpacing: '0.04em',
              }}
            >
              INCOMPLETE
            </div>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.subtitle.fontSize, fontWeight: 700, color: C.accentWarn, margin: 0 }}>
              {d.contrast.bad.label}
            </p>
            {/* 텍스트 태그 */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: 'rgba(46,204,113,0.15)',
                  border: '1.5px solid rgba(46,204,113,0.4)',
                }}
              >
                <span style={{ fontFamily: FONT.kr, fontSize: TYPE.label.fontSize, fontWeight: 600, color: '#2ECC71' }}>자물쇠 O</span>
              </div>
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: 'rgba(232,64,64,0.15)',
                  border: '1.5px solid rgba(232,64,64,0.4)',
                }}
              >
                <span style={{ fontFamily: FONT.kr, fontSize: TYPE.label.fontSize, fontWeight: 600, color: '#E84040' }}>태그 X</span>
              </div>
            </div>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.body.fontSize, fontWeight: 500, color: 'rgba(240,244,250,0.55)', margin: 0 }}>
              {d.contrast.bad.sub}
            </p>
          </div>

          {/* 구분 */}
          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <div
              style={{
                width: interpolate(frame, [55, 80], [0, 48], { extrapolateRight: 'clamp' }),
                height: 2,
                background: 'rgba(240,244,250,0.3)',
              }}
            />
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
              gap: 20,
              opacity: goodOp,
              transform: `translateX(${(1 - goodEntry) * 60}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT.en,
                fontSize: TYPE.label.fontSize,
                fontWeight: 700,
                color: '#2ECC71',
                letterSpacing: '0.04em',
              }}
            >
              COMPLETE
            </div>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.subtitle.fontSize, fontWeight: 700, color: '#2ECC71', margin: 0 }}>
              {d.contrast.good.label}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: 'rgba(46,204,113,0.15)',
                  border: '1.5px solid rgba(46,204,113,0.4)',
                }}
              >
                <span style={{ fontFamily: FONT.kr, fontSize: TYPE.label.fontSize, fontWeight: 600, color: '#2ECC71' }}>자물쇠 O</span>
              </div>
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: 10,
                  background: 'rgba(46,204,113,0.15)',
                  border: '1.5px solid rgba(46,204,113,0.4)',
                }}
              >
                <span style={{ fontFamily: FONT.kr, fontSize: TYPE.label.fontSize, fontWeight: 600, color: '#2ECC71' }}>태그 O</span>
              </div>
            </div>
            <p style={{ fontFamily: FONT.kr, fontSize: TYPE.body.fontSize, fontWeight: 500, color: 'rgba(240,244,250,0.55)', margin: 0 }}>
              {d.contrast.good.sub}
            </p>
          </div>
        </div>

        {/* 교대조 4단계 타임라인 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
                    background: 'rgba(232,64,64,0.18)',
                    border: '2px solid rgba(232,64,64,0.5)',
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
                      color: C.accentDanger,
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

      {/* 피크 오버레이 — SliceOffsetText로 더 강한 임팩트 */}
      <PeakOverlay
        visible={frame >= PEAK_START}
        localFrame={peakLocalFrame}
        bgColor="rgba(26,10,8,"
        maxBgOpacity={0.95}
      >
        <SliceOffsetText
          text={d.peakText}
          fontSize={TYPE.impact.fontSize}
          fontWeight={700}
          color="#FF4444"
          fontFamily={FONT.kr}
          delay={PEAK_START}
          sliceCount={8}
          sliceStart={5}
          containerWidth={900}
          containerHeight={280}
          textShadow={`0 0 60px rgba(232,64,64,1.0), 0 0 120px rgba(232,64,64,0.6), 0 0 200px rgba(232,64,64,0.3)`}
        />
      </PeakOverlay>
    </AbsoluteFill>
  );
};

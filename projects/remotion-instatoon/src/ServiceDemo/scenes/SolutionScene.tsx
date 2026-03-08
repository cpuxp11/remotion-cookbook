import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLOR, FONT, SPR } from '../theme';
import { Cursor } from '../components/Cursor';

type CheckItem = {
  text: string;
  time: string;
  appearFrame: number;
};

const CHECK_ITEMS: CheckItem[] = [
  { text: '매물 가격 수정 완료',          time: '0.2초', appearFrame: 110 },
  { text: '고객 3명에게 안내 문자 발송',   time: '0.3초', appearFrame: 120 },
  { text: '홈택스 계약 서류 초안 생성',    time: '0.3초', appearFrame: 130 },
];

const CheckRow: React.FC<CheckItem & { frame: number; fps: number }> = ({
  text, time, appearFrame, frame, fps,
}) => {
  const localFrame = Math.max(0, frame - appearFrame);
  const enter = spring({ frame: localFrame, fps, config: SPR.bouncy });
  const checkScale = interpolate(enter, [0, 0.6, 0.8, 1], [0, 1.2, 0.95, 1.0]);
  const opacity = interpolate(enter, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });
  const slideX = interpolate(enter, [0, 1], [-30, 0]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity,
        transform: `translateX(${slideX}px)`,
        padding: '16px 0',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: COLOR.success,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${checkScale})`,
            flexShrink: 0,
          }}
        >
          <span style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 700 }}>✓</span>
        </div>
        <span style={{ fontFamily: FONT.body, fontSize: 28, fontWeight: 600, color: COLOR.text }}>
          {text}
        </span>
      </div>
      <span style={{ fontFamily: FONT.body, fontSize: 22, fontWeight: 500, color: COLOR.textSub, flexShrink: 0 }}>
        {time}
      </span>
    </div>
  );
};

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dashboard shrinks [0-20f]
  const dashShrink = spring({ frame, fps, config: SPR.smooth });
  const dashScale = interpolate(dashShrink, [0, 1], [1.0, 0.55]);
  const dashY = interpolate(dashShrink, [0, 1], [160, 40]);

  // Modal slide up [15-40f]
  const modalEnter = spring({ frame: Math.max(0, frame - 15), fps, config: SPR.snappy });
  const modalY = interpolate(modalEnter, [0, 1], [1200, 520]);
  const modalOpacity = interpolate(modalEnter, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  // Modal content sequential [35-60f]
  const contentEnter = spring({ frame: Math.max(0, frame - 35), fps, config: SPR.snappy });
  const contentOpacity = interpolate(contentEnter, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });

  // Cursor moves to approve button [60-90f]
  const cursorKeyframes = [
    { frame: 0,   x: 490, y: 960  },
    { frame: 60,  x: 440, y: 1500 }, // approve button
    { frame: 95,  x: 440, y: 1500 },
  ];

  // Button click [90f]
  const clickFrame = 90;
  const clickLocal = frame - clickFrame;
  let btnScale = 1;
  if (clickLocal >= 0 && clickLocal < 20) {
    btnScale = interpolate(clickLocal, [0, 4, 10, 18], [1, 1.03, 0.96, 1.0], {
      extrapolateRight: 'clamp',
    });
  }

  // Ripple [90-100f]
  const rippleProgress = interpolate(frame, [90, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.5, 2.5]);
  const rippleOpacity = interpolate(rippleProgress, [0, 1], [0.4, 0]);

  // Processing pulse [95-110f]
  const processingOpacity = interpolate(frame, [95, 100, 107, 110], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const processingPulse = 0.85 + Math.sin(frame * 0.5) * 0.15;

  // Done card [110-150f]
  const doneEnter = spring({ frame: Math.max(0, frame - 110), fps, config: SPR.snappy });
  const doneOpacity = interpolate(doneEnter, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });
  const doneY = interpolate(doneEnter, [0, 1], [50, 0]);

  // Button color: blue → green after click
  const btnBg = frame >= clickFrame + 15 ? COLOR.success : COLOR.accent;
  const btnText = frame >= clickFrame + 15 ? '✓ 완료' : '승인하기';

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.bg }}>
      {/* Shrunken dashboard bg indicator */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: dashY,
          width: 1000,
          height: 280,
          borderRadius: 16,
          backgroundColor: '#E8E8EA',
          transform: `scale(${dashScale})`,
          transformOrigin: 'top center',
          overflow: 'hidden',
        }}
      >
        {/* Mini dashboard header */}
        <div style={{ height: 36, backgroundColor: '#D8D8DA', display: 'flex', alignItems: 'center', paddingLeft: 12, gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FF5F57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FEBC2E' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#28C840' }} />
        </div>
        <div style={{ padding: '10px 16px', display: 'flex', gap: 10 }}>
          {[COLOR.accent, COLOR.surface, '#FFF3F3', COLOR.surface].map((bg, i) => (
            <div key={i} style={{ flex: 1, height: 60, borderRadius: 8, backgroundColor: bg, opacity: 0.8 }} />
          ))}
        </div>
      </div>

      {/* AI Recommendation Modal */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: modalY,
          opacity: modalOpacity,
          borderRadius: 24,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.25), 0 4px 16px rgba(0,0,0,0.12)',
        }}
      >
        {/* Header — blue gradient */}
        <div
          style={{
            background: `linear-gradient(135deg, ${COLOR.accent}, ${COLOR.accentDark})`,
            padding: '28px 36px',
          }}
        >
          <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>
            ✦ AI 추천
          </div>
        </div>

        {/* Body */}
        <div
          style={{
            backgroundColor: COLOR.surface,
            padding: '32px 36px',
            opacity: contentOpacity,
          }}
        >
          <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 700, color: COLOR.text, marginBottom: 16 }}>
            임대료 5만원 인하 시
          </div>
          <div
            style={{
              fontFamily: FONT.display,
              fontSize: 44,
              fontWeight: 800,
              color: COLOR.accent,
              backgroundColor: `${COLOR.accent}14`,
              borderRadius: 12,
              padding: '12px 20px',
              display: 'inline-block',
              marginBottom: 20,
            }}
          >
            2주 내 계약 확률 78%
          </div>
          <div style={{ fontFamily: FONT.body, fontSize: 22, fontWeight: 500, color: COLOR.textSub, marginBottom: 24 }}>
            최근 3개월 유사 매물 12건 분석
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 32 }}>
            <div style={{ backgroundColor: `${COLOR.success}20`, borderRadius: 100, padding: '10px 22px' }}>
              <span style={{ fontFamily: FONT.body, fontSize: 24, fontWeight: 700, color: COLOR.success }}>월 매출 +23%</span>
            </div>
            <div style={{ backgroundColor: `${COLOR.accent}15`, borderRadius: 100, padding: '10px 22px' }}>
              <span style={{ fontFamily: FONT.body, fontSize: 24, fontWeight: 700, color: COLOR.accent }}>공실 -14일</span>
            </div>
          </div>

          {/* Approve button */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Ripple */}
            {rippleProgress > 0 && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  opacity: rippleOpacity,
                  transform: `translate(-50%, -50%) scale(${rippleScale})`,
                  pointerEvents: 'none',
                }}
              />
            )}
            <div
              style={{
                backgroundColor: btnBg,
                borderRadius: 100,
                padding: '20px 48px',
                transform: `scale(${btnScale})`,
                display: 'inline-flex',
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.3s',
              }}
            >
              <span style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>
                {btnText}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Processing indicator */}
      {processingOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1460,
            transform: 'translateX(-50%)',
            opacity: processingOpacity * processingPulse,
          }}
        >
          <span style={{ fontFamily: FONT.body, fontSize: 28, fontWeight: 600, color: COLOR.textSub }}>
            처리 중...
          </span>
        </div>
      )}

      {/* Done card */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 1500,
          backgroundColor: '#F2FFF7',
          borderRadius: 20,
          padding: '28px 36px',
          boxShadow: '0 4px 20px rgba(52,199,89,0.15)',
          opacity: doneOpacity,
          transform: `translateY(${doneY}px)`,
        }}
      >
        <div style={{ marginBottom: 8, fontFamily: FONT.body, fontSize: 22, fontWeight: 700, color: COLOR.textSub }}>
          총 0.8초
        </div>
        {CHECK_ITEMS.map((item) => (
          <CheckRow key={item.text} {...item} frame={frame} fps={fps} />
        ))}
      </div>

      {/* Cursor */}
      <Cursor keyframes={cursorKeyframes} clickFrame={clickFrame} />
    </AbsoluteFill>
  );
};

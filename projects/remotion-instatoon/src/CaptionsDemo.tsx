import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { parseSrt, createTikTokStyleCaptions } from '@remotion/captions';
import { AnimatedCaptions } from './AnimatedCaptions/AnimatedCaptions';
import { ColoredWords } from './AnimatedCaptions/ColoredWords';
import { ScalingWords } from './AnimatedCaptions/ScalingWords';
import { AnimatedBackground } from './AnimatedCaptions/AnimatedBackground';
import { FONT, COLOR } from './ServiceDemo/theme';

// ─── SRT 자막 (실제론 Whisper/Clova 결과물을 여기에 붙여넣으면 됨) ─────────────
const SRT = `1
00:00:00,000 --> 00:00:00,550
사장님,

2
00:00:00,550 --> 00:00:01,050
오늘도

3
00:00:01,050 --> 00:00:01,450
엑셀

4
00:00:01,450 --> 00:00:01,950
붙잡고

5
00:00:01,950 --> 00:00:02,600
야근하셨나요?

6
00:00:02,800 --> 00:00:03,200
AI가

7
00:00:03,200 --> 00:00:03,600
대신

8
00:00:03,600 --> 00:00:04,000
해줄

9
00:00:04,000 --> 00:00:04,200
수

10
00:00:04,200 --> 00:00:05,000
있어요

11
00:00:05,200 --> 00:00:05,800
데이터

12
00:00:05,800 --> 00:00:06,500
정리부터

13
00:00:06,500 --> 00:00:07,000
보고서

14
00:00:07,000 --> 00:00:07,400
작성까지

15
00:00:07,600 --> 00:00:08,100
모두

16
00:00:08,100 --> 00:00:09,000
자동화됩니다

17
00:00:09,200 --> 00:00:09,550
지금

18
00:00:09,550 --> 00:00:09,800
바로

19
00:00:09,800 --> 00:00:10,000
시작해보세요`;

// parseSrt → createTikTokStyleCaptions → 최대 5단어씩 분할
const { captions } = parseSrt({ input: SRT });
const { pages: rawPages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 200, // 200ms 이상 공백이 있으면 페이지 분리
});

// rawPages를 MAX_TOKENS_PER_PAGE 단위로 쪼갬
const MAX_TOKENS_PER_PAGE = 5;
const pages = rawPages.flatMap((page) => {
  const result = [];
  for (let i = 0; i < page.tokens.length; i += MAX_TOKENS_PER_PAGE) {
    const chunk = page.tokens.slice(i, i + MAX_TOKENS_PER_PAGE);
    result.push({
      text: chunk.map((t) => t.text).join(''),
      startMs: chunk[0].fromMs,
      durationMs: chunk[chunk.length - 1].toMs - chunk[0].fromMs,
      tokens: chunk,
    });
  }
  return result;
});

// ─── UI ───────────────────────────────────────────────────────────────────────
const SectionLabel: React.FC<{ label: string; top: number }> = ({ label, top }) => (
  <div
    style={{
      position: 'absolute',
      left: 60,
      top,
      fontFamily: FONT.body,
      fontSize: 28,
      fontWeight: 600,
      color: COLOR.textSub,
      letterSpacing: '0.06em',
      textTransform: 'uppercase' as const,
    }}
  >
    {label}
  </div>
);

const Divider: React.FC<{ top: number }> = ({ top }) => (
  <div
    style={{
      position: 'absolute',
      left: 60,
      right: 60,
      top,
      height: 1,
      backgroundColor: '#FFFFFF18',
    }}
  />
);

export const CaptionsDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = spring({ frame, fps, config: { damping: 40 } });
  const opacity = interpolate(fadeIn, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.darkBg, opacity }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 40%, #252540 0%, #1D1D1F 65%)',
        }}
      />

      {/* 헤더 */}
      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center' }}>
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 40,
            fontWeight: 700,
            color: COLOR.yellow,
            letterSpacing: '0.04em',
          }}
        >
          ANIMATED CAPTIONS
        </div>
        <div
          style={{
            fontFamily: FONT.body,
            fontSize: 26,
            color: COLOR.textSub,
            marginTop: 8,
          }}
        >
          @remotion/captions · parseSrt + createTikTokStyleCaptions
        </div>
      </div>

      <Divider top={300} />

      {/* ① Colored Words */}
      <SectionLabel label="① Colored Words" top={328} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 388 }}>
        <AnimatedCaptions
          pages={pages}
          PageComponent={ColoredWords as React.FC<Record<string, unknown>>}
          activeColor={COLOR.yellow}
          fontSize={62}
          fontFamily={FONT.display}
        />
      </div>

      <Divider top={568} />

      {/* ② Scaling Words */}
      <SectionLabel label="② Scaling Words" top={596} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 656 }}>
        <AnimatedCaptions
          pages={pages}
          PageComponent={ScalingWords as React.FC<Record<string, unknown>>}
          activeColor="#FF9F0A"
          fontSize={62}
          fontFamily={FONT.display}
        />
      </div>

      <Divider top={836} />

      {/* ③ Animated Background (크게) */}
      <SectionLabel label="③ Animated Background" top={876} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 980 }}>
        <AnimatedCaptions
          pages={pages}
          PageComponent={AnimatedBackground as React.FC<Record<string, unknown>>}
          bgColor={COLOR.yellow}
          textOnBg={COLOR.darkBg}
          fontSize={78}
          fontFamily={FONT.display}
        />
      </div>
    </AbsoluteFill>
  );
};

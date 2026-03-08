import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Roboto';

const { fontFamily } = loadFont();

// ── Scraped from youtube.com/@remotion_dev ──────────────────────────────────
const AVATAR_URL =
  'https://yt3.googleusercontent.com/U1odzKpyZw7s4kcP0O1LwLXqmvoho1jqVxZ7EABsT8IRIEuzTF4Vwu-cdq3387GmzmQq9Fxhi4c=s160-c-k-c0x00ffffff-no-rj';
const CHANNEL_NAME = 'Remotion';
const SUBSCRIBER_TEXT = '2.87K subscribers';

// ── Timing (30 fps) ─────────────────────────────────────────────────────────
//  0 →  25 : lower third slides in from bottom (ease-out)
// 25 →  80 : hold — "Subscribe" button visible
// 80 →  92 : button pressed (ease-out compress)
// 92 → 130 : spring release (slight bounce) + text → "Subscribed"
// 130 → 150 : hold "Subscribed"
// 150 → 180 : fade out
const SLIDE_IN_END = 25;
const PRESS_START  = 80;
const PRESS_END    = 92;
const FADE_START   = 150;

export const YOUTUBE_LOWER_THIRD_DURATION = 180;
export const YOUTUBE_LOWER_THIRD_FPS = 30;

// ── Subscribe button (fixed width, YouTube black) ───────────────────────────
const BTN_W = 130;

function SubscribeButton({ frame, fps }: { frame: number; fps: number }) {
  // 1. Ease-out press-down: fast at first, decelerates to compressed state
  const pressScale = interpolate(
    frame,
    [PRESS_START, PRESS_END],
    [1, 0.92],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // 2. Spring release: starts at 0.92, bounces back past 1 then settles
  const releaseSpr = spring({
    fps,
    frame: Math.max(0, frame - PRESS_END),
    config: { damping: 10, stiffness: 200, mass: 1 },
  });
  // spring goes 0 → 1 (potentially overshoots briefly > 1)
  const springScale = 0.92 + releaseSpr * (1 - 0.92);

  const scale =
    frame < PRESS_START ? 1 :
    frame < PRESS_END   ? pressScale :
                          springScale;

  const subscribed = frame >= PRESS_END;

  return (
    <div
      style={{
        width: BTN_W,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        background: '#0f0f0f',
        borderRadius: 18,
        color: '#ffffff',
        fontFamily,
        fontWeight: 500,
        fontSize: 14,
        letterSpacing: '0.3px',
        flexShrink: 0,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      {subscribed ? (
        <>
          {/* YouTube-style checkmark */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{ flexShrink: 0 }}
          >
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
          Subscribed
        </>
      ) : (
        'Subscribe'
      )}
    </div>
  );
}

// ── Main composition ─────────────────────────────────────────────────────────
export function YoutubeLowerThird() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slide in: lower third rises from below screen edge (ease-out)
  const slideY = interpolate(
    frame,
    [0, SLIDE_IN_END],
    [150, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // Fade out at the end
  const opacity = interpolate(
    frame,
    [FADE_START, YOUTUBE_LOWER_THIRD_DURATION],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <AbsoluteFill
      style={{
        background: 'transparent',   // transparent for ProRes alpha
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 72,
      }}
    >
      {/* Lower-third card */}
      <div
        style={{
          transform: `translateY(${slideY}px)`,
          opacity,
          background: '#ffffff',
          borderRadius: 14,
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          boxShadow: '0 8px 40px rgba(0,0,0,0.22)',
          width: 544,
        }}
      >
        {/* Channel avatar */}
        <Img
          src={AVATAR_URL}
          style={{
            width: 54,
            height: 54,
            borderRadius: '50%',
            flexShrink: 0,
          }}
        />

        {/* Channel name + subscribers */}
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div
            style={{
              fontFamily,
              fontWeight: 700,
              fontSize: 17,
              color: '#0f0f0f',
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {CHANNEL_NAME}
          </div>
          <div
            style={{
              fontFamily,
              fontWeight: 400,
              fontSize: 13,
              color: '#606060',
              marginTop: 3,
            }}
          >
            {SUBSCRIBER_TEXT}
          </div>
        </div>

        {/* Subscribe button */}
        <SubscribeButton frame={frame} fps={fps} />
      </div>
    </AbsoluteFill>
  );
}

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────
const SPOTIFY_BLACK = '#191414';
const SPOTIFY_GREEN = '#1DB954';
const SPOTIFY_WHITE = '#FFFFFF';

// Montserrat 900 via Google Fonts CSS import
const FONT_IMPORT_URL =
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&display=swap';

const FONT = '"Montserrat", "Arial Black", Impact, sans-serif';

// Scene boundaries at 30 fps
// 0~1.4s   = 0~41   "The best"
// 1.4~1.9s = 42~56  "Music"
// 1.9~2.4s = 57~71  "Streaming"
// 2.4~3.8s = 72~113 "Service."
// 3.8~5.0s = 114~149 "Spotify"
// 5.0~10s  = 150~299 Logo lockup + "Any time."
const S = {
  theBest:    { start: 0,   end: 41 },
  music:      { start: 42,  end: 56 },
  streaming:  { start: 57,  end: 71 },
  service:    { start: 72,  end: 113 },
  spotify:    { start: 114, end: 149 },
  lockup:     { start: 150, end: 299 },
} as const;

// ─────────────────────────────────────────────
// Font loader — injects Google Fonts via <style>
// ─────────────────────────────────────────────
const FontLoader: React.FC = () => (
  <style>{`@import url('${FONT_IMPORT_URL}');`}</style>
);

// ─────────────────────────────────────────────
// SpotifyStyleAd — 1080×1080 square, 300f @ 30fps
// ─────────────────────────────────────────────
export const SpotifyStyleAd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Helper: spring with snappy Spotify feel
  const snappy = (delay: number) =>
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: { damping: 12, stiffness: 200 },
    });

  // ── Background colour ──
  // Black until frame 113, then crossfade to green over ~15 frames
  const bgProgress = interpolate(frame, [114, 129], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Parse hex to rgb for lerp
  const lerpChannel = (a: number, b: number, t: number) =>
    Math.round(a + (b - a) * t);
  const bg = `rgb(${lerpChannel(25, 29, bgProgress)}, ${lerpChannel(
    20,
    185,
    bgProgress
  )}, ${lerpChannel(20, 84, bgProgress)})`;
  // #191414 = rgb(25,20,20)  →  #1DB954 = rgb(29,185,84)

  // Text colour flips at scene 5 (Spotify on green bg)
  const textColor = frame >= S.spotify.start ? SPOTIFY_BLACK : SPOTIFY_WHITE;

  // ── Scene 1: "The best" 0~41 ──
  const theBestVisible = frame >= S.theBest.start && frame <= S.theBest.end + 6;
  const theBestY = interpolate(snappy(0), [0, 1], [80, 0]);
  const theBestOpacity = interpolate(
    frame,
    [0, 8, 34, 41],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Scene 2: "Music" 42~56 ──
  const musicVisible = frame >= S.music.start && frame <= S.music.end + 6;
  const musicScale = interpolate(snappy(S.music.start), [0, 1], [0.75, 1]);
  const musicOpacity = interpolate(
    frame,
    [42, 48, 53, 57],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Scene 3: "Streaming" 57~71 ──
  const streamingVisible = frame >= S.streaming.start && frame <= S.streaming.end + 6;
  const streamingScale = interpolate(snappy(S.streaming.start), [0, 1], [0.75, 1]);
  const streamingOpacity = interpolate(
    frame,
    [57, 63, 68, 72],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Scene 4: "Service." 72~113 — green highlight, elastic scale-in ──
  const serviceVisible = frame >= S.service.start && frame <= S.service.end;
  const serviceScale = interpolate(snappy(S.service.start), [0, 1], [1.6, 1]);
  const serviceOpacity = interpolate(
    frame,
    [72, 80],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Scene 5: "Spotify" 114~149 — slide up from below on green bg ──
  const spotifyVisible = frame >= S.spotify.start && frame <= S.spotify.end;
  const spotifyY = interpolate(snappy(S.spotify.start), [0, 1], [60, 0]);
  const spotifyOpacity = interpolate(
    frame,
    [114, 122],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Scene 6: Logo lockup 150~299 ──
  const lockupVisible = frame >= S.lockup.start;
  // Circle spins in (scale from 0 to 1, with overshoot bounce)
  const circleSpring = spring({
    frame: Math.max(0, frame - S.lockup.start),
    fps,
    config: { damping: 8, stiffness: 150 },
  });
  const circleScale = interpolate(circleSpring, [0, 1], [0, 1]);
  const circleRotate = interpolate(circleSpring, [0, 1], [-180, 0]);

  // "Any time." fades + slides in after circle (delay 20f)
  const anyTimeOpacity = interpolate(
    frame,
    [170, 188],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const anyTimeY = interpolate(
    spring({
      frame: Math.max(0, frame - 170),
      fps,
      config: { damping: 14, stiffness: 180 },
    }),
    [0, 1],
    [40, 0]
  );

  // Subtle pulse on the lockup (breathing effect after animation settles)
  const pulse = 1 + Math.sin(Math.max(0, frame - 200) * 0.12) * 0.018;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <FontLoader />

      {/* ── Scene 1: "The best" ── */}
      {theBestVisible && (
        <div
          style={{
            textAlign: 'center',
            transform: `translateY(${theBestY}px)`,
            opacity: theBestOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: 140,
              fontWeight: 900,
              color: SPOTIFY_WHITE,
              letterSpacing: '-4px',
              lineHeight: 1,
              display: 'block',
            }}
          >
            The best
          </span>
        </div>
      )}

      {/* ── Scene 2: "Music" ── */}
      {musicVisible && (
        <div
          style={{
            textAlign: 'center',
            transform: `scale(${musicScale})`,
            opacity: musicOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: 160,
              fontWeight: 900,
              color: SPOTIFY_WHITE,
              letterSpacing: '-5px',
              lineHeight: 1,
              display: 'block',
            }}
          >
            Music
          </span>
        </div>
      )}

      {/* ── Scene 3: "Streaming" ── */}
      {streamingVisible && (
        <div
          style={{
            textAlign: 'center',
            transform: `scale(${streamingScale})`,
            opacity: streamingOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: 112,
              fontWeight: 900,
              color: SPOTIFY_WHITE,
              letterSpacing: '-3px',
              lineHeight: 1,
              display: 'block',
            }}
          >
            Streaming
          </span>
        </div>
      )}

      {/* ── Scene 4: "Service." — Spotify green highlight ── */}
      {serviceVisible && (
        <div
          style={{
            textAlign: 'center',
            transform: `scale(${serviceScale})`,
            opacity: serviceOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: 160,
              fontWeight: 900,
              color: SPOTIFY_GREEN,
              letterSpacing: '-5px',
              lineHeight: 1,
              display: 'block',
              // Subtle text glow to sell the "green pop"
              textShadow: `0 0 80px rgba(29, 185, 84, 0.6), 0 0 160px rgba(29, 185, 84, 0.3)`,
            }}
          >
            Service.
          </span>
        </div>
      )}

      {/* ── Scene 5: "Spotify" — black text on green bg ── */}
      {spotifyVisible && (
        <div
          style={{
            textAlign: 'center',
            transform: `translateY(${spotifyY}px)`,
            opacity: spotifyOpacity,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: 160,
              fontWeight: 900,
              color: textColor,
              letterSpacing: '-5px',
              lineHeight: 1,
              display: 'block',
            }}
          >
            Spotify
          </span>
        </div>
      )}

      {/* ── Scene 6: Logo circle + "Any time." ── */}
      {lockupVisible && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 40,
            transform: `scale(${pulse})`,
          }}
        >
          {/* Spotify logo placeholder circle — black on green */}
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              backgroundColor: SPOTIFY_BLACK,
              transform: `scale(${circleScale}) rotate(${circleRotate}deg)`,
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Inner Spotify-style sound wave bars */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 48 }}>
              {[28, 44, 36, 52, 30].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: h,
                    backgroundColor: SPOTIFY_GREEN,
                    borderRadius: 4,
                    // Animate bars with sine offset per bar
                    transform: `scaleY(${
                      0.6 + Math.sin((frame - 150) * 0.18 + i * 0.9) * 0.4
                    })`,
                    transformOrigin: 'bottom center',
                  }}
                />
              ))}
            </div>
          </div>

          {/* "Any time." text */}
          <div
            style={{
              transform: `translateY(${anyTimeY}px)`,
              opacity: anyTimeOpacity,
            }}
          >
            <span
              style={{
                fontFamily: FONT,
                fontSize: 96,
                fontWeight: 900,
                color: SPOTIFY_BLACK,
                letterSpacing: '-3px',
                lineHeight: 1,
                display: 'block',
                whiteSpace: 'nowrap',
              }}
            >
              Any time.
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

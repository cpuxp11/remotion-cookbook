import React from 'react';
import { useCurrentFrame, interpolate, AbsoluteFill } from 'remotion';
import { RedCaption } from './RedCaption';

const SCENE_LEN = 144;

const CAPTIONS = [
  { text: 'WITH HEAVY EASE', from: 20 },
  { text: 'IN AND OUT.', from: 60 },
  { text: 'THE SPEED', from: 100 },
  { text: 'AND POSITION', from: 140 },
] as const;

const LAYERS = [
  { label: 'Layer 1', color: '#6666AA', ml: '20%', width: '55%' },
  { label: 'Layer 2', color: '#33BBAA', ml: '10%', width: '40%' },
  { label: 'Layer 3', color: '#555555', ml: '30%', width: '30%' },
] as const;

const TRAFFIC_LIGHTS = ['#ef4444', '#fbbf24', '#4ade80'] as const;

export const Scene4Screencast: React.FC = () => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame);

  // Crossfade in
  const inOpacity = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inScale = interpolate(f, [0, 12], [0.97, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Crossfade out
  const outOpacity = interpolate(f, [SCENE_LEN, SCENE_LEN + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(inOpacity, outOpacity);
  const scale = f < 12 ? inScale : 1;

  // Playhead: left 10% → 90% over scene length
  const playheadPct = interpolate(f, [0, SCENE_LEN], [10, 90], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111111',
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* AE-style timeline mockup — centered, top 15% */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 960,
          height: 540,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header bar */}
        <div
          style={{
            height: 40,
            backgroundColor: '#1E1E1E',
            borderBottom: '1px solid #333',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            gap: 8,
            flexShrink: 0,
          }}
        >
          {TRAFFIC_LIGHTS.map((color, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: color,
              }}
            />
          ))}
          <span
            style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: 12,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              marginLeft: 12,
            }}
          >
            Composition 1 ★
          </span>
        </div>

        {/* Timeline panel */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#1A1A1A',
            padding: '20px 20px',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          {LAYERS.map(({ label, color, ml, width }) => (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                height: 36,
                borderBottom: '1px solid #252525',
                gap: 12,
              }}
            >
              <span
                style={{
                  color: 'rgba(255,255,255,0.45)',
                  fontSize: 12,
                  fontFamily: "'Courier New', monospace",
                  width: 80,
                  flexShrink: 0,
                }}
              >
                {label}
              </span>
              <div style={{ flex: 1, position: 'relative', height: '100%' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: ml,
                    width,
                    top: 4,
                    bottom: 4,
                    backgroundColor: color,
                    opacity: 0.4,
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>
          ))}

          {/* Playhead */}
          <div
            style={{
              position: 'absolute',
              left: `${playheadPct}%`,
              top: 20,
              bottom: 20,
              width: 2,
              backgroundColor: '#CC1111',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* RedCaption sequence — top 72%, centered */}
      <div
        style={{
          position: 'absolute',
          top: '72%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        {CAPTIONS.map((c) => (
          <RedCaption key={c.text} text={c.text} from={c.from} duration={36} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// HostScene.tsx — Scene 6 (120f)
// "눈오지" scale 2→1 entry, credentials stagger

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLOR, FONT, LAYOUT, SPRING, TYPE } from '../theme';
import { DATA } from '../data';

export const HostScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Name: scale 2→1 with smooth spring (the ONLY scale animation)
  const nameProgress = spring({
    frame,
    fps,
    config: SPRING.smooth,
  });
  const nameScale = interpolate(nameProgress, [0, 1], [2, 1]);
  const nameOpacity = interpolate(nameProgress, [0, 1], [0, 1]);

  // Accent line: fade in at 15f
  const lineProgress = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: SPRING.smooth,
  });
  const lineOpacity = interpolate(lineProgress, [0, 1], [0, 1]);

  const credentials = DATA.host.credentials;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.paper,
        paddingLeft: LAYOUT.marginX,
        paddingRight: LAYOUT.marginX,
        paddingTop: LAYOUT.safeTop,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
      }}
    >
      {/* Name: scale 2→1 */}
      <div
        style={{
          opacity: nameOpacity,
          transform: `scale(${nameScale})`,
          transformOrigin: 'left center',
          fontFamily: FONT.primary,
          fontSize: TYPE.hero.fontSize,
          lineHeight: TYPE.hero.lineHeight,
          letterSpacing: TYPE.hero.letterSpacing,
          fontWeight: TYPE.hero.fontWeight,
          color: COLOR.ink,
        }}
      >
        {DATA.host.name}
      </div>

      {/* Accent line: 120px wide (longest = importance) */}
      <div
        style={{
          width: 120,
          height: 3,
          backgroundColor: COLOR.accent,
          marginTop: 20,
          marginBottom: 40,
          opacity: lineOpacity,
        }}
      />

      {/* Credentials: stagger 12f each starting at 20f */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {credentials.map((cred, i) => {
          const credProgress = spring({
            frame: Math.max(0, frame - (20 + i * 12)),
            fps,
            config: SPRING.smooth,
          });
          const credOpacity = interpolate(credProgress, [0, 1], [0, 1]);
          const credY = interpolate(credProgress, [0, 1], [12, 0]);

          return (
            <div
              key={cred}
              style={{
                opacity: credOpacity,
                transform: `translateY(${credY}px)`,
                fontFamily: FONT.primary,
                fontSize: TYPE.body.fontSize,
                lineHeight: TYPE.body.lineHeight,
                letterSpacing: TYPE.body.letterSpacing,
                fontWeight: TYPE.body.fontWeight,
                color: COLOR.quiet,
              }}
            >
              {cred}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

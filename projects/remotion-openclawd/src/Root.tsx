import React from 'react';
import { Composition } from 'remotion';
import { OpenClawd } from './OpenClawd';
import { GPTers } from './GPTers';
import { VIDEO } from './constants';
import { VoxCuts } from './scenes/VoxCuts/VoxCuts';
import { VibeCodingStruggle } from './scenes/VibeCodingStruggle/VibeCodingStruggle';
import { SpotifyStyleAd } from './scenes/SpotifyStyleAd';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OpenClawd"
        component={OpenClawd}
        durationInFrames={VIDEO.totalFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="VoxCuts"
        component={VoxCuts}
        durationInFrames={480}
        fps={24}
        width={1080}
        height={1920}
      />
      <Composition
        id="VibeCodingStruggle"
        component={VibeCodingStruggle}
        durationInFrames={360}
        fps={24}
        width={1080}
        height={1920}
      />
      <Composition
        id="GPTers"
        component={GPTers}
        durationInFrames={1110}
        fps={30}
        width={1080}
        height={700}
      />
      <Composition
        id="SpotifyStyleAd"
        component={SpotifyStyleAd}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
      />
    </>
  );
};

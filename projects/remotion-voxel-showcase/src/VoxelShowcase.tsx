import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AssemblyScene } from "./scenes/AssemblyScene";
import { TransformScene } from "./scenes/TransformScene";
import { GalleryScene } from "./scenes/GalleryScene";
import { Title } from "./components/Title";
import { BG_COLOR } from "./data/colors";

// Scene durations in frames (30fps)
const SCENE1_DURATION = 300; // 10 sec: Assembly
const SCENE2_DURATION = 360; // 12 sec: Transform
const SCENE3_DURATION = 240; // 8 sec: Gallery

export const VoxelShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG_COLOR }}>
      {/* Scene 1: Eagle assembly timelapse */}
      <Sequence from={0} durationInFrames={SCENE1_DURATION}>
        <AssemblyScene />
      </Sequence>

      {/* Scene 2: Dismantle Eagle → Rebuild Cat */}
      <Sequence from={SCENE1_DURATION} durationInFrames={SCENE2_DURATION}>
        <TransformScene />
      </Sequence>

      {/* Scene 3: Gallery showcase */}
      <Sequence
        from={SCENE1_DURATION + SCENE2_DURATION}
        durationInFrames={SCENE3_DURATION}
      >
        <GalleryScene />
      </Sequence>

      {/* End title overlay on last 3 seconds of gallery */}
      <Sequence
        from={SCENE1_DURATION + SCENE2_DURATION + SCENE3_DURATION - 90}
        durationInFrames={90}
      >
        <Title
          text="Voxel Toy Box"
          subtitle="Isometric Voxel Art Showcase"
          durationInFrames={90}
          fadeIn={20}
          fadeOut={15}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

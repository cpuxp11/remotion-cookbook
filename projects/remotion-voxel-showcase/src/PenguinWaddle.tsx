import React from "react";
import { AbsoluteFill } from "remotion";
import { WaddleScene } from "./scenes/WaddleScene";
import { BG_COLOR } from "./data/colors";

export const PenguinWaddle: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG_COLOR }}>
      <WaddleScene />
    </AbsoluteFill>
  );
};

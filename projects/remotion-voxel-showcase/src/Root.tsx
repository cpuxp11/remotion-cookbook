import React from "react";
import { Composition } from "remotion";
import { VoxelShowcase } from "./VoxelShowcase";
import { PenguinWaddle } from "./PenguinWaddle";
import { PokemonStory } from "./PokemonStory";
import { PokemonDynamic } from "./PokemonDynamic";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="VoxelShowcase"
        component={VoxelShowcase}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PenguinWaddle"
        component={PenguinWaddle}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PokemonStory"
        component={PokemonStory}
        durationInFrames={750}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PokemonDynamic"
        component={PokemonDynamic}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

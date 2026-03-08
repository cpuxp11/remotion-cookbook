// ============================================================
// Chapter3Scene — ChapterCard "기능 대결"
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard } from "../../shared/components";
import { FilmGrain } from "../../shared/components";

export const Chapter3Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={3}
        title="기능 대결"
        subtitle="어느 쪽이 더 많은 가치를 제공하는가"
        theme="dark"
        platform="youtube"
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

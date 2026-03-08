// ============================================================
// Chapter1Scene — "CHAPTER 01: 아침 출근길"
// ChapterCard 공유 컴포넌트 사용
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard, FilmGrain } from "../../shared/components";

export const Chapter1Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number="01"
        title="아침 출근길"
        subtitle="35분 vs 48분, 13분의 차이"
        theme="dark"
        platform="youtube"
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

// ============================================================
// Chapter2Scene — ChapterCard "Round 2: 가성비"
// Platform: reels (1080x1920)
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard, FilmGrain } from "../../shared/components";

export const Chapter2Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={2}
        title={"가성비 대결"}
        subtitle="가격 · 컨텍스트 · 속도 · 멀티모달"
        theme="dark"
        platform="reels"
        fullscreen={true}
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

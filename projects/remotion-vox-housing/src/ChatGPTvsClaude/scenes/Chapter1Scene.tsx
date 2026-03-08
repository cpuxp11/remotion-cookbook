// ============================================================
// Chapter1Scene — ChapterCard "Round 1: 두뇌 싸움"
// 재사용 공유 컴포넌트 ChapterCard 사용
// Platform: reels (1080x1920)
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard, FilmGrain } from "../../shared/components";

export const Chapter1Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={1}
        title={"두뇌 싸움"}
        subtitle="코딩 · 수학 · 과학 추론 벤치마크"
        theme="dark"
        platform="reels"
        fullscreen={true}
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

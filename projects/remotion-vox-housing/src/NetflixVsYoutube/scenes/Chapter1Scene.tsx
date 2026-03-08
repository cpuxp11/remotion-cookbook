// ============================================================
// Chapter1Scene — ChapterCard "가격 전쟁"
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard } from "../../shared/components";
import { FilmGrain } from "../../shared/components";

export const Chapter1Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={1}
        title="가격 전쟁"
        subtitle="넷플릭스 vs 유튜브 프리미엄 요금제 비교"
        theme="dark"
        platform="youtube"
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

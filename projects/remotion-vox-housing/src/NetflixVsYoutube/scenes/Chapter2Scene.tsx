// ============================================================
// Chapter2Scene — ChapterCard "숫자로 보는 격차"
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard } from "../../shared/components";
import { FilmGrain } from "../../shared/components";

export const Chapter2Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={2}
        title="숫자로 보는 격차"
        subtitle="가입자 수 · 시청 시간 · 플랫폼 규모"
        theme="dark"
        platform="youtube"
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

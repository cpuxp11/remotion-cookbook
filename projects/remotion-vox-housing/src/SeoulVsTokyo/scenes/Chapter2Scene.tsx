// ============================================================
// Chapter2Scene — "CHAPTER 02: 돈 이야기"
// ChapterCard 공유 컴포넌트 사용
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard, FilmGrain } from "../../shared/components";

export const Chapter2Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number="02"
        title="돈 이야기"
        subtitle="월급은 서울, 워라밸은 도쿄"
        theme="dark"
        platform="youtube"
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

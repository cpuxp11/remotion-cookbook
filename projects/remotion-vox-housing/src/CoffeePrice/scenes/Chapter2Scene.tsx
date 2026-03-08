// ============================================================
// Chapter2Scene — CHAPTER 02: 10년간 커피값 추이
// ChapterCard 공유 컴포넌트 사용
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard } from "../../shared/components";

export const Chapter2Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={2}
        title="10년간 커피값 추이"
        subtitle="3,500원에서 5,000원까지"
        theme="dark"
        platform="youtube"
      />
    </AbsoluteFill>
  );
};

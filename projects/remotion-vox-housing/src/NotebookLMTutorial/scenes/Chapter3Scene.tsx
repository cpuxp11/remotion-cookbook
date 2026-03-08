// ============================================================
// Chapter3Scene — CHAPTER 03: 프로처럼 쓰기
// ChapterCard 공유 컴포넌트 사용
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard } from "../../shared/components";

export const Chapter3Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={3}
        title="프로처럼 쓰기"
        subtitle="전문가 프롬프트 팁"
        theme="dark"
        platform="youtube"
      />
    </AbsoluteFill>
  );
};

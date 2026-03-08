// ============================================================
// Chapter1Scene — CHAPTER 01: NotebookLM이란?
// ChapterCard 공유 컴포넌트 사용
// ============================================================
import React from "react";
import { AbsoluteFill } from "remotion";
import { ChapterCard } from "../../shared/components";

export const Chapter1Scene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ChapterCard
        number={1}
        title="NotebookLM이란?"
        subtitle="내 자료만 읽는 AI"
        theme="dark"
        platform="youtube"
      />
    </AbsoluteFill>
  );
};

// ============================================================
// Chapter2Scene — CHAPTER 02: 시작하기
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
        title="시작하기"
        subtitle="4단계로 끝내는 셋업"
        theme="dark"
        platform="youtube"
      />
    </AbsoluteFill>
  );
};

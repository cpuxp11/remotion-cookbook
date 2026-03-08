// ============================================================
// Chapter1Scene — CHAPTER 01: 한 잔의 원가 구조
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
        title="한 잔의 원가 구조"
        subtitle="5,000원은 어디서 왔는가"
        theme="dark"
        platform="youtube"
      />
    </AbsoluteFill>
  );
};

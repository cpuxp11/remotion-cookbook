// ============================================================
// SubtitleOverlay — YouTube 자막 (문장 단위, 움직임 없음)
// 규칙: 한 문장이 끝나기 전에 다른 문장을 섞지 않음
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT } from "../shared/tokens";

interface SubtitlePage {
  words: string[];
  startFrame: number;
  endFrame: number;
}

/**
 * 문장 단위로 분리 → 각 문장 내에서 N단어씩 페이지 생성
 * 규칙: 한 페이지에 서로 다른 문장의 단어가 섞이지 않음
 */
function createPages(
  text: string,
  totalFrames: number,
  wordsPerPage: number,
): SubtitlePage[] {
  // 문장 분리 (마침표, 물음표, 느낌표 기준)
  const sentences = text
    .split(/(?<=[.?!])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  // 각 문장을 단어로 분해
  const sentenceWords = sentences.map((s) =>
    s.split(/\s+/).filter(Boolean),
  );

  // 전체 단어 수 → 프레임 비율 계산
  const totalWords = sentenceWords.reduce((a, s) => a + s.length, 0);
  if (totalWords === 0) return [];
  const framesPerWord = totalFrames / totalWords;

  const pages: SubtitlePage[] = [];
  let wordIndex = 0;

  for (const words of sentenceWords) {
    // 각 문장 내에서 wordsPerPage씩 묶기
    for (let i = 0; i < words.length; i += wordsPerPage) {
      const chunk = words.slice(i, i + wordsPerPage);
      const startFrame = Math.round(wordIndex * framesPerWord);
      wordIndex += chunk.length;
      const endFrame = Math.round(wordIndex * framesPerWord);

      pages.push({ words: chunk, startFrame, endFrame });
    }
  }

  return pages;
}

interface SubtitleOverlayProps {
  text: string;
  durationInFrames: number;
  wordsPerPage?: number;
  bottomOffset?: number;
}

export const SubtitleOverlay: React.FC<SubtitleOverlayProps> = ({
  text,
  durationInFrames,
  wordsPerPage = 4,
  bottomOffset = 100,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pages = createPages(text, durationInFrames, wordsPerPage);

  const currentPage = pages.find(
    (p) => frame >= p.startFrame && frame < p.endFrame,
  );
  if (!currentPage) return null;

  // 페이지 전환 시 페이드인만
  const pageEntrySpring = spring({
    frame: Math.max(0, frame - currentPage.startFrame),
    fps,
    config: { damping: 200 },
  });

  const pageOpacity = interpolate(pageEntrySpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        padding: `0 120px ${bottomOffset}px`,
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      <div
        style={{
          opacity: pageOpacity,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "4px 12px",
        }}
      >
        {currentPage.words.map((word, i) => (
          <span
            key={i}
            style={{
              fontFamily: FONT.pretendard,
              fontSize: 48,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              lineHeight: 1.3,
              textShadow:
                "0 2px 8px rgba(0,0,0,0.8), 0 0px 20px rgba(0,0,0,0.5)",
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

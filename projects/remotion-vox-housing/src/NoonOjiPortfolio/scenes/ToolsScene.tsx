import React from "react";
import {
  AbsoluteFill,
  Img,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import { FONT, SPRING } from "../../shared/tokens";
import { ASSETS } from "../data";

interface ToolItem {
  emoji: string;
  name: string;
  desc: string;
  alt: string;
  color: string;
}

const TOOLS: ToolItem[] = [
  {
    emoji: "\uD83E\uDD16",
    name: "Claude",
    desc: "회사 분석 & 글 작성",
    alt: "대체: ChatGPT",
    color: "#D97706",
  },
  {
    emoji: "\uD83D\uDD0D",
    name: "Perplexity",
    desc: "자료 리서치",
    alt: "대체: Genspark",
    color: "#2563EB",
  },
  {
    emoji: "\uD83C\uDFA8",
    name: "Canva",
    desc: "포트폴리오 디자인",
    alt: "대체: 미리캔버스",
    color: "#7C3AED",
  },
];

export const ToolsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAppear = spring({ frame: frame - 10, fps, config: SPRING.snappy });
  const noonojiAppear = spring({ frame: frame - 20, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

  // 하단 강조 텍스트
  const freeAppear = spring({
    frame: frame - 80 + TOOLS.length * 18,
    fps,
    config: SPRING.bouncy,
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 160,
          right: 400,
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: "#1A1A1A",
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
          }}
        >
          사용할 AI 도구 3종
        </div>
      </div>

      {/* 도구 카드 3개 */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 160,
          right: 400,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {TOOLS.map((tool, i) => {
          const cardAppear = spring({
            frame: frame - 35 - i * 18,
            fps,
            config: SPRING.snappy,
          });
          return (
            <div
              key={i}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                padding: "32px 40px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                display: "flex",
                alignItems: "center",
                gap: 28,
                opacity: Math.max(0, cardAppear),
                transform: `translateX(${(1 - Math.max(0, cardAppear)) * 60}px)`,
                borderLeft: `5px solid ${tool.color}`,
              }}
            >
              <div style={{ fontSize: 48 }}>{tool.emoji}</div>
              <div>
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 800,
                    color: "#1A1A1A",
                  }}
                >
                  {tool.name}
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 500,
                      color: "#666",
                      marginLeft: 16,
                    }}
                  >
                    — {tool.desc}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 500,
                    color: "#999",
                    marginTop: 4,
                  }}
                >
                  {tool.alt}
                </div>
              </div>
            </div>
          );
        })}

        {/* 무료 강조 */}
        <div
          style={{
            marginTop: 20,
            fontSize: 36,
            fontWeight: 800,
            color: "#4AC97E",
            textAlign: "center",
            opacity: Math.max(0, freeAppear),
            transform: `scale(${0.9 + Math.max(0, freeAppear) * 0.1})`,
          }}
        >
          전부 무료로 사용 가능!
        </div>
      </div>

      {/* 눈오지 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          right: 80,
          transform: `translateX(${(1 - Math.max(0, noonojiAppear)) * 200}px) translateY(${idleY}px)`,
          opacity: Math.max(0, noonojiAppear),
        }}
      >
        <Img
          src={staticFile(ASSETS.noonoji)}
          style={{
            width: 200,
            height: 200,
            objectFit: "contain",
            borderRadius: 100,
            filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

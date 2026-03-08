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

interface RankItem {
  medal: string;
  label: string;
  reason: string;
  color: string;
  bgColor: string;
}

const RANKS: RankItem[] = [
  {
    medal: "\uD83E\uDD47",
    label: "뉴스레터 운영 경험",
    reason: "콘텐츠 기획력",
    color: "#D97706",
    bgColor: "#FEF3C7",
  },
  {
    medal: "\uD83E\uDD48",
    label: "AI 활용 인터뷰 프로세스",
    reason: "기술 활용",
    color: "#6B7280",
    bgColor: "#F3F4F6",
  },
  {
    medal: "\uD83E\uDD49",
    label: "커뮤니티 리더십",
    reason: "협업 능력",
    color: "#92400E",
    bgColor: "#FDE68A",
  },
];

export const RankScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAppear = spring({ frame: frame - 10, fps, config: SPRING.snappy });
  const noonojiAppear = spring({ frame: frame - 20, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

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
          AI가 추천한 어필 포인트
        </div>
      </div>

      {/* 순위 카드 */}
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
        {RANKS.map((rank, i) => {
          const cardAppear = spring({
            frame: frame - 40 - i * 20,
            fps,
            config: SPRING.bouncy,
          });
          const slideX = (1 - Math.max(0, cardAppear)) * 80;
          const scaleVal = interpolate(
            Math.max(0, cardAppear),
            [0, 1],
            [0.85, 1],
            { extrapolateRight: "clamp" },
          );

          return (
            <div
              key={i}
              style={{
                backgroundColor: rank.bgColor,
                borderRadius: 20,
                padding: "36px 44px",
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: Math.max(0, cardAppear),
                transform: `translateX(${slideX}px) scale(${scaleVal})`,
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
              }}
            >
              {/* 메달 */}
              <div style={{ fontSize: 56, flexShrink: 0 }}>{rank.medal}</div>

              <div style={{ flex: 1 }}>
                {/* 순위 라벨 */}
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: rank.color,
                    marginBottom: 4,
                  }}
                >
                  {i + 1}순위
                </div>
                {/* 내용 */}
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 800,
                    color: "#1A1A1A",
                  }}
                >
                  {rank.label}
                </div>
              </div>

              {/* 이유 태그 */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 40,
                  padding: "10px 24px",
                  fontSize: 28,
                  fontWeight: 700,
                  color: rank.color,
                  flexShrink: 0,
                }}
              >
                {rank.reason}
              </div>
            </div>
          );
        })}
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

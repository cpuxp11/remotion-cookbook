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

const ITEMS = [
  { label: "정확도", chatgpt: 65, notebook: 95, unit: "%" },
  { label: "출처 표시", chatgpt: 0, notebook: 100, unit: "" },
  { label: "거짓말 빈도", chatgpt: 80, notebook: 15, unit: "", invert: true },
];

const CountUp: React.FC<{ target: number; frame: number; delay: number; fps: number; unit: string }> = ({
  target,
  frame,
  delay,
  fps,
  unit,
}) => {
  const progress = spring({ frame: frame - delay, fps, config: { damping: 30, stiffness: 80 } });
  const value = Math.round(Math.max(0, progress) * target);
  return <>{value}{unit}</>;
};

export const CompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const noonojiAppear = spring({ frame: frame - 20, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

  const BAR_MAX_W = 400;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 70,
          left: 160,
          right: 160,
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
        }}
      >
        <div style={{ fontSize: 52, fontWeight: 900, color: "#1A1A1A" }}>
          왜 <span style={{ color: "#FF6B35" }}>NotebookLM</span>인가?
        </div>
      </div>

      {/* 비교 카드 */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 160,
          right: 400,
        }}
      >
        {/* 헤더 */}
        <div
          style={{
            display: "flex",
            gap: 40,
            marginBottom: 16,
            paddingLeft: 180,
          }}
        >
          {["ChatGPT", "NotebookLM"].map((name, i) => {
            const appear = spring({ frame: frame - 15 - i * 8, fps, config: SPRING.snappy });
            return (
              <div
                key={name}
                style={{
                  width: BAR_MAX_W,
                  fontSize: 28,
                  fontWeight: 800,
                  color: i === 0 ? "#888" : "#FF6B35",
                  textAlign: "center",
                  opacity: Math.max(0, appear),
                }}
              >
                {name}
              </div>
            );
          })}
        </div>

        {/* 바 차트 행 */}
        {ITEMS.map((item, i) => {
          const rowAppear = spring({
            frame: frame - 35 - i * 15,
            fps,
            config: SPRING.snappy,
          });
          const barProgress = spring({
            frame: frame - 50 - i * 15,
            fps,
            config: { damping: 30, stiffness: 80 },
          });

          const chatW = (item.chatgpt / 100) * BAR_MAX_W * Math.max(0, barProgress);
          const noteW = (item.notebook / 100) * BAR_MAX_W * Math.max(0, barProgress);

          return (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 40,
                marginBottom: 32,
                opacity: Math.max(0, rowAppear),
                transform: `translateY(${(1 - Math.max(0, rowAppear)) * 20}px)`,
              }}
            >
              {/* 라벨 */}
              <div
                style={{
                  width: 140,
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#333",
                  textAlign: "right",
                }}
              >
                {item.label}
              </div>

              {/* ChatGPT 바 */}
              <div style={{ width: BAR_MAX_W, position: "relative" }}>
                <div
                  style={{
                    width: BAR_MAX_W,
                    height: 48,
                    backgroundColor: "#EAEAEA",
                    borderRadius: 12,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: chatW,
                    height: 48,
                    backgroundColor: item.invert ? "#FF4B4B" : "#BDBDBD",
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 12,
                  }}
                >
                  <span style={{ fontSize: 24, fontWeight: 800, color: "#FFF" }}>
                    <CountUp
                      target={item.chatgpt}
                      frame={frame}
                      delay={50 + i * 15}
                      fps={fps}
                      unit={item.unit}
                    />
                  </span>
                </div>
              </div>

              {/* NotebookLM 바 */}
              <div style={{ width: BAR_MAX_W, position: "relative" }}>
                <div
                  style={{
                    width: BAR_MAX_W,
                    height: 48,
                    backgroundColor: "#EAEAEA",
                    borderRadius: 12,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: noteW,
                    height: 48,
                    backgroundColor: item.invert ? "#4AC97E" : "#FF6B35",
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 12,
                  }}
                >
                  <span style={{ fontSize: 24, fontWeight: 800, color: "#FFF" }}>
                    <CountUp
                      target={item.notebook}
                      frame={frame}
                      delay={50 + i * 15}
                      fps={fps}
                      unit={item.unit}
                    />
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* 결론 하이라이트 */}
        <div
          style={{
            marginTop: 40,
            padding: "20px 32px",
            backgroundColor: "#FFF3ED",
            borderRadius: 16,
            borderLeft: "5px solid #FF6B35",
            fontSize: 34,
            fontWeight: 800,
            color: "#FF6B35",
            opacity: Math.max(
              0,
              spring({ frame: frame - 100, fps, config: SPRING.snappy }),
            ),
          }}
        >
          내 자료만 쓰니까 → 정확하고 출처도 명확!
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

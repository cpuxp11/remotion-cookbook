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

// 소스 항목
const SOURCES = [
  { icon: "📄", name: "삼성전자_채용공고.pdf", type: "PDF" },
  { icon: "📺", name: "삼성전자 기업분석 - 유튜브", type: "YouTube" },
  { icon: "📝", name: "삼성전자 사업보고서", type: "Google Docs" },
];

// 타이핑 효과 헬퍼
const useTyping = (
  text: string,
  frame: number,
  startFrame: number,
  charsPerFrame: number = 1.2,
) => {
  const elapsed = Math.max(0, frame - startFrame);
  const charCount = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  return text.slice(0, charCount);
};

// 깜빡이는 커서
const BlinkCursor: React.FC<{ visible: boolean }> = ({ visible }) => {
  const frame = useCurrentFrame();
  if (!visible) return null;
  const blink = Math.sin(frame * 0.3) > 0;
  return (
    <span
      style={{
        display: "inline-block",
        width: 2,
        height: 22,
        backgroundColor: "#1A73E8",
        marginLeft: 2,
        opacity: blink ? 1 : 0,
        verticalAlign: "text-bottom",
      }}
    />
  );
};

// 로딩 dots
const LoadingDots: React.FC<{ frame: number; startFrame: number }> = ({
  frame,
  startFrame,
}) => {
  const elapsed = frame - startFrame;
  if (elapsed < 0) return null;
  const dots = [0, 1, 2].map((i) => {
    const opacity = Math.sin((elapsed * 0.15) - i * 1.2) * 0.5 + 0.5;
    return (
      <span
        key={i}
        style={{
          display: "inline-block",
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: "#1A73E8",
          opacity: Math.max(0.2, opacity),
          marginRight: 6,
        }}
      />
    );
  });
  return <div style={{ display: "flex", alignItems: "center", gap: 2, padding: "12px 0" }}>{dots}</div>;
};

// 출처 배지
const CitationBadge: React.FC<{
  num: number;
  frame: number;
  delay: number;
  fps: number;
}> = ({ num, frame, delay, fps }) => {
  const appear = spring({ frame: frame - delay, fps, config: SPRING.bouncy });
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: "#D3E3FD",
        color: "#1A73E8",
        fontSize: 13,
        fontWeight: 700,
        marginLeft: 4,
        opacity: Math.max(0, appear),
        transform: `scale(${Math.max(0, appear)})`,
      }}
    >
      {num}
    </span>
  );
};

export const NotebookLMUIScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 타이밍
  const SHELL_START = 5;
  const SOURCE_START = 25;
  const SOURCE_STAGGER = 18;
  const QUESTION_START = 80;
  const LOADING_START = 145;
  const ANSWER_START = 170;
  const CITATION_START = 255;

  const question = "회사 인재상 중에 어필할 수 있는 내 경험에 대해 말해주세요";
  const answerLines = [
    '삼성전자가 추구하는 핵심 가치(인재상)인 **"창의(Creativity)"**,',
    '"열정(Passion)", "상생(Collaboration)"과 지원자님의',
    "포트폴리오를 대조 분석했을 때,",
    "가장 강력하게 어필할 수 있는 3가지 연결 고리를 정리해 드립니다.",
  ];

  const typedQuestion = useTyping(question, frame, QUESTION_START, 1.5);
  const questionDone = frame >= QUESTION_START + question.length / 1.5;
  const showLoading = questionDone && frame < ANSWER_START;

  // 쉘 등장
  const shellAppear = spring({ frame: frame - SHELL_START, fps, config: SPRING.snappy });

  // 눈오지
  const noonojiAppear = spring({ frame: frame - 15, fps, config: SPRING.bouncy });
  const idleY = Math.sin(frame * 0.08) * 6;

  return (
    <AbsoluteFill style={{ fontFamily: FONT.pretendard }}>
      {/* UI 컨테이너 */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 120,
          right: 380,
          bottom: 80,
          opacity: Math.max(0, shellAppear),
          transform: `scale(${0.95 + Math.max(0, shellAppear) * 0.05})`,
        }}
      >
        {/* 헤더 */}
        <div
          style={{
            height: 56,
            backgroundColor: "#1A1A2E",
            borderRadius: "16px 16px 0 0",
            display: "flex",
            alignItems: "center",
            paddingLeft: 24,
            gap: 12,
          }}
        >
          <span style={{ fontSize: 24 }}>📓</span>
          <span
            style={{
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.02em",
            }}
          >
            NotebookLM
          </span>
          <span
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 16,
              fontWeight: 500,
              marginLeft: 8,
            }}
          >
            삼성전자 자소서 준비
          </span>
        </div>

        {/* 바디: 사이드바 + 채팅 */}
        <div
          style={{
            display: "flex",
            height: "calc(100% - 56px)",
            backgroundColor: "#FFFFFF",
            borderRadius: "0 0 16px 16px",
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
          }}
        >
          {/* 사이드바 — 소스 */}
          <div
            style={{
              width: 280,
              backgroundColor: "#F8F9FA",
              borderRight: "1px solid #E8EAED",
              padding: "24px 16px",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: "#5F6368",
                textTransform: "uppercase" as const,
                letterSpacing: "0.1em",
                marginBottom: 20,
              }}
            >
              소스 ({SOURCES.length})
            </div>

            {SOURCES.map((src, i) => {
              const srcAppear = spring({
                frame: frame - (SOURCE_START + i * SOURCE_STAGGER),
                fps,
                config: SPRING.snappy,
              });
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 12px",
                    marginBottom: 8,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 12,
                    border: "1px solid #E8EAED",
                    opacity: Math.max(0, srcAppear),
                    transform: `translateX(${(1 - Math.max(0, srcAppear)) * -30}px)`,
                  }}
                >
                  <span style={{ fontSize: 22 }}>{src.icon}</span>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#1A1A1A",
                        lineHeight: 1.3,
                      }}
                    >
                      {src.name}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#5F6368",
                        marginTop: 2,
                      }}
                    >
                      {src.type}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* 소스 추가 버튼 */}
            {(() => {
              const btnAppear = spring({
                frame: frame - (SOURCE_START + SOURCES.length * SOURCE_STAGGER + 10),
                fps,
                config: SPRING.snappy,
              });
              return (
                <div
                  style={{
                    marginTop: 16,
                    padding: "12px",
                    borderRadius: 12,
                    border: "2px dashed #D2E3FC",
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#1A73E8",
                    opacity: Math.max(0, btnAppear),
                    cursor: "pointer",
                  }}
                >
                  + 소스 추가
                </div>
              );
            })()}
          </div>

          {/* 채팅 영역 */}
          <div
            style={{
              flex: 1,
              padding: "32px 40px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* 유저 질문 버블 */}
            {frame >= QUESTION_START && (
              <div
                style={{
                  alignSelf: "flex-end",
                  maxWidth: "75%",
                  padding: "16px 24px",
                  backgroundColor: "#E8DEF8",
                  borderRadius: "20px 20px 4px 20px",
                  fontSize: 18,
                  fontWeight: 500,
                  color: "#1A1A1A",
                  lineHeight: 1.6,
                  marginBottom: 24,
                }}
              >
                {typedQuestion}
                <BlinkCursor visible={!questionDone} />
              </div>
            )}

            {/* 로딩 인디케이터 */}
            {showLoading && (
              <LoadingDots frame={frame} startFrame={LOADING_START} />
            )}

            {/* AI 답변 */}
            {frame >= ANSWER_START && (
              <div
                style={{
                  maxWidth: "90%",
                  fontSize: 17,
                  fontWeight: 400,
                  color: "#333",
                  lineHeight: 1.8,
                }}
              >
                {answerLines.map((line, i) => {
                  const lineDelay = ANSWER_START + i * 18;
                  const lineAppear = spring({
                    frame: frame - lineDelay,
                    fps,
                    config: { damping: 30, stiffness: 120 },
                  });
                  // 볼드 처리
                  const parts = line.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <span
                      key={i}
                      style={{
                        opacity: Math.max(0, lineAppear),
                      }}
                    >
                      {parts.map((part, j) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                          return (
                            <strong key={j} style={{ color: "#1A1A1A", fontWeight: 700 }}>
                              {part.slice(2, -2)}
                            </strong>
                          );
                        }
                        return <span key={j}>{part}</span>;
                      })}
                    </span>
                  );
                })}

                {/* 출처 배지 */}
                {frame >= CITATION_START && (
                  <span style={{ marginLeft: 8 }}>
                    <CitationBadge num={1} frame={frame} delay={CITATION_START} fps={fps} />
                    <CitationBadge num={1} frame={frame} delay={CITATION_START + 6} fps={fps} />
                    <CitationBadge num={3} frame={frame} delay={CITATION_START + 12} fps={fps} />
                  </span>
                )}
              </div>
            )}
          </div>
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

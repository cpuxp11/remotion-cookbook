// ============================================================
// DemoScene — 디스코드 UI 데모
// 봇 메시지 + 사용자 입력 → ❌ → ✅ bounce
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { MOCK_MEMBERS } from "../data";

const DISCORD_BG = "#36393f";
const DISCORD_SIDEBAR = "#2f3136";
const DISCORD_INPUT_BG = "#40444b";
const DISCORD_TEXT = "#dcddde";
const DISCORD_MUTED = "#72767d";
const DISCORD_ACCENT = "#5865f2";

export const DemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  // 전체 UI 등장
  const uiAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 봇 메시지 등장
  const botMsgAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });

  // 멤버 목록 스태거
  const memberSprings = MOCK_MEMBERS.map((_, i) =>
    spring({ frame: frame - 40 - i * 8, fps, config: SPRING.snappy })
  );

  // 사용자 입력 타이핑 시뮬레이션 (frame 80~120)
  const inputText = "#인증 오늘 공부했습니다!";
  const typingProgress = interpolate(frame, [80, 120], [0, inputText.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayedText = inputText.slice(0, Math.floor(typingProgress));
  const showCursor = frame >= 80 && frame <= 130 && Math.floor(frame / 8) % 2 === 0;

  // ❌ → ✅ flip (frame 130~145)
  const flipProgress = spring({ frame: frame - 130, fps, config: SPRING.bouncy });
  const flipChecked = flipProgress > 0.5;

  // 입력창 등장
  const inputAppear = spring({ frame: frame - 70, fps, config: SPRING.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 160px",
        }}
      >
        {/* Discord 창 컨테이너 */}
        <div
          style={{
            width: 900,
            height: 760,
            backgroundColor: DISCORD_BG,
            borderRadius: 12,
            overflow: "hidden",
            display: "flex",
            opacity: Math.max(0, uiAppear),
            transform: `scale(${Math.max(0.9, uiAppear)})`,
            boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
          }}
        >
          {/* 사이드바 */}
          <div
            style={{
              width: 180,
              backgroundColor: DISCORD_SIDEBAR,
              padding: "16px 0",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div style={{ padding: "8px 16px", color: DISCORD_MUTED, fontSize: 22, fontWeight: 700, letterSpacing: "0.08em", fontFamily: FONT.pretendard }}>
              # 인증방
            </div>
            <div style={{ padding: "6px 16px", color: DISCORD_ACCENT, fontSize: 20, backgroundColor: "rgba(88,101,242,0.1)", borderRadius: 4, fontFamily: FONT.pretendard }}>
              # 인증방
            </div>
            <div style={{ padding: "6px 16px", color: DISCORD_MUTED, fontSize: 20, fontFamily: FONT.pretendard }}>
              # 일반
            </div>
            <div style={{ padding: "6px 16px", color: DISCORD_MUTED, fontSize: 20, fontFamily: FONT.pretendard }}>
              # 공지
            </div>
          </div>

          {/* 메인 채팅 영역 */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "20px 20px 12px",
            }}
          >
            {/* 채널 헤더 */}
            <div
              style={{
                borderBottom: `1px solid rgba(255,255,255,0.06)`,
                paddingBottom: 12,
                marginBottom: 16,
                color: DISCORD_TEXT,
                fontSize: 24,
                fontWeight: 700,
                fontFamily: FONT.pretendard,
              }}
            >
              # 인증방
            </div>

            {/* 봇 메시지 */}
            <div
              style={{
                opacity: Math.max(0, botMsgAppear),
                transform: `translateY(${(1 - botMsgAppear) * 12}px)`,
                display: "flex",
                gap: 14,
                marginBottom: 20,
              }}
            >
              {/* 봇 아바타 */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  backgroundColor: DISCORD_ACCENT,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  flexShrink: 0,
                }}
              >
                🤖
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                  <span style={{ color: DISCORD_ACCENT, fontSize: 20, fontWeight: 700, fontFamily: FONT.pretendard }}>
                    인증봇
                  </span>
                  <span style={{ color: DISCORD_MUTED, fontSize: 16, fontFamily: FONT.pretendard }}>
                    오늘 9:00 AM
                  </span>
                </div>

                {/* 멤버 목록 */}
                <div
                  style={{
                    backgroundColor: "rgba(0,0,0,0.2)",
                    borderRadius: 8,
                    padding: "12px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <div style={{ color: DISCORD_TEXT, fontSize: 18, fontWeight: 600, marginBottom: 4, fontFamily: FONT.pretendard }}>
                    📋 오늘의 인증 현황
                  </div>
                  {MOCK_MEMBERS.map((member, i) => {
                    const s = memberSprings[i];
                    const isTarget = i === 0; // 첫 번째 멤버가 인증할 것
                    return (
                      <div
                        key={member.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          opacity: Math.max(0, s),
                          transform: `translateX(${(1 - Math.max(0, s)) * -12}px)`,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 20,
                            transform: isTarget && flipChecked
                              ? `scale(${1 + flipProgress * 0.2})`
                              : "scale(1)",
                          }}
                        >
                          {isTarget && flipChecked ? "✅" : "❌"}
                        </span>
                        <span style={{ color: DISCORD_TEXT, fontSize: 18, fontFamily: FONT.pretendard }}>
                          {member.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 공간 채우기 */}
            <div style={{ flex: 1 }} />

            {/* 입력창 */}
            <div
              style={{
                opacity: Math.max(0, inputAppear),
                transform: `translateY(${(1 - inputAppear) * 16}px)`,
              }}
            >
              <div
                style={{
                  backgroundColor: DISCORD_INPUT_BG,
                  borderRadius: 8,
                  padding: "12px 16px",
                  color: frame >= 80 ? DISCORD_TEXT : DISCORD_MUTED,
                  fontSize: 20,
                  fontFamily: FONT.pretendard,
                  minHeight: 48,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {frame < 80 ? (
                  <span style={{ color: DISCORD_MUTED }}>메시지 보내기 #인증방</span>
                ) : (
                  <span>
                    {displayedText}
                    {showCursor && (
                      <span style={{ color: DISCORD_TEXT, borderRight: `2px solid ${DISCORD_TEXT}` }}>&nbsp;</span>
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 오른쪽 라벨 설명 */}
        <div
          style={{
            position: "absolute",
            right: 80,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            opacity: Math.max(0, spring({ frame: frame - 50, fps, config: SPRING.smooth })),
          }}
        >
          <div
            style={{
              fontSize: type.label,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: FONT.pretendard,
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            실시간<br />체크 변환
          </div>
          <div style={{ fontSize: 48, textAlign: "center" }}>❌ → ✅</div>
        </div>
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

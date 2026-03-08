// ============================================================
// Step3Scene — STEP 3. 코드 설정 & 실행
// 터미널 타이핑 애니메이션 + [OK] 출력
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain } from "../../shared/components";
import { STEP3_COMMANDS, STEP3_OUTPUT } from "../data";

const TERMINAL_BG = "#1e1e1e";
const TERMINAL_GREEN = "#4AC97E";
const TERMINAL_YELLOW = "#FFE234";
const TERMINAL_PROMPT = "#4A90D9";

export const Step3Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  const badgeAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });
  const titleAppear = spring({ frame: frame - 20, fps, config: SPRING.snappy });
  const lineW = interpolate(
    spring({ frame: frame - 30, fps, config: SPRING.smooth }),
    [0, 1],
    [0, 480]
  );

  // 터미널 창 등장
  const terminalAppear = spring({ frame: frame - 40, fps, config: SPRING.snappy });

  // 첫 번째 명령어 타이핑 (frame 55~90)
  const cmd1 = STEP3_COMMANDS[0];
  const typing1Progress = interpolate(frame, [55, 90], [0, cmd1.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayed1 = cmd1.slice(0, Math.floor(typing1Progress));

  // 두 번째 명령어 타이핑 (frame 100~130)
  const cmd2 = STEP3_COMMANDS[1];
  const typing2Progress = interpolate(frame, [100, 130], [0, cmd2.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayed2 = cmd2.slice(0, Math.floor(typing2Progress));

  // 출력 라인 등장 (frame 140)
  const outputAppear = spring({ frame: frame - 140, fps, config: SPRING.snappy });

  // 체크마크 등장 (frame 155)
  const checkAppear = spring({ frame: frame - 155, fps, config: SPRING.bouncy });

  const showCursor1 = frame >= 55 && frame < 100 && Math.floor(frame / 7) % 2 === 0;
  const showCursor2 = frame >= 100 && frame < 140 && Math.floor(frame / 7) % 2 === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 160px",
        }}
      >
        {/* STEP 배지 */}
        <div
          style={{
            display: "inline-flex",
            marginBottom: 24,
            opacity: Math.max(0, badgeAppear),
            transform: `translateX(${(1 - badgeAppear) * -20}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: colors.accent,
              color: colors.bg,
              fontSize: type.caption,
              fontWeight: 900,
              fontFamily: FONT.pretendard,
              padding: "6px 20px",
              borderRadius: 4,
              letterSpacing: "0.12em",
            }}
          >
            STEP 3
          </div>
        </div>

        {/* 타이틀 */}
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            fontFamily: FONT.pretendard,
            letterSpacing: "-0.03em",
            marginBottom: 16,
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 16}px)`,
          }}
        >
          코드 설정 & 실행
        </div>

        {/* accent 라인 */}
        <div
          style={{
            width: lineW,
            height: 5,
            backgroundColor: colors.accent,
            borderRadius: 3,
            marginBottom: 48,
          }}
        />

        {/* 터미널 창 */}
        <div
          style={{
            backgroundColor: TERMINAL_BG,
            borderRadius: 12,
            overflow: "hidden",
            opacity: Math.max(0, terminalAppear),
            transform: `scale(${Math.max(0.95, terminalAppear)})`,
            boxShadow: "0 16px 64px rgba(0,0,0,0.6)",
          }}
        >
          {/* 터미널 헤더 */}
          <div
            style={{
              backgroundColor: "#2d2d2d",
              padding: "12px 20px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#febc2e" }} />
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#28c840" }} />
            <span style={{ marginLeft: 12, color: "#888", fontSize: 18, fontFamily: FONT.mono }}>
              terminal
            </span>
          </div>

          {/* 터미널 본문 */}
          <div
            style={{
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              minHeight: 240,
            }}
          >
            {/* 명령어 1 */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: TERMINAL_PROMPT, fontFamily: FONT.mono, fontSize: 28, fontWeight: 700 }}>$</span>
              <span style={{ color: TERMINAL_YELLOW, fontFamily: FONT.mono, fontSize: 28 }}>
                {displayed1}
                {showCursor1 && <span style={{ borderRight: `2px solid ${TERMINAL_YELLOW}` }}>&nbsp;</span>}
              </span>
            </div>

            {/* 명령어 2 (frame 100 이후) */}
            {frame >= 100 && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: TERMINAL_PROMPT, fontFamily: FONT.mono, fontSize: 28, fontWeight: 700 }}>$</span>
                <span style={{ color: TERMINAL_YELLOW, fontFamily: FONT.mono, fontSize: 28 }}>
                  {displayed2}
                  {showCursor2 && <span style={{ borderRight: `2px solid ${TERMINAL_YELLOW}` }}>&nbsp;</span>}
                </span>
              </div>
            )}

            {/* 출력 라인 */}
            {frame >= 140 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: Math.max(0, outputAppear),
                  transform: `translateX(${(1 - Math.max(0, outputAppear)) * -16}px)`,
                }}
              >
                <span
                  style={{
                    color: TERMINAL_GREEN,
                    fontFamily: FONT.mono,
                    fontSize: 28,
                    fontWeight: 700,
                  }}
                >
                  {STEP3_OUTPUT}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 완료 체크마크 */}
        {frame >= 155 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              marginTop: 40,
              opacity: Math.max(0, checkAppear),
              transform: `scale(${Math.max(0, checkAppear)})`,
            }}
          >
            <span style={{ fontSize: 56 }}>✅</span>
            <span
              style={{
                fontSize: type.subtitle,
                fontWeight: 700,
                color: colors.safe,
                fontFamily: FONT.pretendard,
              }}
            >
              봇이 온라인 상태가 됩니다!
            </span>
          </div>
        )}
      </AbsoluteFill>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

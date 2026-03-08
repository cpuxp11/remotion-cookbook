// ============================================================
// DailyCompareScene — SplitScreen으로 하루 일과 좌우 비교
// CoffeePrice에는 없던 SplitScreen 컴포넌트 첫 사용!
// 왼쪽=서울, 오른쪽=도쿄, 시간대별 스태거 등장
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { SplitScreen, FilmGrain } from "../../shared/components";
import { DAILY_TIMELINE, SEOUL_COLOR, TOKYO_COLOR } from "../data";

// ── 서울 패널 ───────────────────────────────────────────
const SeoulPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: colors.bg,
        padding: "80px 60px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 헤더 */}
      <div
        style={{
          fontSize: type.title,
          fontWeight: 900,
          color: SEOUL_COLOR,
          fontFamily: FONT.pretendard,
          marginBottom: 48,
          letterSpacing: "-0.02em",
        }}
      >
        SEOUL
      </div>

      {/* 타임라인 */}
      {DAILY_TIMELINE.map((slot, i) => {
        const appear = spring({
          frame: frame - 30 - i * 12,
          fps,
          config: SPRING.snappy,
        });
        return (
          <div
            key={slot.time}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginBottom: 24,
              opacity: Math.max(0, appear),
              transform: `translateX(${(1 - Math.max(0, appear)) * -30}px)`,
              fontFamily: FONT.pretendard,
            }}
          >
            {/* 시간 */}
            <span
              style={{
                fontSize: type.label,
                fontWeight: 700,
                color: SEOUL_COLOR,
                minWidth: 100,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {slot.time}
            </span>
            {/* 내용 */}
            <span
              style={{
                fontSize: type.body,
                fontWeight: 600,
                color: colors.text,
              }}
            >
              {slot.seoul}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ── 도쿄 패널 ───────────────────────────────────────────
const TokyoPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "youtube");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#111111",
        padding: "80px 60px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 헤더 */}
      <div
        style={{
          fontSize: type.title,
          fontWeight: 900,
          color: TOKYO_COLOR,
          fontFamily: FONT.pretendard,
          marginBottom: 48,
          letterSpacing: "-0.02em",
        }}
      >
        TOKYO
      </div>

      {/* 타임라인 */}
      {DAILY_TIMELINE.map((slot, i) => {
        const appear = spring({
          frame: frame - 40 - i * 12,
          fps,
          config: SPRING.snappy,
        });
        return (
          <div
            key={slot.time}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginBottom: 24,
              opacity: Math.max(0, appear),
              transform: `translateX(${(1 - Math.max(0, appear)) * 30}px)`,
              fontFamily: FONT.pretendard,
            }}
          >
            {/* 시간 */}
            <span
              style={{
                fontSize: type.label,
                fontWeight: 700,
                color: TOKYO_COLOR,
                minWidth: 100,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {slot.time}
            </span>
            {/* 내용 */}
            <span
              style={{
                fontSize: type.body,
                fontWeight: 600,
                color: colors.text,
              }}
            >
              {slot.tokyo}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ── 메인 ────────────────────────────────────────────────
export const DailyCompareScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <SplitScreen
        left={<SeoulPanel />}
        right={<TokyoPanel />}
        leftLabel="SEOUL"
        rightLabel="TOKYO"
        splitRatio={0.5}
        animation="reveal"
        theme="dark"
        platform="youtube"
        delay={5}
        showDivider
      />
      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

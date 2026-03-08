import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1 = spring({ frame, fps, config: { damping: 20, stiffness: 150 } });
  const line2 = spring({ frame: frame - 40, fps, config: { damping: 12, stiffness: 100 } });
  const line3 = spring({ frame: frame - 90, fps, config: { damping: 20, stiffness: 180 } });
  const line4 = spring({ frame: frame - 140, fps, config: { damping: 20, stiffness: 200 } });
  const underline = spring({ frame: frame - 100, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        textAlign: "center",
        padding: "0 200px",
      }}
    >
      {/* 첫 번째 문장 */}
      <div
        style={{
          opacity: line1,
          transform: `translateY(${(1 - line1) * 30}px)`,
          fontSize: 36,
          color: COLORS.textMuted,
          fontWeight: 400,
          marginBottom: 24,
        }}
      >
        그래서 청년들은
      </div>

      {/* 핵심 단어 */}
      <div
        style={{
          opacity: line2,
          transform: `scale(${0.7 + line2 * 0.3})`,
          fontSize: 140,
          fontWeight: 900,
          color: COLORS.text,
          lineHeight: 1,
          marginBottom: 40,
        }}
      >
        포기
        <span style={{ color: COLORS.accent }}>했다</span>
      </div>

      {/* 언더라인 */}
      <div
        style={{
          width: `${underline * 480}px`,
          height: 5,
          backgroundColor: COLORS.accent,
          borderRadius: 3,
          marginBottom: 56,
        }}
      />

      {/* 포자세대 설명 */}
      <div
        style={{
          opacity: line3,
          transform: `translateY(${(1 - line3) * 20}px)`,
          fontSize: 52,
          fontWeight: 800,
          color: COLORS.accent,
          marginBottom: 20,
          letterSpacing: "0.05em",
        }}
      >
        포자세대
      </div>

      <div
        style={{
          opacity: line3,
          fontSize: 28,
          color: COLORS.textMuted,
          marginBottom: 48,
        }}
      >
        포기(抛棄) + 자세(姿勢) = 체념을 삶의 방식으로 삼은 세대
      </div>

      {/* 마지막 메시지 */}
      <div
        style={{
          opacity: line4,
          transform: `translateY(${(1 - line4) * 16}px)`,
          fontSize: 28,
          color: COLORS.textMuted,
          lineHeight: 1.7,
          maxWidth: 900,
          textAlign: "center",
        }}
      >
        집은 더 이상 <span style={{ color: COLORS.text }}>'사는 곳'</span>이 아니다.
        <br />
        자산이 됐고, 청년들은 그 게임에서{" "}
        <span style={{ color: COLORS.danger, fontWeight: 700 }}>배제</span>됐다.
      </div>
    </AbsoluteFill>
  );
};

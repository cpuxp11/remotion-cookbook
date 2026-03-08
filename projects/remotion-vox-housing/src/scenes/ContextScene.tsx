import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

export const ContextScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftAppear = spring({ frame, fps, config: { damping: 20, stiffness: 150 } });
  const rightAppear = spring({ frame: frame - 20, fps, config: { damping: 20, stiffness: 150 } });
  const dividerAppear = spring({ frame: frame - 40, fps, config: { damping: 200 } });
  const pirAppear = spring({ frame: frame - 80, fps, config: { damping: 12, stiffness: 120 } });
  const labelAppear = spring({ frame: frame - 120, fps, config: { damping: 20, stiffness: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        padding: "0 120px",
      }}
    >
      {/* 상단 타이틀 */}
      <div
        style={{
          opacity: leftAppear,
          fontSize: 36,
          color: COLORS.textMuted,
          letterSpacing: "0.1em",
          marginBottom: 60,
          textTransform: "uppercase",
        }}
      >
        PIR — Price to Income Ratio
      </div>

      {/* 두 수치 비교 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 80,
          width: "100%",
          justifyContent: "center",
        }}
      >
        {/* 집값 */}
        <div
          style={{
            opacity: leftAppear,
            transform: `translateX(${(1 - leftAppear) * -60}px)`,
            textAlign: "center",
            flex: 1,
          }}
        >
          <div style={{ fontSize: 28, color: COLORS.textMuted, marginBottom: 16 }}>서울 아파트 중위가</div>
          <div style={{ fontSize: 120, fontWeight: 900, color: COLORS.danger, lineHeight: 1 }}>
            10억
          </div>
          <div style={{ fontSize: 28, color: COLORS.textMuted, marginTop: 12 }}>원</div>
        </div>

        {/* 구분선 */}
        <div
          style={{
            width: 2,
            height: `${dividerAppear * 280}px`,
            backgroundColor: COLORS.border,
            flexShrink: 0,
          }}
        />

        {/* 소득 */}
        <div
          style={{
            opacity: rightAppear,
            transform: `translateX(${(1 - rightAppear) * 60}px)`,
            textAlign: "center",
            flex: 1,
          }}
        >
          <div style={{ fontSize: 28, color: COLORS.textMuted, marginBottom: 16 }}>청년 중위 연소득</div>
          <div style={{ fontSize: 120, fontWeight: 900, color: COLORS.safe, lineHeight: 1 }}>
            3,200
          </div>
          <div style={{ fontSize: 28, color: COLORS.textMuted, marginTop: 12 }}>만원</div>
        </div>
      </div>

      {/* PIR 결과 */}
      <div
        style={{
          marginTop: 70,
          opacity: pirAppear,
          transform: `scale(${0.8 + pirAppear * 0.2})`,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.accent,
            color: "#000",
            fontSize: 28,
            fontWeight: 800,
            padding: "10px 28px",
            borderRadius: 6,
          }}
        >
          PIR
        </div>
        <div style={{ fontSize: 100, fontWeight: 900, color: COLORS.accent }}>31.2</div>
        <div style={{ fontSize: 36, color: COLORS.text }}>배</div>
      </div>

      {/* 설명 */}
      <div
        style={{
          opacity: labelAppear,
          fontSize: 26,
          color: COLORS.textMuted,
          marginTop: 28,
          textAlign: "center",
        }}
      >
        OECD 평균 8~10배 · 뉴욕 10배 · 도쿄 14배
      </div>
    </AbsoluteFill>
  );
};

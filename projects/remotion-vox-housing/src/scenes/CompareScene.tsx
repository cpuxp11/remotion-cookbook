import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, PIR_DATA } from "../constants";

export const CompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAppear = spring({ frame, fps, config: { damping: 20, stiffness: 200 } });
  const maxPIR = Math.max(...PIR_DATA.map((d) => d.pir));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
        padding: "0 160px",
      }}
    >
      {/* 타이틀 */}
      <div
        style={{
          opacity: titleAppear,
          fontSize: 40,
          fontWeight: 700,
          color: COLORS.text,
          marginBottom: 60,
        }}
      >
        주요 도시 PIR 비교{" "}
        <span style={{ fontSize: 24, color: COLORS.textMuted, fontWeight: 400 }}>
          (집값 ÷ 연소득, 2024)
        </span>
      </div>

      {/* 바 차트 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 32, width: "100%" }}>
        {PIR_DATA.map((d, i) => {
          const barAppear = spring({
            frame: frame - i * 18,
            fps,
            config: { damping: 20, stiffness: 180 },
          });
          const isSeoul = d.city === "서울";
          const barColor = isSeoul ? COLORS.danger : COLORS.textMuted;
          const barMaxWidth = 900;

          return (
            <div key={d.city} style={{ display: "flex", alignItems: "center", gap: 28 }}>
              {/* 도시명 */}
              <div
                style={{
                  width: 140,
                  fontSize: isSeoul ? 34 : 28,
                  fontWeight: isSeoul ? 800 : 400,
                  color: isSeoul ? COLORS.text : COLORS.textMuted,
                  textAlign: "right",
                  flexShrink: 0,
                  opacity: barAppear,
                }}
              >
                {d.country} {d.city}
              </div>

              {/* 바 */}
              <div
                style={{
                  height: isSeoul ? 52 : 40,
                  width: `${barAppear * (d.pir / maxPIR) * barMaxWidth}px`,
                  backgroundColor: barColor,
                  borderRadius: 4,
                  flexShrink: 0,
                  opacity: isSeoul ? 1 : 0.6,
                }}
              />

              {/* 수치 */}
              <div
                style={{
                  opacity: barAppear,
                  fontSize: isSeoul ? 34 : 26,
                  fontWeight: isSeoul ? 800 : 400,
                  color: isSeoul ? COLORS.danger : COLORS.textMuted,
                  flexShrink: 0,
                }}
              >
                {d.pir}
                {isSeoul && (
                  <span style={{ fontSize: 22, color: COLORS.accent, marginLeft: 12 }}>
                    ← 세계 최고 수준
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

const LightningBolt: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width="48" height="80" viewBox="0 0 60 100">
    <clipPath id="bolt-clip-outro">
      <rect x="0" y="0" width="60" height={100 * Math.max(0, progress)} />
    </clipPath>
    <path
      d="M38 0 L8 52 L30 52 L22 100 L52 48 L30 48 Z"
      fill={COLORS.accent}
      clipPath="url(#bolt-clip-outro)"
    />
  </svg>
);

export const HOCOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ⚡ 번개 드로우
  const boltProgress = spring({ frame, fps, config: { damping: 200 } });

  // "HIGH OUTPUT" (10~35f)
  const line1 = spring({ frame: frame - 10, fps, config: { damping: 20, stiffness: 150 } });

  // "IS NOW" (25~50f)
  const line2 = spring({ frame: frame - 25, fps, config: { damping: 20, stiffness: 150 } });

  // "응원합니다" (40~65f)
  const cheer = spring({ frame: frame - 40, fps, config: { damping: 20, stiffness: 150 } });

  // 하단 강조 바
  const barGrow = spring({ frame: frame - 55, fps, config: { damping: 200 } });

  // URL
  const urlAppear = interpolate(frame, [60, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* ⚡ */}
      <div style={{ marginBottom: 20 }}>
        <LightningBolt progress={boltProgress} />
      </div>

      {/* HIGH OUTPUT */}
      <div
        style={{
          opacity: Math.max(0, line1),
          transform: `translateY(${(1 - line1) * 24}px)`,
          fontSize: 96,
          fontWeight: 900,
          color: COLORS.text,
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        HIGH OUTPUT
      </div>

      {/* IS NOW */}
      <div
        style={{
          opacity: Math.max(0, line2),
          transform: `translateY(${(1 - line2) * 24}px)`,
          fontSize: 96,
          fontWeight: 900,
          color: COLORS.accent,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          marginBottom: 32,
        }}
      >
        IS NOW.
      </div>

      {/* 강조 바 */}
      <div
        style={{
          width: `${Math.max(0, barGrow) * 320}px`,
          height: 4,
          backgroundColor: COLORS.accent,
          borderRadius: 2,
          marginBottom: 28,
        }}
      />

      {/* 응원합니다 */}
      <div
        style={{
          opacity: Math.max(0, cheer),
          transform: `translateY(${(1 - cheer) * 16}px)`,
          fontSize: 36,
          fontWeight: 500,
          color: COLORS.textMuted,
          letterSpacing: "0.1em",
        }}
      >
        해커톤 참가자 모두를 응원합니다
      </div>

      {/* URL */}
      <div
        style={{
          opacity: urlAppear * 0.5,
          fontSize: 20,
          color: COLORS.textMuted,
          marginTop: 16,
          letterSpacing: "0.05em",
        }}
      >
        highoutput.club
      </div>
    </AbsoluteFill>
  );
};

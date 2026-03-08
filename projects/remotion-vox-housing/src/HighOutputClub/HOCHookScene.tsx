import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

// ⚡ 번개 SVG - HOC 시각적 앵커
const LightningBolt: React.FC<{ progress: number }> = ({ progress }) => (
  <svg width="60" height="100" viewBox="0 0 60 100">
    <clipPath id="bolt-clip-hook">
      <rect x="0" y="0" width="60" height={100 * Math.max(0, progress)} />
    </clipPath>
    <path
      d="M38 0 L8 52 L30 52 L22 100 L52 48 L30 48 Z"
      fill={COLORS.accent}
      clipPath="url(#bolt-clip-hook)"
    />
  </svg>
);

export const HOCHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 스터터 효과 (VOX 핵심 - 12fps 질감)
  const stutterFrame = Math.floor(frame / 2) * 2;

  // ⚡ 번개 드로우 (0~20f)
  const boltProgress = spring({ frame, fps, config: { damping: 200 } });

  // "48" 카운터 (10~60f)
  const counter = interpolate(stutterFrame, [10, 60], [0, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const displayHours = Math.round(counter);

  // 상단 레이블 (15~35f)
  const labelAppear = spring({ frame: frame - 15, fps, config: { damping: 20, stiffness: 150 } });

  // 서브텍스트 1 (50~70f)
  const sub1Appear = spring({ frame: frame - 50, fps, config: { damping: 20, stiffness: 150 } });

  // 서브텍스트 2 (70~90f)
  const sub2Appear = spring({ frame: frame - 70, fps, config: { damping: 20, stiffness: 150 } });

  // 강조 바 (80~100f)
  const barAppear = spring({ frame: frame - 80, fps, config: { damping: 200 } });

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
      {/* ⚡ 번개 (시각적 앵커) */}
      <div style={{ marginBottom: 16 }}>
        <LightningBolt progress={boltProgress} />
      </div>

      {/* 상단 레이블 */}
      <div
        style={{
          opacity: Math.max(0, labelAppear),
          transform: `translateY(${(1 - labelAppear) * 20}px)`,
          fontSize: 28,
          color: COLORS.textMuted,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: 24,
          fontWeight: 600,
        }}
      >
        HIGH OUTPUT CLUB HACKATHON
      </div>

      {/* 메인 카운터: 48 */}
      <div
        style={{
          fontSize: 280,
          fontWeight: 900,
          color: COLORS.accent,
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          opacity: Math.max(0, boltProgress),
        }}
      >
        {displayHours}
        <span style={{ fontSize: 80, color: COLORS.text, marginLeft: 16 }}>시간</span>
      </div>

      {/* 서브 설명 1 */}
      <div
        style={{
          opacity: Math.max(0, sub1Appear),
          transform: `translateY(${(1 - sub1Appear) * 20}px)`,
          fontSize: 36,
          color: COLORS.text,
          marginTop: 32,
          fontWeight: 500,
        }}
      >
        아이디어를 실제 제품으로 만들어낸 시간
      </div>

      {/* 서브 설명 2 */}
      <div
        style={{
          opacity: Math.max(0, sub2Appear),
          transform: `translateY(${(1 - sub2Appear) * 20}px)`,
          fontSize: 28,
          color: COLORS.textMuted,
          marginTop: 16,
          fontWeight: 400,
        }}
      >
        생각만 하는 사람은 없다. 여기선 전부 만든다.
      </div>

      {/* 강조 바 */}
      <div
        style={{
          width: `${Math.max(0, barAppear) * 240}px`,
          height: 4,
          backgroundColor: COLORS.accent,
          marginTop: 36,
          borderRadius: 2,
        }}
      />
    </AbsoluteFill>
  );
};

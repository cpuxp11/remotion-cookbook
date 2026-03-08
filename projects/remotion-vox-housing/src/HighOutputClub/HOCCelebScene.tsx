import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

const LightningBolt: React.FC<{ progress: number; size?: number }> = ({ progress, size = 36 }) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 60 96">
    <clipPath id="bolt-clip-celeb">
      <rect x="0" y="0" width="60" height={96 * Math.max(0, progress)} />
    </clipPath>
    <path
      d="M38 0 L8 52 L30 52 L22 96 L52 44 L30 44 Z"
      fill={COLORS.accent}
      clipPath="url(#bolt-clip-celeb)"
    />
  </svg>
);

export const HOCCelebScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ⚡ 번개 즉시 등장
  const boltPop = spring({ frame, fps, config: { damping: 8, stiffness: 200 } });

  // "HIGH OUTPUT CLUB" (5~30f)
  const brandAppear = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 150 } });

  // "해커톤" 레이블 (20~45f)
  const hackLabel = spring({ frame: frame - 20, fps, config: { damping: 20, stiffness: 150 } });

  // 메인 메시지 (35~60f)
  const mainMsg = spring({ frame: frame - 35, fps, config: { damping: 20, stiffness: 150 } });

  // 서브 메시지 (55~80f)
  const subMsg = spring({ frame: frame - 55, fps, config: { damping: 20, stiffness: 150 } });

  // 강조 바 (70~100f)
  const barGrow = spring({ frame: frame - 70, fps, config: { damping: 200 } });

  // 하단 태그 (80~110f)
  const tagAppear = spring({ frame: frame - 80, fps, config: { damping: 20, stiffness: 150 } });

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
      {/* 번개 + 브랜드명 가로 배치 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          opacity: Math.max(0, brandAppear),
          transform: `translateY(${(1 - brandAppear) * 20}px)`,
          marginBottom: 12,
        }}
      >
        <LightningBolt progress={boltPop} size={28} />
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: COLORS.accent,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
          }}
        >
          HIGH OUTPUT CLUB
        </span>
        <LightningBolt progress={boltPop} size={28} />
      </div>

      {/* HACKATHON 레이블 */}
      <div
        style={{
          opacity: Math.max(0, hackLabel),
          transform: `translateY(${(1 - hackLabel) * 20}px)`,
          fontSize: 22,
          color: COLORS.textMuted,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginBottom: 40,
        }}
      >
        HACKATHON 2025
      </div>

      {/* 메인 메시지 */}
      <div
        style={{
          opacity: Math.max(0, mainMsg),
          transform: `translateY(${(1 - mainMsg) * 20}px)`,
          fontSize: 72,
          fontWeight: 900,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.15,
        }}
      >
        참가자 여러분,<br />
        <span style={{ color: COLORS.accent }}>정말 대단합니다.</span>
      </div>

      {/* 서브 메시지 */}
      <div
        style={{
          opacity: Math.max(0, subMsg),
          transform: `translateY(${(1 - subMsg) * 20}px)`,
          fontSize: 32,
          color: COLORS.textMuted,
          marginTop: 28,
          fontWeight: 400,
          textAlign: "center",
        }}
      >
        48시간 동안 직접 만들어낸 사람들
      </div>

      {/* 강조 바 */}
      <div
        style={{
          width: `${Math.max(0, barGrow) * 280}px`,
          height: 4,
          backgroundColor: COLORS.accent,
          marginTop: 36,
          borderRadius: 2,
        }}
      />

      {/* 해시태그 */}
      <div
        style={{
          opacity: Math.max(0, tagAppear) * 0.6,
          fontSize: 22,
          color: COLORS.textMuted,
          marginTop: 20,
          letterSpacing: "0.05em",
        }}
      >
        #HighOutputHackathon
      </div>
    </AbsoluteFill>
  );
};

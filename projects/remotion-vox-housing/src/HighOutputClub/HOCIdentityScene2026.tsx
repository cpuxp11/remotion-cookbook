import React from "react";
import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

const StatItem: React.FC<{ value: string; label: string; delay: number }> = ({ value, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 140 } });

  return (
    <div
      style={{
        opacity: Math.max(0, appear),
        transform: `translateY(${(1 - appear) * 20}px)`,
        textAlign: "center",
        flex: 1,
      }}
    >
      <div style={{ fontSize: 56, fontWeight: 900, color: COLORS.accent, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: 20, fontWeight: 500, color: "rgba(255,255,255,0.55)", marginTop: 6, letterSpacing: "0.08em" }}>
        {label}
      </div>
    </div>
  );
};

export const HOCIdentityScene2026: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 카드 팡 등장 (0~20f)
  const cardPop = spring({ frame, fps, config: { damping: 10, stiffness: 180 } });

  // HOC 타이틀 (10~30f)
  const titleAppear = spring({ frame: frame - 10, fps, config: { damping: 20, stiffness: 160 } });

  // 번개 밑줄 (20~50f)
  const underlineGrow = interpolate(frame, [20, 55], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // 슬로건 (35~55f)
  const sloganAppear = spring({ frame: frame - 35, fps, config: { damping: 20, stiffness: 130 } });

  // 구분선 (50~70f)
  const dividerGrow = spring({ frame: frame - 50, fps, config: { damping: 200 } });

  // 스탯 항목들 (55~95f, 각 15f 간격)
  // StatItem 내부에서 처리

  // 하단 태그 (90~110f)
  const tagAppear = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* 배경 방사형 빛 */}
      <div style={{
        position: "absolute",
        width: 900,
        height: 900,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 65%)",
      }} />

      {/* 메인 카드 */}
      <div
        style={{
          width: 780,
          background: "rgba(255,255,255,0.06)",
          border: "1.5px solid rgba(255,255,255,0.18)",
          borderRadius: 24,
          padding: "52px 56px 44px",
          transform: `scale(${Math.max(0, cardPop)})`,
          opacity: Math.max(0, cardPop),
          backdropFilter: "blur(8px)",
        }}
      >
        {/* 번개 아이콘 */}
        <div style={{ marginBottom: 20 }}>
          <svg width={40} height={66} viewBox="0 0 60 100">
            <clipPath id="bolt-id">
              <rect x="0" y="0" width="60" height={100 * underlineGrow} />
            </clipPath>
            <path
              d="M38 0 L8 52 L30 52 L22 100 L52 48 L30 48 Z"
              fill={COLORS.accent}
              clipPath="url(#bolt-id)"
            />
          </svg>
        </div>

        {/* HOC 타이틀 */}
        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - titleAppear) * 20}px)`,
            fontSize: 64,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            marginBottom: 4,
          }}
        >
          HIGH OUTPUT
          <br />
          CLUB
        </div>

        {/* 슬로건 */}
        <div
          style={{
            opacity: Math.max(0, sloganAppear),
            transform: `translateX(${(1 - sloganAppear) * -16}px)`,
            fontSize: 26,
            fontWeight: 500,
            color: COLORS.accent,
            letterSpacing: "0.06em",
            marginTop: 10,
            marginBottom: 32,
          }}
        >
          결국 해내는 사람들
        </div>

        {/* 구분선 */}
        <div
          style={{
            width: `${Math.max(0, dividerGrow) * 100}%`,
            height: 1,
            background: "rgba(255,255,255,0.18)",
            marginBottom: 32,
          }}
        />

        {/* 스탯 3개 */}
        <div style={{ display: "flex", gap: 0, alignItems: "flex-start" }}>
          <StatItem value="800+" label="누적 멤버" delay={55} />
          <div style={{ width: 1, background: "rgba(255,255,255,0.15)", alignSelf: "stretch" }} />
          <StatItem value="34기" label="진행 코호트" delay={70} />
          <div style={{ width: 1, background: "rgba(255,255,255,0.15)", alignSelf: "stretch" }} />
          <StatItem value="70+" label="오늘 해커들" delay={85} />
        </div>

        {/* 태그 */}
        <div
          style={{
            opacity: tagAppear,
            marginTop: 32,
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          {["#DLB", "#발사후조준", "#해커톤2026"].map((tag) => (
            <span
              key={tag}
              style={{
                padding: "6px 14px",
                background: "rgba(255,226,52,0.12)",
                border: "1px solid rgba(255,226,52,0.30)",
                borderRadius: 100,
                fontSize: 18,
                color: COLORS.accent,
                fontWeight: 600,
                letterSpacing: "0.04em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 5 — 강사 소개: 최병찬
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { COLORS, FONT, TYPE, SPRING, SAFE } from "../theme";
import { INSTRUCTOR } from "../data";

export const Scene5Instructor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background reveal
  const bgScale = spring({ frame, fps, config: SPRING.smooth, delay: 0 });
  const bgOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  // Avatar ring pulse
  const ringScale = spring({ frame, fps, config: SPRING.bouncy, delay: 10 });

  // Name slam
  const nameScale = spring({ frame, fps, config: SPRING.bouncy, delay: 22 });
  const nameOpacity = interpolate(frame, [22, 36], [0, 1], { extrapolateRight: "clamp" });

  // Title slide up
  const titleSpring = spring({ frame, fps, config: SPRING.snappy, delay: 38 });
  const titleY = interpolate(titleSpring, [0, 1], [30, 0]);
  const titleOpacity = interpolate(frame, [38, 52], [0, 1], { extrapolateRight: "clamp" });

  // Stat cards stagger
  const statDelays = [58, 72, 86] as const;

  // Tagline
  const tagOpacity = interpolate(frame, [100, 118], [0, 1], { extrapolateRight: "clamp" });
  const tagY = interpolate(
    spring({ frame, fps, config: SPRING.smooth, delay: 100 }),
    [0, 1],
    [20, 0]
  );

  const stats = [
    { label: "누적 수강생", value: "1,000+" },
    { label: "취업 성공률", value: "91%" },
    { label: "강의 경력", value: "5년+" },
  ] as const;

  return (
    <AbsoluteFill style={{ background: COLORS.fg, fontFamily: FONT.family }}>
      {/* Top accent stripe */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: COLORS.accent,
        }}
      />

      {/* Diagonal background accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "55%",
          background: `linear-gradient(160deg, ${COLORS.accent} 0%, #FF8C5A 100%)`,
          opacity: bgOpacity,
          transform: `scaleY(${bgScale})`,
          transformOrigin: "top center",
          borderBottomLeftRadius: 60,
          borderBottomRightRadius: 60,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Label chip */}
        <div
          style={{
            background: "rgba(255,255,255,0.2)",
            borderRadius: 100,
            paddingLeft: 24,
            paddingRight: 24,
            paddingTop: 10,
            paddingBottom: 10,
            marginBottom: 40,
          }}
        >
          <span
            style={{
              fontSize: TYPE.caption,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "0.06em",
            }}
          >
            강사 소개
          </span>
        </div>

        {/* Avatar placeholder */}
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.15)",
            border: `5px solid ${COLORS.white}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
            transform: `scale(${ringScale})`,
            fontSize: 80,
          }}
        >
          👨‍💼
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: TYPE.title,
            fontWeight: 900,
            color: COLORS.white,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            marginBottom: 12,
            transform: `scale(${nameScale})`,
            opacity: nameOpacity,
          }}
        >
          {INSTRUCTOR.name}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: TYPE.label,
            fontWeight: 600,
            color: "rgba(255,255,255,0.85)",
            marginBottom: 60,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {INSTRUCTOR.title}
        </div>

        {/* Stat cards row */}
        <div
          style={{
            display: "flex",
            gap: 16,
            width: "100%",
            marginBottom: 40,
          }}
        >
          {stats.map((stat, i) => {
            const delay = statDelays[i];
            const statSpring = spring({ frame, fps, config: SPRING.snappy, delay });
            const statY = interpolate(statSpring, [0, 1], [40, 0]);
            const statOpacity = interpolate(frame, [delay, delay + 16], [0, 1], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={stat.label}
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 16,
                  padding: "20px 12px",
                  textAlign: "center",
                  opacity: statOpacity,
                  transform: `translateY(${statY}px)`,
                }}
              >
                <div
                  style={{
                    fontSize: TYPE.subtitle,
                    fontWeight: 900,
                    color: COLORS.accent,
                    lineHeight: 1,
                    marginBottom: 8,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: TYPE.caption,
                    fontWeight: 500,
                    color: COLORS.mutedLight,
                    lineHeight: 1.3,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tagline */}
        <div
          style={{
            background: COLORS.accent,
            borderRadius: 16,
            padding: "22px 32px",
            width: "100%",
            textAlign: "center",
            opacity: tagOpacity,
            transform: `translateY(${tagY}px)`,
          }}
        >
          <div
            style={{
              fontSize: TYPE.body,
              fontWeight: 700,
              color: COLORS.white,
              lineHeight: 1.4,
            }}
          >
            "{INSTRUCTOR.tagline}"
          </div>
        </div>
      </div>

      {/* Bottom accent stripe */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: COLORS.accent,
        }}
      />
    </AbsoluteFill>
  );
};

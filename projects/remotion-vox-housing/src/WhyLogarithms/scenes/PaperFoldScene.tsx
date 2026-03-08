import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTokens, SPRING } from "../../shared/tokens";
import { SplitTextReveal } from "../../shared/components/SplitTextReveal";
import { MathFormula } from "../../shared/components/MathFormula";
import { WHY_LOG } from "../data";

type FoldRow = {
  left: string;
  right: string;
  rightColor: string;
};

const FOLD_ROWS: FoldRow[] = [
  { left: "1번 접으면 →", right: "2장", rightColor: "" },
  { left: "2번 접으면 →", right: "4장", rightColor: "" },
  { left: "10번 접으면 →", right: "1,024장", rightColor: "accent" },
  { left: "42번 접으면 →", right: "달까지 닿는 두께", rightColor: "danger" },
];

export const PaperFoldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type, typeMath, font } = getTokens("dark", "youtube");

  // Bottom text (delay 120)
  const bottomSpring = spring({
    frame: frame - 120,
    fps,
    config: SPRING.snappy,
  });
  const bottomOpacity = Math.max(0, bottomSpring);
  const bottomY = (1 - Math.max(0, bottomSpring)) * 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        paddingLeft: layout.padX,
        paddingRight: layout.padX,
        paddingTop: layout.padY,
        paddingBottom: layout.padY,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
      }}
    >
      {/* Title */}
      <SplitTextReveal
        text="종이를 반으로 접으면"
        fontSize={type.title}
        fontWeight={700}
        color={colors.text}
        delay={0}
        align="center"
        theme="dark"
        platform="youtube"
      />

      {/* Fold rows */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        {FOLD_ROWS.map((row, i) => {
          const rowDelay = 30 + i * 30;
          const rowSpring = spring({
            frame: frame - rowDelay,
            fps,
            config: SPRING.snappy,
          });
          const rowOpacity = Math.max(0, rowSpring);
          const rowX = (1 - Math.max(0, rowSpring)) * -60;

          const rightColor =
            row.rightColor === "accent"
              ? colors.accent
              : row.rightColor === "danger"
              ? colors.danger
              : colors.text;

          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 24,
                opacity: rowOpacity,
                transform: `translateX(${rowX}px)`,
                fontFamily: font.pretendard,
                fontSize: type.body,
                fontWeight: 600,
              }}
            >
              <span style={{ color: colors.text }}>{row.left}</span>
              <span style={{ color: rightColor, fontWeight: 800 }}>{row.right}</span>
            </div>
          );
        })}
      </div>

      {/* Bottom section */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          opacity: bottomOpacity,
          transform: `translateY(${bottomY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: font.pretendard,
            fontSize: type.subtitle,
            fontWeight: 600,
            color: colors.text,
            textAlign: "center",
          }}
        >
          로그는 이 질문의 역방향
        </div>

        <MathFormula
          formula={WHY_LOG.foldFormula}
          animation="fadeIn"
          fontSize={typeMath.inline}
          color={colors.accent}
          delay={140}
          theme="dark"
          platform="youtube"
        />
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING, FONT, getTokens } from "../tokens";
import type { VoxBaseProps } from "../tokens";

interface BeforeAfterProps extends VoxBaseProps {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  // "auto" = 프레임 기반 자동 이동, "hold" = 중앙 고정
  wipeMode?: "auto" | "hold";
  // auto일 때: 0→W 까지 이동하는 최종 위치 (0~1)
  wipeTarget?: number;
  showHandle?: boolean;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({
  before,
  after,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  wipeMode = "auto",
  wipeTarget = 0.75,
  showHandle = true,
  theme = "dark",
  platform = "youtube",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, layout, type } = getTokens(theme, platform);

  const W = layout.width;
  const H = layout.height;

  // 와이퍼 위치 계산
  let wipeX: number;
  if (wipeMode === "hold") {
    const s = spring({ frame: frame - delay, fps, config: SPRING.smooth });
    wipeX = W * 0.5 * Math.max(0, s);
  } else {
    // 중앙에서 시작 → wipeTarget 위치로 이동
    const s = spring({ frame: frame - delay - 20, fps, config: SPRING.snappy });
    wipeX = interpolate(Math.max(0, s), [0, 1], [W * 0.5, W * wipeTarget]);
  }

  // 레이블
  const labelAppear = Math.max(
    0,
    spring({ frame: frame - delay - 5, fps, config: SPRING.smooth })
  );

  return (
    <div style={{ position: "relative", width: W, height: H }}>
      {/* After (오른쪽 영역만 표시해서 내용 겹침 방지) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `inset(0 0 0 ${wipeX}px)`,
        }}
      >
        {after}
      </div>

      {/* Before (앞에, 와이퍼로 가려짐) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `inset(0 ${W - wipeX}px 0 0)`,
        }}
      >
        {before}
      </div>

      {/* 와이퍼 핸들 */}
      {showHandle && (
        <div
          style={{
            position: "absolute",
            left: wipeX - 2,
            top: 0,
            width: 4,
            height: H,
            backgroundColor: colors.accent,
          }}
        >
          {/* 원형 핸들 */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 48,
              height: 48,
              borderRadius: "50%",
              backgroundColor: colors.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 900,
              color: colors.bg,
              fontFamily: FONT.pretendard,
            }}
          >
            ◀▶
          </div>
        </div>
      )}

      {/* BEFORE 레이블 */}
      <div
        style={{
          position: "absolute",
          left: layout.padX,
          top: layout.padY,
          fontSize: type.caption,
          fontWeight: 700,
          letterSpacing: "0.15em",
          color: colors.text,
          backgroundColor: `${colors.bg}BB`,
          padding: "6px 14px",
          borderRadius: 4,
          opacity: labelAppear,
        }}
      >
        {beforeLabel}
      </div>

      {/* AFTER 레이블 */}
      <div
        style={{
          position: "absolute",
          right: layout.padX,
          top: layout.padY,
          fontSize: type.caption,
          fontWeight: 700,
          letterSpacing: "0.15em",
          color: colors.bg,
          backgroundColor: colors.accent,
          padding: "6px 14px",
          borderRadius: 4,
          opacity: labelAppear,
        }}
      >
        {afterLabel}
      </div>
    </div>
  );
};

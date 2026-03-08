// ============================================================
// Scene 5: LOTO 정의 — Lock Out + Tag Out
// Duration: 900 frames / 30s @ 30fps
// ============================================================
import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  COLORS,
  FONT_FAMILY,
  TYPE,
  LAYOUT,
  SPRING,
} from "../data";
import {
  SceneWrapper,
  LockIcon,
  TagIcon,
} from "../components";

export const LotoDefinitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── 0~150f: "LOTO = Lock Out + Tag Out" title ──
  const titleProgress = Math.max(
    0,
    spring({ frame: Math.max(0, frame - 0), fps, config: SPRING.smooth })
  );

  // "LO" split left, "TO" split right
  const loX = interpolate(titleProgress, [0, 1], [-120, 0]);
  const toX = interpolate(titleProgress, [0, 1], [120, 0]);

  // ── 150~240f: Left panel slides from left ──
  const leftPanelProgress = Math.max(
    0,
    spring({ frame: Math.max(0, frame - 150), fps, config: SPRING.snappy })
  );
  const leftPanelX = (1 - leftPanelProgress) * -400;

  // ── 240~330f: Right panel slides from right ──
  const rightPanelProgress = Math.max(
    0,
    spring({ frame: Math.max(0, frame - 240), fps, config: SPRING.snappy })
  );
  const rightPanelX = (1 - rightPanelProgress) * 400;

  // ── 330~600f: Sub-items stagger under each panel ──
  // Lock Out items: delay 330, 360, 390
  // Tag Out items: delay 330, 360, 390 (same relative start)
  const lockItems = ["잠금 장치", "에너지 물리적 차단", "불시 가동 방지"];
  const tagItems = ["경고 표지", "작업 정보 표시", "타인 인식 유도"];

  // ── 600~900f: Icons merge to center ──
  const mergeProgress = Math.max(
    0,
    spring({ frame: Math.max(0, frame - 600), fps, config: SPRING.smooth })
  );

  // Lock icon moves from ~480 toward centerX(960)
  const lockMergeX = interpolate(mergeProgress, [0, 1], [0, 360]);
  // Tag icon moves from ~1440 toward centerX(960)
  const tagMergeX = interpolate(mergeProgress, [0, 1], [0, -360]);

  // Scale pulse: 1 → 1.1 → 1 using interpolate on mergeProgress
  const mergeScale = interpolate(
    mergeProgress,
    [0, 0.5, 1],
    [1, 1.1, 1],
    { extrapolateRight: "clamp" }
  );

  // ── Center divider line: clipPath height reveal ──
  const dividerHeight = interpolate(frame, [150, 330], [0, 720], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Panel content opacity after panels arrive
  const leftContentOpacity = interpolate(frame, [200, 260], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const rightContentOpacity = interpolate(frame, [290, 350], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Hide panels during merge (fade out after 580)
  const panelOpacity = interpolate(frame, [560, 620], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const mergeOpacity = interpolate(frame, [580, 640], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <SceneWrapper>
      {/* ── Title: LOTO = Lock Out + Tag Out ── */}
      <div
        style={{
          position: "absolute",
          top: LAYOUT.padY,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "baseline",
          gap: 0,
          overflow: "visible",
        }}
      >
        {/* "LO" moves from left */}
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.accent,
            letterSpacing: TYPE.title.letterSpacing,
            transform: `translateX(${loX}px)`,
            display: "inline-block",
          }}
        >
          LO
        </span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.text,
            letterSpacing: TYPE.title.letterSpacing,
            opacity: titleProgress,
            display: "inline-block",
          }}
        >
          &nbsp;=&nbsp;Lock Out&nbsp;+&nbsp;
        </span>
        {/* "TO" moves from right */}
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.accent,
            letterSpacing: TYPE.title.letterSpacing,
            transform: `translateX(${toX}px)`,
            display: "inline-block",
          }}
        >
          TO
        </span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.title.size,
            fontWeight: TYPE.title.weight,
            color: COLORS.text,
            letterSpacing: TYPE.title.letterSpacing,
            opacity: titleProgress,
            display: "inline-block",
          }}
        >
          &nbsp;Tag Out
        </span>
      </div>

      {/* ── Center divider line (clipPath reveal top→bottom) ── */}
      <div
        style={{
          position: "absolute",
          left: LAYOUT.centerX - 1,
          top: 180,
          width: 2,
          height: dividerHeight,
          backgroundColor: COLORS.cardBorder,
          overflow: "hidden",
        }}
      />

      {/* ── Left Panel: Lock Out ── */}
      <div
        style={{
          position: "absolute",
          left: LAYOUT.padX,
          top: 200,
          width: LAYOUT.centerX - LAYOUT.padX - 60,
          transform: `translateX(${leftPanelX}px)`,
          opacity: panelOpacity,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 40,
            opacity: leftContentOpacity,
          }}
        >
          <LockIcon size={100} color={COLORS.accent} />
          <div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.subtitle.size,
                fontWeight: 700,
                color: COLORS.text,
                letterSpacing: TYPE.subtitle.letterSpacing,
              }}
            >
              Lock Out
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.caption.size,
                fontWeight: TYPE.caption.weight,
                color: COLORS.muted,
                marginTop: 4,
              }}
            >
              잠금 차단
            </div>
          </div>
        </div>

        {/* Sub-items */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            paddingLeft: 20,
          }}
        >
          {lockItems.map((item, i) => {
            const itemProgress = Math.max(
              0,
              spring({
                frame: Math.max(0, frame - (330 + i * 30)),
                fps,
                config: SPRING.smooth,
              })
            );
            return (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: itemProgress,
                  transform: `translateX(${(1 - itemProgress) * -40}px)`,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: COLORS.accent,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: TYPE.body.size,
                    fontWeight: TYPE.body.weight,
                    color: COLORS.text,
                    letterSpacing: TYPE.body.letterSpacing,
                  }}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Right Panel: Tag Out ── */}
      <div
        style={{
          position: "absolute",
          left: LAYOUT.centerX + 60,
          top: 200,
          width: LAYOUT.width - LAYOUT.centerX - LAYOUT.padX - 60,
          transform: `translateX(${rightPanelX}px)`,
          opacity: panelOpacity,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 40,
            opacity: rightContentOpacity,
          }}
        >
          <TagIcon size={100} color={COLORS.accent} />
          <div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.subtitle.size,
                fontWeight: 700,
                color: COLORS.text,
                letterSpacing: TYPE.subtitle.letterSpacing,
              }}
            >
              Tag Out
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: TYPE.caption.size,
                fontWeight: TYPE.caption.weight,
                color: COLORS.muted,
                marginTop: 4,
              }}
            >
              표지 부착
            </div>
          </div>
        </div>

        {/* Sub-items */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            paddingLeft: 20,
          }}
        >
          {tagItems.map((item, i) => {
            const itemProgress = Math.max(
              0,
              spring({
                frame: Math.max(0, frame - (330 + i * 30)),
                fps,
                config: SPRING.smooth,
              })
            );
            return (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: itemProgress,
                  transform: `translateX(${(1 - itemProgress) * 40}px)`,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: COLORS.accent,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: TYPE.body.size,
                    fontWeight: TYPE.body.weight,
                    color: COLORS.text,
                    letterSpacing: TYPE.body.letterSpacing,
                  }}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Merge scene: Lock + Tag icons converge to center ── */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity: mergeOpacity,
          pointerEvents: "none",
        }}
      >
        {/* Lock icon from left */}
        <div
          style={{
            transform: `translateX(${lockMergeX - 180}px) scale(${mergeScale})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <LockIcon size={140} color={COLORS.accent} />
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: 700,
              color: COLORS.text,
            }}
          >
            Lock Out
          </span>
        </div>

        {/* Plus sign */}
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: TYPE.impact.size,
            fontWeight: TYPE.impact.weight,
            color: COLORS.muted,
            margin: "0 40px",
            opacity: interpolate(mergeProgress, [0.3, 0.7], [0, 1], {
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp",
            }),
          }}
        >
          +
        </div>

        {/* Tag icon from right */}
        <div
          style={{
            transform: `translateX(${tagMergeX + 180}px) scale(${mergeScale})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <TagIcon size={140} color={COLORS.accent} />
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.subtitle.size,
              fontWeight: 700,
              color: COLORS.text,
            }}
          >
            Tag Out
          </span>
        </div>
      </div>

      {/* ── LOTO combined label appearing at full merge ── */}
      <div
        style={{
          position: "absolute",
          bottom: LAYOUT.padY + 20,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [820, 870], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [820, 870], [30, 0], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          })}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.accent,
            borderRadius: 16,
            padding: "16px 60px",
          }}
        >
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: TYPE.impact.size,
              fontWeight: TYPE.impact.weight,
              color: COLORS.text,
              letterSpacing: "-0.02em",
            }}
          >
            LOTO = 에너지 완전 차단 + 작업 안전 표시
          </span>
        </div>
      </div>
    </SceneWrapper>
  );
};

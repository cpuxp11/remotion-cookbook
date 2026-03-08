// ============================================================
// WatchTimeScene — 가로 바 차트 (139분 vs 56분)
// AnnotationCallout으로 "2.5배 차이" 표시
// ============================================================
import React from "react";
import { AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, SPRING, getTokens } from "../../shared/tokens";
import { FilmGrain, AnnotationCallout } from "../../shared/components";
import { WATCH_TIME, YOUTUBE_COLOR, NETFLIX_COLOR } from "../data";

const MAX_MINUTES = 160; // 바 최대 기준값
const BAR_MAX_WIDTH = 900; // px

export const WatchTimeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type, layout } = getTokens("dark", "youtube");

  const titleAppear = spring({ frame: frame - 5, fps, config: SPRING.snappy });

  // 유튜브 바 (더 큼 — 먼저 등장)
  const ytProgress = Math.max(
    0,
    spring({ frame: frame - 30, fps, config: SPRING.snappy })
  );
  const ytBarW = interpolate(ytProgress, [0, 1], [0, (WATCH_TIME.youtube.dailyMinutes / MAX_MINUTES) * BAR_MAX_WIDTH]);

  // OTT 바 (더 짧음 — 6프레임 늦게)
  const ottProgress = Math.max(
    0,
    spring({ frame: frame - 36, fps, config: SPRING.snappy })
  );
  const ottBarW = interpolate(ottProgress, [0, 1], [0, (WATCH_TIME.ottAverage.dailyMinutes / MAX_MINUTES) * BAR_MAX_WIDTH]);

  // 인사이트 카드
  const insightAppear = spring({ frame: frame - 110, fps, config: SPRING.smooth });

  // 레이블 등장
  const ytLabelAppear = spring({ frame: frame - 55, fps, config: SPRING.smooth });
  const ottLabelAppear = spring({ frame: frame - 65, fps, config: SPRING.smooth });

  const LEFT_X = layout.padX;
  const BAR_HEIGHT = 64;
  const ROW_GAP = 120;
  const FIRST_BAR_Y = 300;

  // AnnotationCallout 좌표: 유튜브 바 끝에서 위로
  const ytBarEndX = LEFT_X + ytBarW;
  const calloutFromX = LEFT_X + ottBarW + 20;
  const calloutFromY = FIRST_BAR_Y + ROW_GAP / 2;
  const calloutToX = calloutFromX + 120;
  const calloutToY = calloutFromY - 80;

  // callout은 두 바가 충분히 그려진 후 등장
  const showCallout = frame > 80;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      {/* 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: layout.padY,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * 16}px)`,
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: colors.accent,
            marginBottom: 12,
          }}
        >
          한국인 하루 평균 시청 시간 (2024-2025)
        </div>
        <div
          style={{
            fontSize: type.title,
            fontWeight: 900,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          시청 시간 격차
        </div>
      </div>

      {/* 바 차트 */}
      <div
        style={{
          position: "absolute",
          top: FIRST_BAR_Y,
          left: LEFT_X,
          right: layout.padX,
        }}
      >
        {/* 유튜브 바 */}
        <div style={{ marginBottom: ROW_GAP - BAR_HEIGHT }}>
          {/* 레이블 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12,
              opacity: Math.max(0, ytLabelAppear),
              fontFamily: FONT.pretendard,
            }}
          >
            <span
              style={{
                fontSize: type.body,
                fontWeight: 800,
                color: YOUTUBE_COLOR,
              }}
            >
              YouTube
            </span>
            <span
              style={{
                fontSize: type.label,
                fontWeight: 500,
                color: colors.muted,
              }}
            >
              한국인 일평균
            </span>
          </div>

          {/* 바 + 수치 */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: ytBarW,
                height: BAR_HEIGHT,
                backgroundColor: YOUTUBE_COLOR,
                borderRadius: "0 12px 12px 0",
                boxShadow: `0 0 24px ${YOUTUBE_COLOR}66`,
              }}
            />
            {ytProgress > 0.6 && (
              <span
                style={{
                  fontSize: type.subtitle,
                  fontWeight: 900,
                  color: YOUTUBE_COLOR,
                  fontFamily: FONT.pretendard,
                  opacity: Math.max(0, ytProgress),
                }}
              >
                {WATCH_TIME.youtube.label}
              </span>
            )}
          </div>
        </div>

        {/* OTT 평균 바 */}
        <div>
          {/* 레이블 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12,
              opacity: Math.max(0, ottLabelAppear),
              fontFamily: FONT.pretendard,
            }}
          >
            <span
              style={{
                fontSize: type.body,
                fontWeight: 800,
                color: NETFLIX_COLOR,
              }}
            >
              OTT 평균
            </span>
            <span
              style={{
                fontSize: type.label,
                fontWeight: 500,
                color: colors.muted,
              }}
            >
              (넷플릭스 포함)
            </span>
          </div>

          {/* 바 + 수치 */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: ottBarW,
                height: BAR_HEIGHT,
                backgroundColor: NETFLIX_COLOR,
                borderRadius: "0 12px 12px 0",
                boxShadow: `0 0 24px ${NETFLIX_COLOR}66`,
              }}
            />
            {ottProgress > 0.6 && (
              <span
                style={{
                  fontSize: type.subtitle,
                  fontWeight: 900,
                  color: NETFLIX_COLOR,
                  fontFamily: FONT.pretendard,
                  opacity: Math.max(0, ottProgress),
                }}
              >
                {WATCH_TIME.ottAverage.label}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* "2.5배 차이" AnnotationCallout */}
      {showCallout && (
        <AnnotationCallout
          fromX={calloutFromX}
          fromY={calloutFromY}
          toX={calloutToX}
          toY={calloutToY}
          label="2.5배 차이"
          sublabel="유튜브가 압도적"
          style="modern"
          arrowColor={colors.accent}
          theme="dark"
          platform="youtube"
          delay={0}
        />
      )}

      {/* 인사이트 카드 */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: layout.padX,
          right: layout.padX,
          opacity: Math.max(0, insightAppear),
          transform: `translateY(${(1 - insightAppear) * 20}px)`,
          backgroundColor: colors.surface,
          borderRadius: 16,
          padding: "24px 40px",
          borderLeft: `5px solid ${YOUTUBE_COLOR}`,
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            fontSize: type.body,
            fontWeight: 700,
            color: colors.text,
            marginBottom: 8,
          }}
        >
          유튜브, 한국인의 하루 중 139분을 점령
        </div>
        <div
          style={{
            fontSize: type.label,
            fontWeight: 500,
            color: colors.muted,
          }}
        >
          출처: Korea Times 2025 / 방통위 2024 OTT 이용행태조사
        </div>
      </div>

      <FilmGrain opacity={0.04} />
    </AbsoluteFill>
  );
};

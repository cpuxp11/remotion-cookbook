import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  BeforeAfter,
  ChapterCard,
  SplitScreen,
  SplitTextReveal,
} from "./shared/components";
import { FONT, SPRING, getTokens } from "./shared/tokens";

const PRETENDARD_STYLE = `
@font-face {
  font-family: 'Pretendard';
  src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: 'Pretendard';
  src: url('https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Black.woff2') format('woff2');
  font-weight: 900;
  font-style: normal;
}
`;

const T = 15;

const SCENE_FRAMES = {
  hook: 150,
  chapter1: 90,
  beforeAfter: 180,
  chapter2: 90,
  workflow: 180,
  outro: 120,
} as const;

export const REMOTINO_VOX_HOUSING_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const MetricPill: React.FC<{
  label: string;
  value: string;
  color: string;
}> = ({ label, value, color }) => {
  return (
    <div
      style={{
        backgroundColor: "#1A1A1A",
        border: `2px solid ${color}`,
        borderRadius: 12,
        padding: "10px 14px",
        minWidth: 200,
      }}
    >
      <div
        style={{
          fontFamily: FONT.pretendard,
          fontSize: 26,
          fontWeight: 700,
          color: "#B8B8B8",
          lineHeight: 1.1,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT.pretendard,
          fontSize: 42,
          fontWeight: 900,
          color,
          lineHeight: 1.1,
          marginTop: 2,
        }}
      >
        {value}
      </div>
    </div>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");

  const titleAppear = spring({
    frame: frame - 8,
    fps,
    config: SPRING.bouncy,
  });
  const subtitleAppear = spring({
    frame: frame - 38,
    fps,
    config: SPRING.snappy,
  });
  const chipsAppear = spring({
    frame: frame - 58,
    fps,
    config: SPRING.snappy,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          padding: "250px 80px 280px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 22,
        }}
      >
        <div
          style={{
            opacity: Math.max(0, subtitleAppear),
            fontFamily: FONT.pretendard,
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: colors.accent,
          }}
        >
          VS SERIES
        </div>

        <div
          style={{
            opacity: Math.max(0, titleAppear),
            transform: `translateY(${(1 - Math.max(0, titleAppear)) * 20}px)`,
          }}
        >
          <SplitTextReveal
            text="Remotino Agent vs Manual Research"
            fontSize={type.title}
            fontWeight={900}
            theme="dark"
            platform="reels"
            align="left"
            staggerFrames={4}
            delay={10}
          />
        </div>

        <div
          style={{
            opacity: Math.max(0, subtitleAppear),
            transform: `translateY(${(1 - Math.max(0, subtitleAppear)) * 12}px)`,
            fontFamily: FONT.pretendard,
            fontSize: type.body,
            fontWeight: 600,
            color: colors.sub,
            lineHeight: 1.4,
          }}
        >
          같은 목표라면
          <br />
          누가 더 빠르고 검증 가능할까?
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            marginTop: 8,
            opacity: Math.max(0, chipsAppear),
          }}
        >
          <MetricPill label="리서치 시간" value="2h → 20m" color={colors.accent} />
          <MetricPill label="검증 루프" value="6 Step" color={colors.safe} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ManualPanel: React.FC = () => {
  const { colors } = getTokens("dark", "reels");
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#151515",
        padding: "340px 64px 260px",
        boxSizing: "border-box",
        fontFamily: FONT.pretendard,
      }}
    >
      <div style={{ width: 460 }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>Manual</div>
        <div style={{ fontSize: 30, fontWeight: 600, color: colors.muted, marginTop: 8 }}>
          수동 조사 파이프라인
        </div>

        {[
          "검색 쿼리 반복",
          "문서/뉴스 정리",
          "중복 제거",
          "팩트체크",
        ].map((step) => {
          return (
            <div
              key={step}
              style={{
                marginTop: 18,
                border: "2px solid #3A3A3A",
                borderRadius: 10,
                padding: "14px 16px",
                color: "#E5E5E5",
                fontSize: 30,
                fontWeight: 600,
                backgroundColor: "#1E1E1E",
              }}
            >
              {step}
            </div>
          );
        })}

        <div
          style={{
            marginTop: 26,
            backgroundColor: "#3B1010",
            border: "2px solid #FF4B4B",
            borderRadius: 10,
            padding: "14px 16px",
            color: "#FF7A7A",
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          평균 소요: 2시간+
        </div>
      </div>
    </div>
  );
};

const AgentPanel: React.FC = () => {
  const { colors } = getTokens("dark", "reels");
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#0F1510",
        padding: "340px 64px 260px",
        boxSizing: "border-box",
        fontFamily: FONT.pretendard,
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      <div style={{ width: 460 }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: colors.safe }}>Remotino Agent</div>
        <div style={{ fontSize: 30, fontWeight: 600, color: colors.sub, marginTop: 8 }}>
          자동 조사 + 검증 루프
        </div>

        {[
          "질문 구조화",
          "자료 자동 수집",
          "증거 링크 정리",
          "결과 검증 체크",
        ].map((step) => {
          return (
            <div
              key={step}
              style={{
                marginTop: 18,
                border: `2px solid ${colors.safe}`,
                borderRadius: 10,
                padding: "14px 16px",
                color: "#E9FFE9",
                fontSize: 30,
                fontWeight: 700,
                backgroundColor: "#152017",
              }}
            >
              {step}
            </div>
          );
        })}

        <div
          style={{
            marginTop: 26,
            backgroundColor: "#142414",
            border: `2px solid ${colors.safe}`,
            borderRadius: 10,
            padding: "14px 16px",
            color: colors.safe,
            fontSize: 30,
            fontWeight: 900,
          }}
        >
          평균 소요: 20분
        </div>
      </div>
    </div>
  );
};

const BeforeAfterScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0D0D0D" }}>
      <BeforeAfter
        before={<ManualPanel />}
        after={<AgentPanel />}
        beforeLabel="BEFORE"
        afterLabel="AFTER"
        wipeMode="auto"
        wipeTarget={0.72}
        theme="dark"
        platform="reels"
        delay={8}
      />
    </AbsoluteFill>
  );
};

const WorkflowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { colors, type } = getTokens("dark", "reels");
  const scoreAppear = interpolate(frame, [70, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <SplitScreen
        left={
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#131313",
              padding: "300px 56px",
              boxSizing: "border-box",
              fontFamily: FONT.pretendard,
            }}
          >
            <div style={{ fontSize: type.subtitle, fontWeight: 900, color: "#FFFFFF" }}>
              Manual Workflow
            </div>
            <div style={{ marginTop: 18, fontSize: type.label, color: colors.muted, lineHeight: 1.45 }}>
              1) 검색
              <br />
              2) 정리
              <br />
              3) 중복 제거
              <br />
              4) 검증
            </div>
          </div>
        }
        right={
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#101812",
              padding: "300px 56px",
              boxSizing: "border-box",
              fontFamily: FONT.pretendard,
            }}
          >
            <div style={{ fontSize: type.subtitle, fontWeight: 900, color: colors.safe }}>
              Agent Workflow
            </div>
            <div style={{ marginTop: 18, fontSize: type.label, color: "#E8FFE8", lineHeight: 1.45 }}>
              1) 문제 구조화
              <br />
              2) 자동 수집
              <br />
              3) 증거 정렬
              <br />
              4) 검증 리포트
            </div>
          </div>
        }
        leftLabel="MANUAL"
        rightLabel="REMOTINO"
        splitRatio={0.5}
        animation="reveal"
        theme="dark"
        platform="reels"
      />

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 300,
          borderRadius: 14,
          border: `2px solid ${colors.accent}`,
          backgroundColor: "#171717",
          padding: "16px 18px",
          opacity: scoreAppear,
          fontFamily: FONT.pretendard,
        }}
      >
        <div
          style={{
            color: colors.accent,
            fontSize: type.caption,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          RESULT
        </div>
        <div style={{ color: "#FFFFFF", fontSize: type.body, fontWeight: 800, marginTop: 4 }}>
          6배 빠른 리서치 + 더 명확한 검증 근거
        </div>
      </div>

    </AbsoluteFill>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colors, type } = getTokens("dark", "reels");
  const tipAppear = spring({ frame: frame - 20, fps, config: SPRING.smooth });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <ChapterCard
        number="03"
        title="TRY REMOTINO WORKFLOW"
        subtitle="문제정의 → 자동수집 → 검증보고"
        fullscreen
        theme="dark"
        platform="reels"
      />

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 300,
          opacity: Math.max(0, tipAppear),
          backgroundColor: "#171717",
          border: `2px solid ${colors.accent}`,
          borderRadius: 12,
          padding: "14px 16px",
          textAlign: "center",
          fontFamily: FONT.pretendard,
          color: "#FFFFFF",
          fontSize: type.label,
          fontWeight: 700,
        }}
      >
        FASTER RESEARCH. STRONGER EVIDENCE.
      </div>
    </AbsoluteFill>
  );
};

const Chapter1: React.FC = () => (
  <ChapterCard
    number="01"
    title="BEFORE / AFTER"
    subtitle="수동 조사 vs 에이전트 조사"
    fullscreen
    theme="dark"
    platform="reels"
  />
);

const Chapter2: React.FC = () => (
  <ChapterCard
    number="02"
    title="WORKFLOW"
    subtitle="같은 목표, 다른 실행 구조"
    fullscreen
    theme="dark"
    platform="reels"
  />
);

export const RemotinoVoxHousing: React.FC = () => {
  const [fontHandle] = useState(() => delayRender("Loading Pretendard for RemotinoVoxHousing"));

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = PRETENDARD_STYLE;
    document.head.appendChild(styleEl);

    Promise.all([
      document.fonts.load("900 48px Pretendard"),
      document.fonts.load("700 48px Pretendard"),
    ])
      .then(() => continueRender(fontHandle))
      .catch(() => continueRender(fontHandle));

    return () => {
      document.head.removeChild(styleEl);
    };
  }, [fontHandle]);

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
          <HookScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 } })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter1}>
          <Chapter1 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 } })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.beforeAfter}>
          <BeforeAfterScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 } })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.chapter2}>
          <Chapter2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 } })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.workflow}>
          <WorkflowScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 } })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

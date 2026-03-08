// ============================================================
// NoonOjiNotebookLM — NotebookLM 튜토리얼 영상 (VOX 효과 적용)
// 노션 강의안 기반, 흰 종이 텍스쳐 + 눈오지 오른쪽
//
// 씬 타임라인 (30fps, transition=15프레임)
//   씬01 HookScene        180f  (6초)  — 공감 유도
//   씬02 TextScene intro   240f  (8초)  — NotebookLM 소개
//   씬03 CompareScene      270f  (9초)  — ChatGPT vs NotebookLM 비교
//   씬04 SlideScene        300f  (10초) — 사용법 (슬라이드)
//   씬05 TextScene tips    240f  (8초)  — 자소서 질문 팁
//   씬06 TextScene deep    180f  (6초)  — Deep Research
//   씬07 OutroScene        180f  (6초)  — 마무리
//
// 총 = 1590 - 6*15 = 1500프레임 = 50초
// ============================================================
import React from "react";
import {
  AbsoluteFill,
  Loop,
  OffthreadVideo,
  useCurrentFrame,
  staticFile,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./scenes/HookScene";
import { TextScene } from "./scenes/TextScene";
import { CompareScene } from "./scenes/CompareScene";
import { SlideScene } from "./scenes/SlideScene";
import { NotebookLMUIScene } from "./scenes/NotebookLMUIScene";
import { OutroScene } from "./scenes/OutroScene";
import { ASSETS, SUBTITLES } from "./data";
import { FONT } from "../shared/tokens";

const T = 15;

const SCENE_FRAMES = {
  hook: 180,
  intro: 240,
  compare: 270,
  howto: 300,
  tips: 240,
  deep: 180,
  outro: 180,
};

export const NOONOJI_NLM_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const springConfig = { config: { damping: 200 }, durationInFrames: T };

// 필름 그레인 오버레이
const FilmGrain: React.FC = () => (
  <AbsoluteFill
    style={{
      zIndex: 50,
      opacity: 0.04,
      mixBlendMode: "overlay",
      pointerEvents: "none",
    }}
  >
    <svg width="100%" height="100%">
      <filter id="grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </AbsoluteFill>
);

// 자막 오버레이
const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const current = SUBTITLES.find(
    (s) => frame >= s.startFrame && frame <= s.endFrame,
  );
  if (!current) return null;

  const fadeIn = Math.min(1, (frame - current.startFrame) / 8);
  const fadeOut = Math.min(1, (current.endFrame - frame) / 8);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(30, 30, 30, 0.85)",
          color: "#FFFFFF",
          fontSize: 36,
          fontWeight: 700,
          fontFamily: FONT.pretendard,
          padding: "14px 36px",
          borderRadius: 12,
          opacity,
        }}
      >
        {current.text}
      </div>
    </div>
  );
};

export const NoonOjiNotebookLM: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 배경: 흰색 베이스 + 종이 텍스쳐 */}
      <AbsoluteFill style={{ backgroundColor: "#F5F5F0", zIndex: 0 }} />
      <AbsoluteFill
        style={{ zIndex: 1, mixBlendMode: "multiply", opacity: 0.3 }}
      >
        <Loop durationInFrames={315}>
          <OffthreadVideo
            src={staticFile(ASSETS.bg)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            muted
          />
        </Loop>
      </AbsoluteFill>

      {/* 메인 콘텐츠 */}
      <AbsoluteFill style={{ zIndex: 10 }}>
        <TransitionSeries>
          {/* 씬 01: Hook — 공감 유도 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
            <HookScene />
          </TransitionSeries.Sequence>

          {/* fade: 감정 전환 (공감 → 소개) */}
          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(springConfig)}
          />

          {/* 씬 02: NotebookLM 소개 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.intro}>
            <TextScene
              title="NotebookLM이란?"
              bullets={[
                "구글이 만든 AI 노트북 도구 (무료!)",
                "내가 올린 자료 안에서만 답변",
                "챗GPT보다 거짓말이 적고 정확",
                "출처를 번호로 표시해줌",
              ]}
              highlight="자료 범위가 좁으니 답변이 더 정확합니다"
            />
          </TransitionSeries.Sequence>

          {/* wipe: 데이터 비교 느낌 (소개 → 비교) */}
          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(springConfig)}
          />

          {/* 씬 03: ChatGPT vs NotebookLM 비교 (NEW!) */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.compare}>
            <CompareScene />
          </TransitionSeries.Sequence>

          {/* slide: 다음 단계로 넘어가는 느낌 (비교 → 사용법) */}
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(springConfig)}
          />

          {/* 씬 04: 사용법 (NotebookLM UI 재현) */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.howto}>
            <NotebookLMUIScene />
          </TransitionSeries.Sequence>

          {/* wipe: 팁으로 넘어가기 */}
          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-right" })}
            timing={springTiming(springConfig)}
          />

          {/* 씬 05: 자소서 질문 팁 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tips}>
            <TextScene
              step={2}
              title="자소서 질문 팁"
              bullets={[
                "뭘 써야 할지 모르겠다면 AI에게 역질문!",
                "\"놓쳐서는 안 될 키워드를 뽑아줘\"",
                "인재상, 사업 내용, 답변 방향까지 제시",
              ]}
              highlight="💡 10년차 면접 전문가 입장에서 답변해줘"
            />
          </TransitionSeries.Sequence>

          {/* slide: 보너스 기능 소개 */}
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={springTiming(springConfig)}
          />

          {/* 씬 06: Deep Research 기능 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.deep}>
            <TextScene
              step={3}
              title="Deep Research 기능"
              bullets={[
                "소스 찾기 귀찮을 때 자동 검색",
                "심층 보고서를 알아서 수집",
                "원하는 소스만 체크해서 학습시키기",
              ]}
            />
          </TransitionSeries.Sequence>

          {/* fade: 부드러운 마무리 */}
          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(springConfig)}
          />

          {/* 씬 07: Outro */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
            <OutroScene />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>

      {/* 필름 그레인 오버레이 */}
      <FilmGrain />

      {/* 자막 */}
      <SubtitleOverlay />
    </AbsoluteFill>
  );
};

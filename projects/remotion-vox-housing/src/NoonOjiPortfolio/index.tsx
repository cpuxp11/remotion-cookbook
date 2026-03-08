// ============================================================
// NoonOjiPortfolio — AI로 1일만에 포트폴리오 완성하기
// 눈오지 포트폴리오 작성 가이드 영상 (약 4분)
//
// 총 20개 씬, 흰 종이 텍스쳐 + 눈오지 캐릭터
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
import { FONT } from "../shared/tokens";
import { ASSETS, SCENE_FRAMES, SUBTITLES } from "./data";

// 씬 컴포넌트 임포트
import { HookScene } from "./scenes/HookScene";
import { IntroScene } from "./scenes/IntroScene";
import { ToolsScene } from "./scenes/ToolsScene";
import { StepTitleScene } from "./scenes/StepTitleScene";
import { TextScene } from "./scenes/TextScene";
import { ScreenshotScene } from "./scenes/ScreenshotScene";
import { RankScene } from "./scenes/RankScene";
import { OutroScene } from "./scenes/OutroScene";

const T = 15;

export const NOONOJI_PORTFOLIO_TOTAL_FRAMES =
  Object.values(SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(SCENE_FRAMES).length - 1) * T;

const sc = { config: { damping: 200 }, durationInFrames: T };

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
      <filter id="grain-portfolio">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-portfolio)" />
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
          maxWidth: 1400,
          textAlign: "center",
        }}
      >
        {current.text}
      </div>
    </div>
  );
};

export const NoonOjiPortfolio: React.FC = () => {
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
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            muted
          />
        </Loop>
      </AbsoluteFill>

      {/* 메인 콘텐츠 */}
      <AbsoluteFill style={{ zIndex: 10 }}>
        <TransitionSeries>
          {/* ═══ Part 0: 오프닝 ═══ */}

          {/* 씬1: Hook */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.hook}>
            <HookScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(sc)}
          />

          {/* 씬2: Intro */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.intro}>
            <IntroScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(sc)}
          />

          {/* 씬3: 도구 소개 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.tools}>
            <ToolsScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* ═══ Part 1: 회사 인재상 파악 ═══ */}

          {/* 씬4: Step1 제목 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step1Title}>
            <StepTitleScene
              step={1}
              title="회사가 원하는 인재상을 파악한다"
              bullets={[
                "채용 공고문에서 요구 역량 수집",
                "회사 관련 자료(유튜브, 블로그) 텍스트화",
                "Claude에 넣고 분석 의뢰",
              ]}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(sc)}
          />

          {/* 씬5: 왜 인재상이 먼저인가 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.whyFirst}>
            <TextScene
              title="왜 인재상 파악이 먼저일까?"
              bullets={[
                "소설 속 '콧수염 화가' 이야기를 아시나요?",
                "손님이 원하는 건 콧수염인데, 배경만 열심히 그렸죠",
                "회사가 원하는 역량을 모르면 같은 실수를 합니다",
              ]}
              highlight="회사가 원하는 그림을 먼저 파악해야 합니다"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(sc)}
          />

          {/* 씬6: Claude 분석 데모 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.claudeDemo}>
            <ScreenshotScene
              step={1}
              title="Claude에게 분석 맡기기"
              image={ASSETS.claudeAnalysis}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* 씬7: 프롬프트 팁 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.promptTip}>
            <TextScene
              title="Claude 프롬프트 팁"
              bullets={[
                '"이 저자가 추구하는 핵심 내용이 뭐라고 생각하니?"',
                "지원 직무를 구체적으로 명시하기",
                "자료는 텍스트로 변환해서 넣기",
              ]}
              highlight="구체적 직무 + 충분한 자료 = 정확한 분석"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* ═══ Part 2: 내 경험 정리 ═══ */}

          {/* 씬8: Step2 제목 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step2Title}>
            <StepTitleScene
              step={2}
              title="내 경험 정리하기"
              bullets={[
                "경험을 4단계 구조로 정렬합니다",
                "배경설명 → 문제발생 → 해결방안 → 성과",
                "이 구조가 면접관이 보고 싶어하는 스토리입니다",
              ]}
              highlight="배경 → 문제 → 해결 → 성과, 이 4단계가 핵심!"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(sc)}
          />

          {/* 씬9: Claude로 경험 추려내기 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.aiPick}>
            <TextScene
              title="AI에게 경험 추려달라고 하기"
              bullets={[
                '"인재상을 고려해서 내 경험 중 강조할 3가지 추려줘"',
                '"그 이유도 같이 제시해줄래?"',
                "내가 미처 생각하지 못한 연결고리를 찾아줍니다",
              ]}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(sc)}
          />

          {/* 씬10: 추천 결과 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.pickResult}>
            <RankScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* ═══ Part 3: 포트폴리오 형식 ═══ */}

          {/* 씬11: Step3 제목 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step3Title}>
            <StepTitleScene
              step={3}
              title="포트폴리오 형식에 맞춰 작성"
              bullets={[
                "Perplexity로 성공 사례 검색",
                "영상 레퍼런스도 함께 수집",
                "Canva 템플릿으로 디자인 시작",
              ]}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(sc)}
          />

          {/* 씬12: Perplexity 데모 */}
          <TransitionSeries.Sequence
            durationInFrames={SCENE_FRAMES.perplexityDemo}
          >
            <ScreenshotScene
              step={3}
              title="Perplexity로 레퍼런스 찾기"
              image={ASSETS.perplexitySearch}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* 씬13: 첫 장 디자인 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.canvaDemo}>
            <ScreenshotScene
              step={3}
              title="Canva로 디자인하기"
              image={ASSETS.portfolioCover}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* ═══ Part 4: 포트폴리오 제작 ═══ */}

          {/* 씬14: Step4 제목 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.step4Title}>
            <StepTitleScene
              step={4}
              title="포트폴리오 제작"
              bullets={[
                "첫 장: 인재상에 맞춘 핵심 역량 3문장",
                "프로젝트별로: 목표 → 문제점 → 해결방안 → 성과",
                "각 프로젝트를 1~2페이지로 정리",
              ]}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(sc)}
          />

          {/* 씬15: 프로젝트 예시 */}
          <TransitionSeries.Sequence
            durationInFrames={SCENE_FRAMES.projectExample}
          >
            <ScreenshotScene
              step={4}
              title="프로젝트 작성 예시"
              image={ASSETS.portfolioProject}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(sc)}
          />

          {/* 씬16: 실제 사례 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.realCase}>
            <TextScene
              title="실사례: AI로 인터뷰 프로세스 개선"
              bullets={[
                "Perplexity로 인터뷰 대상 정보 수집",
                "커스텀 GPT에 자료 제공 → 심층 질문 생성",
                "저자가 최적의 질문만 선별해서 사용",
              ]}
              highlight="AI는 도구, 최종 판단은 사람이 합니다"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={wipe({ direction: "from-left" })}
            timing={springTiming(sc)}
          />

          {/* 씬17: 완성본 */}
          <TransitionSeries.Sequence
            durationInFrames={SCENE_FRAMES.finalResult}
          >
            <ScreenshotScene
              step={4}
              title="완성된 포트폴리오"
              image={ASSETS.portfolioPage1}
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={springTiming(sc)}
          />

          {/* ═══ Part 5: 결과 & 마무리 ═══ */}

          {/* 씬18: 결과 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.result}>
            <TextScene
              title="결과는?"
              bullets={[
                '"운이 좋게도 원하는 기업에 합격했습니다"',
                '"이 글을 쓰고 있는 현재 직장에 잘 다니고 있습니다 :)"',
                "AI 도구 3개 + 하루의 시간 + 진짜 경험",
              ]}
              highlight="AI 도구 + 진짜 경험 = 합격!"
              accentColor="#4AC97E"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(sc)}
          />

          {/* 씬19: 교훈 */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.lesson}>
            <TextScene
              title="가장 중요한 건 경험"
              bullets={[
                "AI 시대에 살아남는 전략 = 경험과 통찰력",
                "스마트폰 밖으로 나가세요",
                "컨퍼런스, 스터디, 커피챗으로 사람을 만나세요",
                "AI가 자소서는 써줘도 경험은 만들어주지 못합니다",
              ]}
              highlight="사각틀 세상에서 벗어나야 합니다"
              accentColor="#FF6B35"
            />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={springTiming(sc)}
          />

          {/* 씬20: Outro */}
          <TransitionSeries.Sequence durationInFrames={SCENE_FRAMES.outro}>
            <OutroScene />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>

      {/* 필름 그레인 */}
      <FilmGrain />

      {/* 자막 */}
      <SubtitleOverlay />
    </AbsoluteFill>
  );
};

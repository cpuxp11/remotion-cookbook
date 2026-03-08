import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import {
  BubbleAnimationComposition,
  calculateTotalFrames,
} from "./BubbleAnimation";
import {
  BubbleWithTTSComposition,
  calculateTotalFramesWithTTS,
} from "./BubbleWithTTS";
import {
  HeadalleEpisode1,
  calculateHeadalleEp1Frames,
} from "./HeadalleEpisode1";
import {
  InterviewComic,
  calculateInterviewComicFrames,
} from "./InterviewComic";
import {
  GongsiComic,
  calculateGongsiComicFrames,
} from "./GongsiComic";
import {
  GongsiComicMSER,
  calculateGongsiMSERFrames,
} from "./GongsiComicMSER";
import {
  GongsiComicEasyOCR,
  calculateGongsiEasyOCRFrames,
} from "./GongsiComicEasyOCR";
import {
  ChwijunsaengComic,
  calculateChwijunsaengFrames,
} from "./ChwijunsaengComic";
import {
  SiheomComic,
  calculateSiheomFrames,
} from "./SiheomComic";
import { RoughBubbleDemo } from "./RoughBubble";
import { ComicBubbleDemo } from "./ComicBubble";
import { CSSComicBubbleDemo } from "./CSSComicBubble";
import { NoonojiComic, NoonojiPanel } from "./NoonojiComic";
import { DetectedBubbleDemo, DetectedBubbleDemoKR } from "./DetectedBubbleOverlay";
import {
  TestComicComic,
  calculateTestComicFrames,
} from "./TestComicComic";
import {
  OcheolTestComic,
  calculateOcheolTestFrames,
} from "./OcheolTestComic";
import {
  Ocheol3panelComic,
  calculateOcheol3panelFrames,
} from "./Ocheol3panelComic";
import {
  CTDPanelComic,
  calculateCTDPanelFrames,
} from "./CTDPanelComic";
import {
  ExperienceAppealComic,
  calculateExperienceAppealFrames,
} from "./ExperienceAppealComic";
import { ExperienceAppealV2Comic, calculateExperienceAppealV2Frames } from "./ExperienceAppealV2Comic";
import { MinJobSearchComic, calculateMinJobSearchFrames } from "./MinJobSearchComic";
import { Ep284yeaComic, calculateEp284yeaFrames } from "./Ep284yeaComic";
import { MarketingWorkflow, MARKETING_WORKFLOW_DURATION } from "./MarketingWorkflow";
import { GraceWorkflow, GRACE_WORKFLOW_DURATION } from "./GraceWorkflow";
import { ContentPipeline, CONTENT_PIPELINE_DURATION } from "./ContentPipeline";
import { NoonojiHookKinetic, calculateNoonojiHookKineticFrames } from "./NoonojiHookKinetic";
import { TestTextBubblesComic, calculateTestTextBubblesFrames } from "./TestTextBubblesComic";
import { MulticampusHookKinetic, calculateMulticampusHookKineticFrames } from "./MulticampusHookKinetic";
import { ClaudeCodeInfoGraphic, CLAUDE_CODE_INFOGRAPHIC_DURATION } from "./ClaudeCodeInfoGraphic";
import { ClaudeCodeInfoGraphic5, CLAUDE_CODE_5_DURATION } from "./ClaudeCodeInfoGraphic5";
import { SuyangDaegun } from "./SuyangDaegun";
import { TOTAL_FRAMES as SUYANG_TOTAL_FRAMES, FPS as SUYANG_FPS } from "./SuyangDaegun/theme";
import { SejongDaeWang } from "./SejongDaeWang";
import { TOTAL_FRAMES as SEJONG_TOTAL_FRAMES, FPS as SEJONG_FPS } from "./SejongDaeWang/theme";
import { YeaComic, calculateYeaFrames } from "./YeaComic";
import { YeaComicTextBased, calculateYeaComicTextBasedFrames } from "./YeaComicTextBased";
import { SilpaeComic, calculateSilpaeFrames } from "./SilpaeComic";
import { ServiceDemoComp } from "./ServiceDemo";
import { TOTAL_FRAMES as SERVICE_DEMO_TOTAL_FRAMES } from "./ServiceDemo/theme";
import { CaptionsDemo } from "./CaptionsDemo";
import { ArticleHighlight } from "./ArticleHighlight";
import { SadoSeja, SADO_SEJA_DURATION, SADO_SEJA_FPS } from "./SadoSeja";
import { VibecodingCheer } from "./VibecodingCheer";
import { TOTAL_FRAMES as VIBECODING_CHEER_TOTAL_FRAMES, FPS as VIBECODING_CHEER_FPS } from "./VibecodingCheer/theme";
import { YoutubeLowerThird, YOUTUBE_LOWER_THIRD_DURATION, YOUTUBE_LOWER_THIRD_FPS } from "./YoutubeLowerThird";
import { WorldTrip } from "./WorldTrip";
import { TOTAL_FRAMES as WORLD_TRIP_FRAMES, FPS as WORLD_TRIP_FPS } from "./WorldTrip/theme";
import { OpenClawAI } from "./OpenClawAI";
import { TOTAL_FRAMES as OPENCLAW_TOTAL_FRAMES, FPS as OPENCLAW_FPS } from "./OpenClawAI/theme";
import { FridayCheer } from "./FridayCheer";
import { TOTAL_FRAMES as FRIDAY_CHEER_TOTAL_FRAMES, FPS as FRIDAY_CHEER_FPS } from "./FridayCheer/theme";
import { NvidiaVox, NVIDIA_VOX_DURATION } from "./NvidiaVox";
import { AICareerInfoGraphic, TOTAL_FRAMES as AI_CAREER_TOTAL_FRAMES, FPS as AI_CAREER_FPS } from "./AICareerInfoGraphic";
import { AICareerVox, TOTAL_FRAMES as AI_CAREER_VOX_TOTAL_FRAMES, FPS as AI_CAREER_VOX_FPS } from "./AICareerVox";
import { BreadPriceVox, TOTAL_FRAMES as BREAD_PRICE_VOX_TOTAL_FRAMES, FPS as BREAD_PRICE_VOX_FPS } from "./BreadPriceVox";
import { LGOnboardingCheer, TOTAL_FRAMES as LG_ONBOARDING_TOTAL_FRAMES, FPS as LG_ONBOARDING_FPS } from "./LGOnboardingCheer";
import { Chungjuntip2Comic, calculateChungjuntip2Frames } from "./Chungjuntip2Comic";

export const RemotionRoot: React.FC = () => {
  const bubbleDuration = calculateTotalFrames();
  const ttsDuration = calculateTotalFramesWithTTS();
  const headalleEp1Duration = calculateHeadalleEp1Frames();
  const interviewDuration = calculateInterviewComicFrames();
  const gongsiDuration = calculateGongsiComicFrames();
  const gongsiMSERDuration = calculateGongsiMSERFrames();
  const gongsiEasyOCRDuration = calculateGongsiEasyOCRFrames();
  const chwijunsaengDuration = calculateChwijunsaengFrames();
  const siheomDuration = calculateSiheomFrames();

  const testcomicDuration = calculateTestComicFrames();

  const ocheoltestDuration = calculateOcheolTestFrames();

  const ocheol3panelDuration = calculateOcheol3panelFrames();

  const ctdPanelDuration = calculateCTDPanelFrames();

  const experienceappealDuration = calculateExperienceAppealFrames();

  const experienceappealv2Duration = calculateExperienceAppealV2Frames();

  const minjobsearchDuration = calculateMinJobSearchFrames();

  const ep284yeaDuration = calculateEp284yeaFrames();

  const noonojihookKineticDuration = calculateNoonojiHookKineticFrames();

  const testtextbubblesDuration = calculateTestTextBubblesFrames();

  const multicampushookKineticDuration = calculateMulticampusHookKineticFrames();

  const yeaDuration = calculateYeaFrames();

  const yeatextbasedDuration = calculateYeaComicTextBasedFrames();

  const silpaeDuration = calculateSilpaeFrames();

  const chungjuntip2Duration = calculateChungjuntip2Frames();

  return (
    <>
      {/* 기존 패널 슬라이드쇼 */}
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 말풍선 팝업 애니메이션 (고정 타이밍) */}
      <Composition
        id="BubbleAnimation"
        component={BubbleAnimationComposition}
        durationInFrames={bubbleDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 🎯 TTS 동기화 버전 (음성 길이에 맞춤) */}
      <Composition
        id="BubbleWithTTS"
        component={BubbleWithTTSComposition}
        durationInFrames={ttsDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 🦦 해달리 Episode 1: AI는 어떻게 배울까? */}
      <Composition
        id="HeadalleEp1"
        component={HeadalleEpisode1}
        durationInFrames={headalleEp1Duration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 면접 불합격 후 가장 힘든 순간 (TTS 동기화) */}
      <Composition
        id="InterviewComic"
        component={InterviewComic}
        durationInFrames={interviewDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 공시 포기를 못한 이유 (TTS 동기화) */}
      <Composition
        id="GongsiComic"
        component={GongsiComic}
        durationInFrames={gongsiDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 공시 포기 - MSER 검출 버전 */}
      <Composition
        id="GongsiComicMSER"
        component={GongsiComicMSER}
        durationInFrames={gongsiMSERDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 공시 포기 - EasyOCR 검출 버전 (정확도 향상) */}
      <Composition
        id="GongsiComicEasyOCR"
        component={GongsiComicEasyOCR}
        durationInFrames={gongsiEasyOCRDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 14화 - 3년간 취준생 29살 공시 실패 인생 망했나요 */}
      <Composition
        id="ChwijunsaengComic"
        component={ChwijunsaengComic}
        durationInFrames={chwijunsaengDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 15화 - 시험문제가 어려울 때 대비하는 법 */}
      <Composition
        id="SiheomComic"
        component={SiheomComic}
        durationInFrames={siheomDuration}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 🎨 Rough.js 손그림 말풍선 데모 */}
      <Composition
        id="RoughBubbleDemo"
        component={RoughBubbleDemo}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={720}
      />

      {/* 🎨 CSS + Rough.js 만화 말풍선 (둥근 모서리 + 꼬리) */}
      <Composition
        id="ComicBubbleDemo"
        component={ComicBubbleDemo}
        durationInFrames={150}
        fps={30}
        width={800}
        height={720}
      />

      {/* ✨ CSS 만화 말풍선 (텍스트 자동 크기 조절) */}
      <Composition
        id="CSSComicBubbleDemo"
        component={CSSComicBubbleDemo}
        durationInFrames={150}
        fps={30}
        width={900}
        height={700}
      />

      {/* 🎨 눈오지 웹툰 - 전체 에피소드 */}
      <Composition
        id="NoonojiComic"
        component={NoonojiComic}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 🎨 눈오지 웹툰 - 단일 패널 테스트 */}
      <Composition
        id="NoonojiPanel"
        component={NoonojiPanel}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 🔍 Detection 기반 CSS 말풍선 오버레이 (영어) */}
      <Composition
        id="DetectedBubbleDemo"
        component={DetectedBubbleDemo}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 🔍 Detection 기반 CSS 말풍선 오버레이 (한국어) */}
      <Composition
        id="DetectedBubbleDemoKR"
        component={DetectedBubbleDemoKR}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
      />

      {/* 📝 test_comic */}
      <Composition
        id="TestComicComic"
        component={TestComicComic}
        durationInFrames={testcomicDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 📝 ocheol_test */}
      <Composition
        id="OcheolTestComic"
        component={OcheolTestComic}
        durationInFrames={ocheoltestDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 📝 ocheol_3panel */}
      <Composition
        id="Ocheol3panelComic"
        component={Ocheol3panelComic}
        durationInFrames={ocheol3panelDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* CTD Pipeline 테스트 (3패널) */}
      <Composition
        id="CTDPanelComic"
        component={CTDPanelComic}
        durationInFrames={ctdPanelDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 📝 experience_appeal */}
      <Composition
        id="ExperienceAppealComic"
        component={ExperienceAppealComic}
        durationInFrames={experienceappealDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* experience_appeal_v2 */}
      <Composition
        id="ExperienceAppealV2Comic"
        component={ExperienceAppealV2Comic}
        durationInFrames={experienceappealv2Duration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 10min_job_search */}
      <Composition
        id="MinJobSearchComic"
        component={MinJobSearchComic}
        durationInFrames={minjobsearchDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ep28_4yea */}
      <Composition
        id="Ep284yeaComic"
        component={Ep284yeaComic}
        durationInFrames={ep284yeaDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 🎬 Marketing Workflow System (Grace Leung 스타일) */}
      <Composition
        id="MarketingWorkflow"
        component={MarketingWorkflow}
        durationInFrames={MARKETING_WORKFLOW_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* 🎬 Grace Workflow (Measured Spring Parameters) */}
      <Composition
        id="GraceWorkflow"
        component={GraceWorkflow}
        durationInFrames={GRACE_WORKFLOW_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* 🎬 AI Content Creation Pipeline */}
      <Composition
        id="ContentPipeline"
        component={ContentPipeline}
        durationInFrames={CONTENT_PIPELINE_DURATION}
        fps={30}
        width={1280}
        height={720}
      />

      {/* Kinetic: noonoji_hook */}
      <Composition
        id="NoonojiHookKinetic"
        component={NoonojiHookKinetic}
        durationInFrames={noonojihookKineticDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* test_text_bubbles - text bubbles */}
      <Composition
        id="TestTextBubblesComic"
        component={TestTextBubblesComic}
        durationInFrames={testtextbubblesDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Kinetic: multicampus_hook */}
      <Composition
        id="MulticampusHookKinetic"
        component={MulticampusHookKinetic}
        durationInFrames={multicampushookKineticDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Claude Code Infographic (3 Scenes: Hook + Metaphor + Terminal) */}
      <Composition
        id="ClaudeCodeInfoGraphic"
        component={ClaudeCodeInfoGraphic}
        durationInFrames={CLAUDE_CODE_INFOGRAPHIC_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Claude Code Infographic v2 (5 Scenes: Hook → Concept → Install → FirstUse → CTA) */}
      <Composition
        id="ClaudeCodeInfoGraphic5"
        component={ClaudeCodeInfoGraphic5}
        durationInFrames={CLAUDE_CODE_5_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 수양대군 인포그래픽 (5 Scenes: Hook → Counter → Bar → Timeline → Close) */}
      <Composition
        id="SuyangDaegun"
        component={SuyangDaegun}
        durationInFrames={SUYANG_TOTAL_FRAMES}
        fps={SUYANG_FPS}
        width={1080}
        height={1920}
      />

      {/* 세종대왕 인포그래픽 (5 Scenes: Hook → Counter → Achievement → Timeline → Close) */}
      <Composition
        id="SejongDaeWang"
        component={SejongDaeWang}
        durationInFrames={SEJONG_TOTAL_FRAMES}
        fps={SEJONG_FPS}
        width={1080}
        height={1920}
      />

      {/* 4yea - text bubbles */}
      <Composition
        id="YeaComic"
        component={YeaComic}
        durationInFrames={yeaDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 4yea - text-based bubbles with TTS */}
      <Composition
        id="YeaComicTextBased"
        component={YeaComicTextBased}
        durationInFrames={yeatextbasedDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* silpae */}
      <Composition
        id="SilpaeComic"
        component={SilpaeComic}
        durationInFrames={silpaeDuration}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* SaaS Service Demo — macOS UI Demo (17s, 1080x1920) */}
      <Composition
        id="ServiceDemoComp"
        component={ServiceDemoComp}
        durationInFrames={SERVICE_DEMO_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 🎤 Animated Captions — TikTok 스타일 자막 3종 (10s, 1080x1920) */}
      <Composition
        id="CaptionsDemo"
        component={CaptionsDemo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 📰 Article Highlight — rough.js 하이라이터 + 3D zoom (5s, 1920x1080) */}
      <Composition
        id="ArticleHighlight"
        component={ArticleHighlight}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 사도세자 인포그래픽 (5 Scenes: Hook → Profile → Conflict → Tragedy → Legacy) */}
      <Composition
        id="SadoSeja"
        component={SadoSeja}
        durationInFrames={SADO_SEJA_DURATION}
        fps={SADO_SEJA_FPS}
        width={1080}
        height={1920}
      />

      {/* 바이브코딩 수강생 칭찬 영상 (5 Scenes: Hook → Contrast → Praise → Badge → Outro) */}
      <Composition
        id="VibecodingCheer"
        component={VibecodingCheer}
        durationInFrames={VIBECODING_CHEER_TOTAL_FRAMES}
        fps={VIBECODING_CHEER_FPS}
        width={1080}
        height={1920}
      />

      {/* 🎬 YouTube Lower Third — Remotion channel (transparent ProRes overlay) */}
      <Composition
        id="YoutubeLowerThird"
        component={YoutubeLowerThird}
        durationInFrames={YOUTUBE_LOWER_THIRD_DURATION}
        fps={YOUTUBE_LOWER_THIRD_FPS}
        width={1920}
        height={1080}
      />

      {/* 🌍 World Trip — LA → NY → Paris with 3D Eiffel Tower */}
      <Composition
        id="WorldTrip"
        component={WorldTrip}
        durationInFrames={WORLD_TRIP_FRAMES}
        fps={WORLD_TRIP_FPS}
        width={1920}
        height={1080}
      />

      {/* OpenClaw AI 비서 활용법 — 6 Scenes: Hook → Problem → Solution → Demo → Result → CTA */}
      <Composition
        id="OpenClawAI"
        component={OpenClawAI}
        durationInFrames={OPENCLAW_TOTAL_FRAMES}
        fps={OPENCLAW_FPS}
        width={1080}
        height={1920}
      />

      {/* 금요일 오후 응원 영상 (5s, 1080x1920, TTS Adam) */}
      <Composition
        id="FridayCheer"
        component={FridayCheer}
        durationInFrames={FRIDAY_CHEER_TOTAL_FRAMES}
        fps={FRIDAY_CHEER_FPS}
        width={1080}
        height={1920}
      />

      {/* 🟢 NVIDIA Vox 스타일 인포그래픽 (36s, 1920x1080) */}
      <Composition
        id="NvidiaVox"
        component={NvidiaVox}
        durationInFrames={NVIDIA_VOX_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 🎓 AI 취업 전략 인포그래픽 — 최병찬 강사 (6 Scenes: Hook → 자소서 → 면접 → 포트폴리오 → 강사 → CTA) */}
      <Composition
        id="AICareerInfoGraphic"
        component={AICareerInfoGraphic}
        durationInFrames={AI_CAREER_TOTAL_FRAMES}
        fps={AI_CAREER_FPS}
        width={1080}
        height={1920}
      />

      {/* VOX 스타일 AI 취업 전략 — 최병찬 강사 (6 Scenes, 795프레임, 26.5초) */}
      <Composition
        id="AICareerVox"
        component={AICareerVox}
        durationInFrames={AI_CAREER_VOX_TOTAL_FRAMES}
        fps={AI_CAREER_VOX_FPS}
        width={1080}
        height={1920}
      />

      {/* 빵값 VOX 스타일 인포그래픽 — 크림빵 가격 변화 (3 Scenes, 300프레임, 10초, Reels) */}
      <Composition
        id="BreadPriceVox"
        component={BreadPriceVox}
        durationInFrames={BREAD_PRICE_VOX_TOTAL_FRAMES}
        fps={BREAD_PRICE_VOX_FPS}
        width={1080}
        height={1920}
      />

      {/* LG 교육 온보딩 응원 영상 — VOX 다크 (5 Scenes, 540프레임, 18초, YouTube 1920x1080) */}
      <Composition
        id="LGOnboardingCheer"
        component={LGOnboardingCheer}
        durationInFrames={LG_ONBOARDING_TOTAL_FRAMES}
        fps={LG_ONBOARDING_FPS}
        width={1920}
        height={1080}
      />

      {/* chungjuntip2 */}
      <Composition
        id="Chungjuntip2Comic"
        component={Chungjuntip2Comic}
        durationInFrames={chungjuntip2Duration}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

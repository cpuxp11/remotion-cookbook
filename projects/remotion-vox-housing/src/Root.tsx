import React from "react";
import { Composition } from "remotion";
import { VoxHousing } from "./VoxHousing";
import { VintageTimelineScene } from "./scenes/VintageTimelineScene";
import { HistoryTimeline } from "./HistoryTimeline";
import { VoxTypographyComp } from "./VoxTypographyComp";
import { HighOutputClub, HOC_TOTAL_FRAMES } from "./HighOutputClub";
import { HOCVintageScene } from "./HighOutputClub/HOCVintageScene";
import { HOCHackathon2026, HOC_HACKATHON_2026_FRAMES } from "./HighOutputClub/HOCHackathon2026";
import { HOCHackathonTerminal2026, HOC_TERMINAL_2026_FRAMES } from "./HighOutputClub/HOCHackathonTerminal2026";
import { HighOutputClubThanksVideo, HOC_THANKS_FRAMES } from "./HighOutputClub/HighOutputClubThanksVideo";
import { ChickenPrice, CHICKEN_TOTAL_FRAMES } from "./ChickenPrice";
import { CoffeePrice, COFFEE_TOTAL_FRAMES } from "./CoffeePrice";
import { BreadPrice, BREAD_TOTAL_FRAMES } from "./BreadPrice";
import { SeoulVsTokyo, SEOUL_TOKYO_TOTAL_FRAMES } from "./SeoulVsTokyo";
import { ChatGPTvsClaude, CHATGPT_CLAUDE_TOTAL_FRAMES } from "./ChatGPTvsClaude";
import { TOTAL_FRAMES, FPS, WIDTH, HEIGHT } from "./constants";
import { LectureIntroVideo, LECTURE_INTRO_FRAMES } from "./LectureIntro/LectureIntroVideo";
import { NotebookLMVox, NOTEBOOKLM_TOTAL_FRAMES } from "./NotebookLMVox";
import { VoiceMemoExplainer, VOICEMEMO_TOTAL_FRAMES } from "./VoiceMemoExplainer";
import { RemotinoVoxHousing, REMOTINO_VOX_HOUSING_FRAMES } from "./RemotinoVoxHousing";
import { DiscordBotTutorial, DISCORD_BOT_TOTAL_FRAMES } from "./DiscordBotTutorial";
import { NetflixVsYoutube, NETFLIX_YOUTUBE_TOTAL_FRAMES } from "./NetflixVsYoutube";
import { NotebookLMTutorial, NLM_TUTORIAL_TOTAL_FRAMES } from "./NotebookLMTutorial";
import { NoonOjiTest, NOONOJI_TEST_TOTAL_FRAMES } from "./NoonOjiTest";
import { NoonOjiNotebookLM, NOONOJI_NLM_TOTAL_FRAMES } from "./NoonOjiNotebookLM";
import { NoonOjiPortfolio, NOONOJI_PORTFOLIO_TOTAL_FRAMES } from "./NoonOjiPortfolio";
import { TiltedCaption, TILTED_CAPTION_FRAMES } from "./TiltedCaption";
import { VacancyBM, VACANCY_BM_TOTAL_FRAMES } from "./VacancyBM";
import { WhyClaudeCode, WHY_CLAUDE_CODE_TOTAL_FRAMES } from "./WhyClaudeCode";
import { QuickContentTips, QUICK_CONTENT_TOTAL_FRAMES } from "./QuickContentTips";
import { PythagorasTheorem, PYTHAGORAS_TOTAL_FRAMES } from "./PythagorasTheorem";
import { QuadraticFormula, QUADRATIC_TOTAL_FRAMES } from "./QuadraticFormula";
import { LogarithmRules, LOGARITHM_TOTAL_FRAMES } from "./LogarithmRules";
import { WhyLogarithms, WHY_LOG_TOTAL_FRAMES } from "./WhyLogarithms";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhyLogarithms"
        component={WhyLogarithms}
        durationInFrames={WHY_LOG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LogarithmRules"
        component={LogarithmRules}
        durationInFrames={LOGARITHM_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="QuadraticFormula"
        component={QuadraticFormula}
        durationInFrames={QUADRATIC_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PythagorasTheorem"
        component={PythagorasTheorem}
        durationInFrames={PYTHAGORAS_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="QuickContentTips"
        component={QuickContentTips}
        durationInFrames={QUICK_CONTENT_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WhyClaudeCode"
        component={WhyClaudeCode}
        durationInFrames={WHY_CLAUDE_CODE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VacancyBM"
        component={VacancyBM}
        durationInFrames={VACANCY_BM_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TiltedCaption"
        component={TiltedCaption}
        durationInFrames={TILTED_CAPTION_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NoonOjiPortfolio"
        component={NoonOjiPortfolio}
        durationInFrames={NOONOJI_PORTFOLIO_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="NoonOjiNotebookLM"
        component={NoonOjiNotebookLM}
        durationInFrames={NOONOJI_NLM_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="NoonOjiTest"
        component={NoonOjiTest}
        durationInFrames={NOONOJI_TEST_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="NotebookLMTutorial"
        component={NotebookLMTutorial}
        durationInFrames={NLM_TUTORIAL_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="NetflixVsYoutube"
        component={NetflixVsYoutube}
        durationInFrames={NETFLIX_YOUTUBE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DiscordBotTutorial"
        component={DiscordBotTutorial}
        durationInFrames={DISCORD_BOT_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="RemotinoVoxHousing"
        component={RemotinoVoxHousing}
        durationInFrames={REMOTINO_VOX_HOUSING_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChatGPTvsClaude"
        component={ChatGPTvsClaude}
        durationInFrames={CHATGPT_CLAUDE_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SeoulVsTokyo"
        component={SeoulVsTokyo}
        durationInFrames={SEOUL_TOKYO_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CoffeePrice"
        component={CoffeePrice}
        durationInFrames={COFFEE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HighOutputClubThanks"
        component={HighOutputClubThanksVideo}
        durationInFrames={HOC_THANKS_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HOCHackathonTerminal2026"
        component={HOCHackathonTerminal2026}
        durationInFrames={HOC_TERMINAL_2026_FRAMES}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="HOCHackathon2026"
        component={HOCHackathon2026}
        durationInFrames={HOC_HACKATHON_2026_FRAMES}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="BreadPrice"
        component={BreadPrice}
        durationInFrames={BREAD_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ChickenPrice"
        component={ChickenPrice}
        durationInFrames={CHICKEN_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HOCVintage"
        component={HOCVintageScene}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HighOutputClub"
        component={HighOutputClub}
        durationInFrames={HOC_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VoxHousing"
        component={VoxHousing}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VintageTimeline"
        component={VintageTimelineScene}
        durationInFrames={300}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HistoryTimeline"
        component={HistoryTimeline}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VoxTypography"
        component={VoxTypographyComp}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LectureIntro"
        component={LectureIntroVideo}
        durationInFrames={LECTURE_INTRO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NotebookLMVox"
        component={NotebookLMVox}
        durationInFrames={NOTEBOOKLM_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="VoiceMemoExplainer"
        component={VoiceMemoExplainer}
        durationInFrames={VOICEMEMO_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

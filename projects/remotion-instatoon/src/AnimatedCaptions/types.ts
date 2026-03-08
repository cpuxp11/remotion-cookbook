// @remotion/captions의 실제 타입과 일치
export type CaptionToken = {
  text: string;
  fromMs: number;
  toMs: number;
};

export type CaptionPage = {
  text: string;
  startMs: number;
  durationMs: number;
  tokens: CaptionToken[];
};

export type PageComponentProps = {
  page: CaptionPage;
  frame: number;
  fps: number;
  currentMs: number;
  activeColor?: string;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
};

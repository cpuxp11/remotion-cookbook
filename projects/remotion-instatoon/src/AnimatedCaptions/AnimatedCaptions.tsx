import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import type { CaptionPage, PageComponentProps } from './types';

type Props = {
  pages: CaptionPage[];
  PageComponent: React.FC<PageComponentProps & Record<string, unknown>>;
  style?: React.CSSProperties;
} & Record<string, unknown>;

export const AnimatedCaptions: React.FC<Props> = ({
  pages,
  PageComponent,
  style,
  ...extraProps
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // page.startMs ~ page.startMs + page.durationMs 범위로 현재 페이지 판별
  const currentPage = pages.find(
    (p) => currentMs >= p.startMs && currentMs < p.startMs + p.durationMs
  );

  if (!currentPage) return null;

  const pageStartFrame = Math.round((currentPage.startMs / 1000) * fps);
  const pageEntrySpring = spring({
    frame: Math.max(0, frame - pageStartFrame),
    fps,
    config: { damping: 25, stiffness: 180 },
  });

  const pageOpacity = interpolate(pageEntrySpring, [0, 1], [0, 1]);
  const pageY = interpolate(pageEntrySpring, [0, 1], [30, 0]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        opacity: pageOpacity,
        transform: `translateY(${pageY}px)`,
        ...style,
      }}
    >
      <PageComponent
        {...(extraProps as PageComponentProps)}
        page={currentPage}
        frame={frame}
        fps={fps}
        currentMs={currentMs}
      />
    </div>
  );
};

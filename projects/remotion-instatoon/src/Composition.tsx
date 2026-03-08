import {
  AbsoluteFill,
  Img,
  Sequence,
  useCurrentFrame,
  interpolate,
  staticFile,
  spring,
  useVideoConfig,
} from "remotion";

// 각 패널당 프레임 수 (3초 = 90프레임 at 30fps)
const PANEL_DURATION = 90;
const TOTAL_PANELS = 10;

// 패널 컴포넌트 - 페이드 인 + 살짝 줌 효과
const Panel: React.FC<{ panelNumber: number }> = ({ panelNumber }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 페이드 인 (처음 15프레임)
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 스프링 줌 효과 (1.05 → 1.0 으로 살짝 줌아웃)
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 50,
    },
    from: 1.05,
    to: 1,
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
      }}
    >
      <Img
        src={staticFile(`panels/panel_${String(panelNumber).padStart(2, "0")}.png`)}
        style={{
          opacity,
          transform: `scale(${scale})`,
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />
    </AbsoluteFill>
  );
};

export const MyComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {Array.from({ length: TOTAL_PANELS }, (_, i) => (
        <Sequence
          key={i}
          from={i * PANEL_DURATION}
          durationInFrames={PANEL_DURATION}
        >
          <Panel panelNumber={i + 1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

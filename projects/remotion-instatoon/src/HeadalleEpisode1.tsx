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

// 해달리 Episode 1: AI는 어떻게 배울까?
// 4개 패널 + 인트로 + 아웃트로

const INTRO_DURATION = 60; // 2초 인트로
const PANEL_DURATION = 120; // 4초씩 각 패널
const OUTRO_DURATION = 90; // 3초 아웃트로

// 패널 데이터
const panels = [
  {
    id: 1,
    image: "ch1_toon1_001.jpg",
    title: "AI가 강아지를 처음 만났을 때",
    description: "AI는 처음에 강아지가 무엇인지 전혀 몰라요",
  },
  {
    id: 2,
    image: "ch1_toon1_002.jpg",
    title: "많은 강아지 사진을 보며 학습",
    description: "AI는 수많은 강아지 사진에서 공통점을 찾아요",
  },
  {
    id: 3,
    image: "ch1_toon1_003.jpg",
    title: "AI가 발견한 강아지의 특징들",
    description: "4개의 다리, 털, 동그란 눈 등의 특징을 파악해요",
  },
  {
    id: 4,
    image: "ch1_toon1_004.jpg",
    title: "새로운 강아지를 인식하는 AI",
    description: '이제 AI는 새로운 강아지를 보고 "강아지다!"라고 알 수 있어요',
  },
];

// 인트로 컴포넌트
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = spring({
    frame,
    fps,
    config: { damping: 50, stiffness: 100 },
    from: 50,
    to: 0,
  });

  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: 60,
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: "bold",
            color: "white",
            marginBottom: 20,
            textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
          }}
        >
          🦦 해달리와 함께하는 AI 이야기
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: "bold",
            color: "#FFE066",
            textShadow: "3px 3px 6px rgba(0,0,0,0.3)",
          }}
        >
          Episode 1
        </div>
      </div>

      <div
        style={{
          opacity: subtitleOpacity,
          fontSize: 42,
          color: "white",
          marginTop: 40,
          textAlign: "center",
        }}
      >
        AI는 어떻게 배울까요?
      </div>
    </AbsoluteFill>
  );
};

// 패널 컴포넌트
const Panel: React.FC<{ panel: (typeof panels)[0] }> = ({ panel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 이미지 페이드인 + 줌
  const imageOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const imageScale = spring({
    frame,
    fps,
    config: { damping: 80, stiffness: 50 },
    from: 1.1,
    to: 1,
  });

  // 텍스트 애니메이션 (이미지 후 등장)
  const textOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textY = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 50, stiffness: 100 },
    from: 30,
    to: 0,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 40,
      }}
    >
      {/* 패널 이미지 */}
      <div
        style={{
          width: "100%",
          height: "75%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          borderRadius: 20,
        }}
      >
        <Img
          src={staticFile(`headalle/${panel.image}`)}
          style={{
            opacity: imageOpacity,
            transform: `scale(${imageScale})`,
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
            borderRadius: 20,
          }}
        />
      </div>

      {/* 텍스트 오버레이 */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 40,
          right: 40,
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          background: "rgba(0,0,0,0.75)",
          borderRadius: 16,
          padding: "24px 32px",
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: "bold",
            color: "#FFE066",
            marginBottom: 12,
          }}
        >
          {panel.title}
        </div>
        <div
          style={{
            fontSize: 28,
            color: "white",
            lineHeight: 1.4,
          }}
        >
          {panel.description}
        </div>
      </div>

      {/* 패널 번호 */}
      <div
        style={{
          position: "absolute",
          top: 50,
          right: 50,
          width: 60,
          height: 60,
          borderRadius: "50%",
          backgroundColor: "#667eea",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 28,
          fontWeight: "bold",
          color: "white",
          opacity: imageOpacity,
        }}
      >
        {panel.id}/4
      </div>
    </AbsoluteFill>
  );
};

// 아웃트로 컴포넌트
const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame,
    fps,
    config: { damping: 50, stiffness: 80 },
    from: 0.8,
    to: 1,
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 64,
            marginBottom: 30,
          }}
        >
          🎉
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: "bold",
            color: "white",
            marginBottom: 20,
          }}
        >
          AI가 배우는 방법을 알았어요!
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#FFE066",
            marginBottom: 40,
          }}
        >
          다음 에피소드에서 계속됩니다
        </div>
        <div
          style={{
            fontSize: 28,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          🦦 해달리와 함께하는 AI 이야기
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 메인 컴포지션
export const HeadalleEpisode1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a1a2e" }}>
      {/* 인트로 */}
      <Sequence from={0} durationInFrames={INTRO_DURATION}>
        <Intro />
      </Sequence>

      {/* 4개 패널 */}
      {panels.map((panel, index) => (
        <Sequence
          key={panel.id}
          from={INTRO_DURATION + index * PANEL_DURATION}
          durationInFrames={PANEL_DURATION}
        >
          <Panel panel={panel} />
        </Sequence>
      ))}

      {/* 아웃트로 */}
      <Sequence
        from={INTRO_DURATION + panels.length * PANEL_DURATION}
        durationInFrames={OUTRO_DURATION}
      >
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};

// 총 프레임 계산 함수
export const calculateHeadalleEp1Frames = () => {
  return INTRO_DURATION + panels.length * PANEL_DURATION + OUTRO_DURATION;
};

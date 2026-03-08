import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";

// 꼬리 방향
type TailDirection = "bottom" | "top" | "left" | "right" | "none";
// 말풍선 모양
type BubbleShape = "square" | "round" | "circle";

interface CSSComicBubbleProps {
  x: number;
  y: number;
  text: string;
  // 스타일
  tailDirection?: TailDirection;
  shape?: BubbleShape;
  // 크기 (auto면 텍스트에 맞춤)
  maxWidth?: number;
  minWidth?: number;
  // 커스터마이징
  fontSize?: number;
  fontFamily?: string;
  textColor?: string;
  bubbleColor?: string;
  borderColor?: string;
  borderSize?: number;
  // 꼬리 크기
  arrowWidth?: number;
  arrowHeight?: number;
  // 애니메이션
  animate?: boolean;
}

export const CSSComicBubble: React.FC<CSSComicBubbleProps> = ({
  x,
  y,
  text,
  tailDirection = "bottom",
  shape = "round",
  maxWidth = 400,
  minWidth = 100,
  fontSize = 24,
  fontFamily = '"Noto Sans KR", sans-serif',
  textColor = "#000",
  bubbleColor = "#fff",
  borderColor = "#333",
  borderSize = 3,
  arrowWidth = 12,
  arrowHeight = 20,
  animate = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 스프링 애니메이션
  const scale = animate
    ? spring({
        frame,
        fps,
        config: { damping: 12, stiffness: 200, mass: 0.5 },
        from: 0,
        to: 1,
      })
    : 1;

  const opacity = animate
    ? interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" })
    : 1;

  // 모양에 따른 border-radius
  const getBorderRadius = () => {
    switch (shape) {
      case "square":
        return "0";
      case "round":
        return "1em";
      case "circle":
        return "100%";
      default:
        return "1em";
    }
  };

  // 꼬리 스타일
  const getTailStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      content: '""',
      position: "absolute",
      borderStyle: "solid",
    };

    switch (tailDirection) {
      case "bottom":
        return {
          ...base,
          bottom: `calc(-${arrowHeight * 2}px + 1px)`,
          left: "30%",
          borderWidth: `${arrowHeight}px ${arrowWidth}px`,
          borderColor: `${bubbleColor} transparent transparent`,
        };
      case "top":
        return {
          ...base,
          top: `calc(-${arrowHeight * 2}px + 1px)`,
          left: "30%",
          borderWidth: `${arrowHeight}px ${arrowWidth}px`,
          borderColor: `transparent transparent ${bubbleColor}`,
        };
      case "left":
        return {
          ...base,
          top: "40%",
          left: `calc(-${arrowHeight * 2}px + 1px)`,
          borderWidth: `${arrowWidth}px ${arrowHeight}px`,
          borderColor: `transparent ${bubbleColor} transparent transparent`,
        };
      case "right":
        return {
          ...base,
          top: "40%",
          right: `calc(-${arrowHeight * 2}px + 1px)`,
          borderWidth: `${arrowWidth}px ${arrowHeight}px`,
          borderColor: `transparent transparent transparent ${bubbleColor}`,
        };
      default:
        return {};
    }
  };

  // 꼬리 테두리 스타일
  const getTailBorderStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      content: '""',
      position: "absolute",
      borderStyle: "solid",
    };

    switch (tailDirection) {
      case "bottom":
        return {
          ...base,
          bottom: `calc(-${arrowHeight * 2}px - ${borderSize * 2.5}px)`,
          left: `calc(30% - ${borderSize}px)`,
          borderWidth: `${arrowHeight + borderSize}px ${arrowWidth + borderSize}px`,
          borderColor: `${borderColor} transparent transparent`,
        };
      case "top":
        return {
          ...base,
          top: `calc(-${arrowHeight * 2}px - ${borderSize * 2.5}px)`,
          left: `calc(30% - ${borderSize}px)`,
          borderWidth: `${arrowHeight + borderSize}px ${arrowWidth + borderSize}px`,
          borderColor: `transparent transparent ${borderColor}`,
        };
      case "left":
        return {
          ...base,
          top: `calc(40% - ${borderSize}px)`,
          left: `calc(-${arrowHeight * 2}px - ${borderSize * 2.5}px)`,
          borderWidth: `${arrowWidth + borderSize}px ${arrowHeight + borderSize}px`,
          borderColor: `transparent ${borderColor} transparent transparent`,
        };
      case "right":
        return {
          ...base,
          top: `calc(40% - ${borderSize}px)`,
          right: `calc(-${arrowHeight * 2}px - ${borderSize * 2.5}px)`,
          borderWidth: `${arrowWidth + borderSize}px ${arrowHeight + borderSize}px`,
          borderColor: `transparent transparent transparent ${borderColor}`,
        };
      default:
        return {};
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        opacity,
      }}
    >
      {/* 말풍선 본체 */}
      <div
        style={{
          position: "relative",
          display: "inline-block",
          maxWidth,
          minWidth,
          padding: shape === "circle" ? "2em" : "1em 1.2em",
          backgroundColor: bubbleColor,
          borderRadius: getBorderRadius(),
          boxShadow: `0 0 0 ${borderSize}px ${borderColor}`,
          textAlign: "center",
          fontFamily,
          fontSize,
          fontWeight: "bold",
          color: textColor,
          lineHeight: 1.4,
          wordBreak: "keep-all",
        }}
      >
        {text}

        {/* 꼬리 테두리 (::before) */}
        {tailDirection !== "none" && (
          <span style={getTailBorderStyles()} />
        )}

        {/* 꼬리 본체 (::after) */}
        {tailDirection !== "none" && (
          <span style={getTailStyles()} />
        )}
      </div>
    </div>
  );
};

// 외침 말풍선 (빨간 테두리 + 굵은 선)
export const ShoutBubble: React.FC<Omit<CSSComicBubbleProps, "borderColor" | "borderSize" | "textColor">> = (props) => (
  <CSSComicBubble
    {...props}
    borderColor="#c00"
    borderSize={4}
    textColor="#c00"
    shape="round"
  />
);

// 생각 말풍선 (점선 효과는 CSS로 어려워서 회색 테두리로 대체)
export const ThinkBubble: React.FC<Omit<CSSComicBubbleProps, "borderColor" | "shape">> = (props) => (
  <CSSComicBubble
    {...props}
    borderColor="#888"
    shape="circle"
    tailDirection="none"
  />
);

// 데모 컴포지션
export const CSSComicBubbleDemo: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#e8e8e8",
        position: "relative",
        padding: 40,
      }}
    >
      {/* 일반 말풍선 - 아래 꼬리 */}
      <CSSComicBubble
        x={50}
        y={30}
        text="안녕하세요! 저는 눈오지입니다."
        tailDirection="bottom"
        shape="round"
        maxWidth={350}
      />

      {/* 짧은 텍스트 */}
      <CSSComicBubble
        x={450}
        y={30}
        text="오!"
        tailDirection="bottom"
        shape="round"
        fontSize={32}
      />

      {/* 긴 텍스트 - 자동 줄바꿈 */}
      <CSSComicBubble
        x={550}
        y={30}
        text="이건 좀 긴 문장인데 자동으로 줄바꿈이 될까요?"
        tailDirection="bottom"
        shape="round"
        maxWidth={250}
      />

      {/* 외침 */}
      <ShoutBubble
        x={50}
        y={180}
        text="퇴사합니다!!!"
        tailDirection="bottom"
        fontSize={28}
      />

      {/* 왼쪽 꼬리 */}
      <CSSComicBubble
        x={300}
        y={180}
        text="왼쪽에서 말하는 중"
        tailDirection="left"
        shape="round"
      />

      {/* 오른쪽 꼬리 */}
      <CSSComicBubble
        x={550}
        y={180}
        text="오른쪽으로!"
        tailDirection="right"
        shape="round"
      />

      {/* 위 꼬리 */}
      <CSSComicBubble
        x={50}
        y={350}
        text="위에서 말해요"
        tailDirection="top"
        shape="round"
      />

      {/* 사각형 */}
      <CSSComicBubble
        x={280}
        y={350}
        text="각진 말풍선"
        tailDirection="bottom"
        shape="square"
      />

      {/* 생각 풍선 */}
      <ThinkBubble
        x={480}
        y={330}
        text="생각중..."
        fontSize={20}
      />

      {/* 꼬리 없는 나레이션 */}
      <CSSComicBubble
        x={50}
        y={500}
        text="그렇게 그의 하루가 시작되었다."
        tailDirection="none"
        shape="round"
        bubbleColor="#f5f5dc"
        borderColor="#8b7355"
        maxWidth={500}
      />

      {/* 커스텀 색상 */}
      <CSSComicBubble
        x={450}
        y={500}
        text="컬러 커스텀!"
        tailDirection="bottom"
        shape="round"
        bubbleColor="#ffe4e1"
        borderColor="#ff69b4"
        textColor="#c71585"
      />
    </div>
  );
};

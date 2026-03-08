import React, { useEffect, useRef, useMemo } from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import rough from "roughjs";

// 말풍선 스타일 타입
type BubbleStyle = "normal" | "shout" | "think" | "whisper";
type TailDirection = "bottom" | "left" | "right" | "top" | "none";

interface RoughBubbleProps {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  style?: BubbleStyle;
  tailDirection?: TailDirection;
  tailPosition?: number; // 0~1 사이, 꼬리 위치
  // 커스터마이징
  roughness?: number;
  strokeColor?: string;
  fillColor?: string;
  fontSize?: number;
  fontFamily?: string;
  // 애니메이션
  animate?: boolean;
}

export const RoughBubble: React.FC<RoughBubbleProps> = ({
  x,
  y,
  width,
  height,
  text,
  style = "normal",
  tailDirection = "bottom",
  tailPosition = 0.3,
  roughness = 1.2,
  strokeColor = "#333",
  fillColor = "white",
  fontSize = 24,
  fontFamily = '"Noto Sans KR", sans-serif',
  animate = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const svgRef = useRef<SVGSVGElement>(null);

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

  // 스타일별 설정
  const styleConfig = useMemo(() => {
    switch (style) {
      case "shout":
        return {
          roughness: 2,
          strokeWidth: 4,
          fillStyle: "solid" as const,
          extraStyle: { fontWeight: "bold" as const, color: "#d00" },
        };
      case "think":
        return {
          roughness: 0.8,
          strokeWidth: 2,
          fillStyle: "solid" as const,
          extraStyle: { fontStyle: "italic" as const, color: "#666" },
        };
      case "whisper":
        return {
          roughness: 0.5,
          strokeWidth: 1,
          fillStyle: "solid" as const,
          extraStyle: { fontSize: fontSize * 0.8, color: "#888" },
        };
      default:
        return {
          roughness,
          strokeWidth: 3,
          fillStyle: "solid" as const,
          extraStyle: {},
        };
    }
  }, [style, roughness, fontSize]);

  // 꼬리 좌표 계산 - 말풍선 바깥으로 연결
  const getTailPoints = (): [number, number][] => {
    const padding = 15;
    const tailHeight = 30; // 꼬리 길이

    // 말풍선 본체 경계
    const bubbleLeft = padding;
    const bubbleRight = width - padding;
    const bubbleTop = padding;
    const bubbleBottom = height - tailHeight - padding; // 꼬리 공간 확보

    switch (tailDirection) {
      case "bottom": {
        const baseX = bubbleLeft + (bubbleRight - bubbleLeft) * tailPosition;
        // 꼬리가 말풍선 하단 테두리에서 시작
        return [
          [baseX - 15, bubbleBottom],      // 왼쪽 시작점
          [baseX + 15, bubbleBottom],      // 오른쪽 시작점
          [baseX - 5, height - 5],         // 꼬리 끝점
        ];
      }
      case "left": {
        const baseY = bubbleTop + (bubbleBottom - bubbleTop) * tailPosition;
        return [
          [bubbleLeft, baseY - 15],
          [bubbleLeft, baseY + 15],
          [5, baseY],
        ];
      }
      case "right": {
        const baseY = bubbleTop + (bubbleBottom - bubbleTop) * tailPosition;
        return [
          [bubbleRight, baseY - 15],
          [bubbleRight, baseY + 15],
          [width - 5, baseY],
        ];
      }
      case "top": {
        const baseX = bubbleLeft + (bubbleRight - bubbleLeft) * tailPosition;
        return [
          [baseX - 15, bubbleTop],
          [baseX + 15, bubbleTop],
          [baseX, 5],
        ];
      }
      default:
        return [];
    }
  };

  // Rough.js로 그리기
  useEffect(() => {
    if (!svgRef.current) return;

    // 기존 내용 지우기
    while (svgRef.current.firstChild) {
      svgRef.current.removeChild(svgRef.current.firstChild);
    }

    const rc = rough.svg(svgRef.current);
    const padding = 15;
    const tailHeight = tailDirection !== "none" ? 30 : 0;

    // 말풍선 본체 영역 계산
    const bubbleX = padding;
    const bubbleY = padding;
    const bubbleWidth = width - padding * 2;
    const bubbleHeight = height - tailHeight - padding * 2;

    // 말풍선 본체
    if (style === "think") {
      // 생각 풍선: 둥근 형태
      const bubble = rc.ellipse(
        width / 2,
        bubbleY + bubbleHeight / 2,
        bubbleWidth,
        bubbleHeight,
        {
          roughness: styleConfig.roughness,
          stroke: strokeColor,
          strokeWidth: styleConfig.strokeWidth,
          fill: fillColor,
          fillStyle: styleConfig.fillStyle,
        }
      );
      svgRef.current.appendChild(bubble);

      // 생각 풍선 작은 원들 (꼬리 역할)
      if (tailDirection !== "none") {
        const tailBaseX = padding + bubbleWidth * tailPosition;
        const smallCircle1 = rc.circle(
          tailBaseX,
          bubbleY + bubbleHeight + 10,
          15,
          {
            roughness: 0.8,
            stroke: strokeColor,
            fill: fillColor,
          }
        );
        const smallCircle2 = rc.circle(
          tailBaseX - 8,
          bubbleY + bubbleHeight + 25,
          10,
          {
            roughness: 0.8,
            stroke: strokeColor,
            fill: fillColor,
          }
        );
        svgRef.current.appendChild(smallCircle1);
        svgRef.current.appendChild(smallCircle2);
      }
    } else {
      // 일반/외침/속삭임: 둥근 사각형
      const bubble = rc.rectangle(
        bubbleX,
        bubbleY,
        bubbleWidth,
        bubbleHeight,
        {
          roughness: styleConfig.roughness,
          stroke: strokeColor,
          strokeWidth: styleConfig.strokeWidth,
          fill: fillColor,
          fillStyle: styleConfig.fillStyle,
        }
      );
      svgRef.current.appendChild(bubble);

      // 꼬리
      if (tailDirection !== "none") {
        const tailPoints = getTailPoints();
        if (tailPoints.length > 0) {
          const tail = rc.polygon(tailPoints, {
            roughness: styleConfig.roughness * 0.8,
            stroke: strokeColor,
            strokeWidth: styleConfig.strokeWidth,
            fill: fillColor,
            fillStyle: styleConfig.fillStyle,
          });
          svgRef.current.appendChild(tail);
        }
      }
    }
  }, [
    width,
    height,
    style,
    tailDirection,
    tailPosition,
    strokeColor,
    fillColor,
    styleConfig,
  ]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        opacity,
      }}
    >
      {/* Rough.js SVG 말풍선 */}
      <svg
        ref={svgRef}
        width={width}
        height={height}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.15))",
        }}
      />

      {/* 텍스트 오버레이 - 말풍선 본체 영역에만 */}
      <div
        style={{
          position: "absolute",
          top: 15, // padding
          left: 15,
          width: width - 30,
          height: tailDirection !== "none" ? height - 30 - 30 : height - 30, // padding*2 + tailHeight
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "10px",
          boxSizing: "border-box",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize,
            fontFamily,
            fontWeight: 600,
            textAlign: "center",
            lineHeight: 1.4,
            color: "#333",
            wordBreak: "keep-all",
            ...styleConfig.extraStyle,
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};

// 여러 말풍선 데모 컴포지션
export const RoughBubbleDemo: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#f5f5f5",
        position: "relative",
      }}
    >
      {/* 일반 말풍선 */}
      <RoughBubble
        x={50}
        y={50}
        width={300}
        height={150}
        text="안녕하세요! 저는 눈오지입니다."
        style="normal"
        tailDirection="bottom"
        tailPosition={0.3}
      />

      {/* 외침 말풍선 */}
      <RoughBubble
        x={400}
        y={50}
        width={280}
        height={140}
        text="퇴사요!"
        style="shout"
        tailDirection="bottom"
        tailPosition={0.7}
        roughness={2}
      />

      {/* 생각 풍선 */}
      <RoughBubble
        x={50}
        y={250}
        width={320}
        height={160}
        text="이게 맞나...?"
        style="think"
        tailDirection="bottom"
        tailPosition={0.2}
      />

      {/* 속삭임 */}
      <RoughBubble
        x={400}
        y={250}
        width={260}
        height={120}
        text="(몰래 말하는 중...)"
        style="whisper"
        tailDirection="left"
        tailPosition={0.5}
      />

      {/* 꼬리 없는 나레이션 */}
      <RoughBubble
        x={200}
        y={450}
        width={400}
        height={100}
        text="그렇게 그의 하루가 시작되었다."
        style="normal"
        tailDirection="none"
        roughness={0.8}
      />
    </div>
  );
};

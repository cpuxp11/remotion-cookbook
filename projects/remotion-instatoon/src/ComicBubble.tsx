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
type TailDirection = "bottom-left" | "bottom-right" | "left" | "right" | "none";

interface ComicBubbleProps {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  style?: BubbleStyle;
  tailDirection?: TailDirection;
  // 커스터마이징
  roughness?: number;
  strokeColor?: string;
  fillColor?: string;
  fontSize?: number;
  fontFamily?: string;
  borderRadius?: number;
  // 애니메이션
  animate?: boolean;
}

export const ComicBubble: React.FC<ComicBubbleProps> = ({
  x,
  y,
  width,
  height,
  text,
  style = "normal",
  tailDirection = "bottom-left",
  roughness = 1.5,
  strokeColor = "#333",
  fillColor = "white",
  fontSize = 24,
  fontFamily = '"Noto Sans KR", sans-serif',
  borderRadius = 20,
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
          roughness: 2.5,
          strokeWidth: 4,
          borderRadius: 10,
          extraStyle: { fontWeight: "bold" as const, color: "#d00" },
        };
      case "think":
        return {
          roughness: 0.8,
          strokeWidth: 2,
          borderRadius: 50, // 더 둥글게
          extraStyle: { fontStyle: "italic" as const, color: "#666" },
        };
      case "whisper":
        return {
          roughness: 0.5,
          strokeWidth: 1.5,
          borderRadius: 15,
          extraStyle: { fontSize: fontSize * 0.85, color: "#888" },
        };
      default:
        return {
          roughness,
          strokeWidth: 3,
          borderRadius,
          extraStyle: {},
        };
    }
  }, [style, roughness, fontSize, borderRadius]);

  // 꼬리 높이
  const tailHeight = tailDirection !== "none" ? 25 : 0;

  // 말풍선 본체 영역
  const bubbleHeight = height - tailHeight;

  // Rough.js로 둥근 사각형 + 꼬리 SVG Path 생성
  useEffect(() => {
    if (!svgRef.current) return;

    // 기존 내용 지우기
    while (svgRef.current.firstChild) {
      svgRef.current.removeChild(svgRef.current.firstChild);
    }

    const rc = rough.svg(svgRef.current);
    const r = styleConfig.borderRadius;
    const bw = width;
    const bh = bubbleHeight;

    // 둥근 사각형 + 꼬리를 하나의 path로 생성
    let path = "";

    if (style === "think") {
      // 생각 풍선: 타원형
      const ellipse = rc.ellipse(width / 2, bh / 2, bw - 20, bh - 20, {
        roughness: styleConfig.roughness,
        stroke: strokeColor,
        strokeWidth: styleConfig.strokeWidth,
        fill: fillColor,
        fillStyle: "solid",
      });
      svgRef.current.appendChild(ellipse);

      // 작은 원들 (꼬리)
      if (tailDirection !== "none") {
        const tailX = tailDirection === "bottom-left" ? width * 0.25 : width * 0.75;
        const c1 = rc.circle(tailX, bh + 8, 18, {
          roughness: 0.8,
          stroke: strokeColor,
          strokeWidth: 2,
          fill: fillColor,
          fillStyle: "solid",
        });
        const c2 = rc.circle(tailX - 12, bh + 22, 12, {
          roughness: 0.8,
          stroke: strokeColor,
          strokeWidth: 2,
          fill: fillColor,
          fillStyle: "solid",
        });
        svgRef.current.appendChild(c1);
        svgRef.current.appendChild(c2);
      }
    } else {
      // 일반/외침/속삭임: 둥근 사각형 + 삼각형 꼬리

      // 꼬리 위치 계산
      let tailStartX = 0;
      let tailEndX = 0;
      let tailTipX = 0;
      let tailTipY = height;

      if (tailDirection === "bottom-left") {
        tailStartX = width * 0.15;
        tailEndX = width * 0.30;
        tailTipX = width * 0.10;
      } else if (tailDirection === "bottom-right") {
        tailStartX = width * 0.70;
        tailEndX = width * 0.85;
        tailTipX = width * 0.90;
      } else if (tailDirection === "left") {
        // 왼쪽 꼬리는 별도 처리
      } else if (tailDirection === "right") {
        // 오른쪽 꼬리는 별도 처리
      }

      // 둥근 사각형 path (시계 방향)
      // 좌상단에서 시작
      path = `
        M ${r} 0
        L ${bw - r} 0
        Q ${bw} 0 ${bw} ${r}
        L ${bw} ${bh - r}
        Q ${bw} ${bh} ${bw - r} ${bh}
      `;

      // 하단 변 + 꼬리 (bottom-left 또는 bottom-right)
      if (tailDirection === "bottom-left") {
        path += `
          L ${tailEndX} ${bh}
          L ${tailTipX} ${tailTipY}
          L ${tailStartX} ${bh}
          L ${r} ${bh}
        `;
      } else if (tailDirection === "bottom-right") {
        path += `
          L ${tailEndX} ${bh}
          L ${tailTipX} ${tailTipY}
          L ${tailStartX} ${bh}
          L ${r} ${bh}
        `;
      } else {
        path += `L ${r} ${bh}`;
      }

      // 좌하단 -> 좌상단
      path += `
        Q 0 ${bh} 0 ${bh - r}
        L 0 ${r}
        Q 0 0 ${r} 0
        Z
      `;

      const bubble = rc.path(path, {
        roughness: styleConfig.roughness,
        stroke: strokeColor,
        strokeWidth: styleConfig.strokeWidth,
        fill: fillColor,
        fillStyle: "solid",
      });
      svgRef.current.appendChild(bubble);

      // 왼쪽/오른쪽 꼬리 (별도 삼각형)
      if (tailDirection === "left") {
        const tailY = bh * 0.4;
        const leftTail = rc.polygon(
          [
            [0, tailY - 12],
            [0, tailY + 12],
            [-20, tailY + 5],
          ],
          {
            roughness: styleConfig.roughness * 0.8,
            stroke: strokeColor,
            strokeWidth: styleConfig.strokeWidth,
            fill: fillColor,
            fillStyle: "solid",
          }
        );
        svgRef.current.appendChild(leftTail);
      } else if (tailDirection === "right") {
        const tailY = bh * 0.4;
        const rightTail = rc.polygon(
          [
            [bw, tailY - 12],
            [bw, tailY + 12],
            [bw + 20, tailY + 5],
          ],
          {
            roughness: styleConfig.roughness * 0.8,
            stroke: strokeColor,
            strokeWidth: styleConfig.strokeWidth,
            fill: fillColor,
            fillStyle: "solid",
          }
        );
        svgRef.current.appendChild(rightTail);
      }
    }
  }, [
    width,
    height,
    bubbleHeight,
    style,
    tailDirection,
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
        width={width + 40} // 좌우 꼬리 공간
        height={height + 10}
        style={{
          position: "absolute",
          top: 0,
          left: tailDirection === "left" ? -20 : 0,
          filter: "drop-shadow(2px 4px 8px rgba(0,0,0,0.2))",
        }}
      />

      {/* 텍스트 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height: bubbleHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "15px 20px",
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

// 데모 컴포지션
export const ComicBubbleDemo: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#f0f0f0",
        position: "relative",
      }}
    >
      {/* 일반 말풍선 - 왼쪽 아래 꼬리 */}
      <ComicBubble
        x={50}
        y={40}
        width={320}
        height={130}
        text="안녕하세요! 저는 눈오지입니다."
        style="normal"
        tailDirection="bottom-left"
      />

      {/* 외침 말풍선 - 오른쪽 아래 꼬리 */}
      <ComicBubble
        x={420}
        y={40}
        width={280}
        height={120}
        text="퇴사합니다!"
        style="shout"
        tailDirection="bottom-right"
      />

      {/* 생각 풍선 */}
      <ComicBubble
        x={50}
        y={200}
        width={300}
        height={140}
        text="이게 맞나...?"
        style="think"
        tailDirection="bottom-left"
      />

      {/* 속삭임 - 왼쪽 꼬리 */}
      <ComicBubble
        x={420}
        y={200}
        width={280}
        height={110}
        text="(몰래 말하는 중...)"
        style="whisper"
        tailDirection="left"
      />

      {/* 오른쪽 꼬리 */}
      <ComicBubble
        x={50}
        y={370}
        width={300}
        height={110}
        text="저기요~!"
        style="normal"
        tailDirection="right"
      />

      {/* 꼬리 없는 나레이션 */}
      <ComicBubble
        x={400}
        y={370}
        width={350}
        height={90}
        text="그렇게 그의 하루가 시작되었다."
        style="normal"
        tailDirection="none"
        roughness={0.8}
      />

      {/* 긴 텍스트 */}
      <ComicBubble
        x={50}
        y={510}
        width={450}
        height={150}
        text="오늘도 열심히 일했는데 왜 퇴근 시간은 안 오는 거죠? 시계가 고장난 건가..."
        style="normal"
        tailDirection="bottom-left"
        fontSize={22}
      />
    </div>
  );
};

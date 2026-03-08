import React, { useRef, useEffect, useState } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import rough from "roughjs";

// 빈티지 팔레트 (원본 이미지 기준)
const V = {
  bg: "#F4F1E1",
  ink: "#2C2F29",
  green: "#53A567",
  muted: "#7A7A6A",
};

// 타임라인 이벤트 데이터
const EVENTS = [
  {
    year: 2010,
    price: "4.2억",
    label: "금융위기 이후 회복",
    side: "left" as const,
    highlight: false,
  },
  {
    year: 2015,
    price: "5.3억",
    label: "저금리 기조 시작",
    side: "right" as const,
    highlight: false,
  },
  {
    year: 2018,
    price: "7.1억",
    label: "부동산 대책 연속 발표",
    side: "left" as const,
    highlight: false,
  },
  {
    year: 2021,
    price: "11.5억",
    label: "역대 최고점 도달",
    side: "right" as const,
    highlight: true,
  },
  {
    year: 2024,
    price: "10.8억",
    label: "고금리 조정 후 재상승",
    side: "left" as const,
    highlight: false,
  },
];

// roughjs 손그림 언더라인 컴포넌트
const HandDrawnUnderline: React.FC<{
  width: number;
  color: string;
  progress: number;
}> = ({ width, color, progress }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [pathD, setPathD] = useState("");

  useEffect(() => {
    if (!svgRef.current) return;
    const rc = rough.svg(svgRef.current);
    const line = rc.line(0, 8, width, 8, {
      roughness: 1.8,
      stroke: color,
      strokeWidth: 3,
      disableMultiStroke: false,
    });
    const d = line.querySelector("path")?.getAttribute("d") ?? "";
    setPathD(d);
  }, [width, color]);

  const totalLen = 300;
  const offset = totalLen * (1 - progress);

  return (
    <svg ref={svgRef} width={width} height={18} style={{ overflow: "visible" }}>
      {pathD && (
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeDasharray={`${totalLen}`}
          strokeDashoffset={offset}
        />
      )}
    </svg>
  );
};

type EventItem = (typeof EVENTS)[0];

// 단일 타임라인 노드
const TimelineNode: React.FC<{
  event: EventItem;
  yPos: number;
  centerX: number;
  startFrame: number;
}> = ({ event, yPos, centerX, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const nodeScale = spring({ frame: f, fps, config: { damping: 8 } });
  const contentAppear = spring({
    frame: f - 8,
    fps,
    config: { damping: 20, stiffness: 180 },
  });
  const underlineProgress = interpolate(f, [20, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const isLeft = event.side === "left";
  const nodeRadius = event.highlight ? 14 : 10;

  // 텍스트 영역 위치 (중앙선에서 수평으로 떨어진 곳)
  const textOffsetX = 80;
  const textAnchor = isLeft ? "end" : "start";
  const textX = isLeft
    ? centerX - textOffsetX - 40
    : centerX + textOffsetX + 40;

  // 수평 연결선 끝점
  const lineEndX = isLeft
    ? centerX - nodeRadius * nodeScale - 40
    : centerX + nodeRadius * nodeScale + 40;

  return (
    <g>
      {/* 노드 원 */}
      <circle
        cx={centerX}
        cy={yPos}
        r={nodeRadius * nodeScale}
        fill={V.bg}
        stroke={event.highlight ? V.green : V.ink}
        strokeWidth={event.highlight ? 4 : 3}
      />
      {event.highlight && (
        <circle
          cx={centerX}
          cy={yPos}
          r={6 * nodeScale}
          fill={V.green}
        />
      )}

      {/* 수평 연결선 */}
      <line
        x1={isLeft ? centerX - nodeRadius * nodeScale : centerX + nodeRadius * nodeScale}
        y1={yPos}
        x2={lineEndX}
        y2={yPos}
        stroke={V.ink}
        strokeWidth={1.5}
        opacity={contentAppear}
        strokeDasharray="4 3"
      />

      {/* 연도 텍스트 */}
      <text
        x={textX}
        y={yPos - 32}
        textAnchor={textAnchor}
        fontFamily="Courier Prime, Courier, monospace"
        fontSize={52}
        fontWeight="bold"
        fill={event.highlight ? V.green : V.ink}
        opacity={contentAppear}
      >
        {event.year}
      </text>

      {/* 가격 텍스트 */}
      <text
        x={textX}
        y={yPos - 2}
        textAnchor={textAnchor}
        fontFamily="Georgia, serif"
        fontSize={30}
        fontWeight="bold"
        fill={V.ink}
        opacity={contentAppear}
      >
        {event.price}
      </text>

      {/* 설명 텍스트 */}
      <text
        x={textX}
        y={yPos + 26}
        textAnchor={textAnchor}
        fontFamily="Georgia, serif"
        fontSize={22}
        fill={V.muted}
        fontStyle="italic"
        opacity={contentAppear}
      >
        {event.label}
      </text>

      {/* foreignObject로 roughjs 언더라인 삽입 */}
      <foreignObject
        x={isLeft ? textX - 300 : textX}
        y={yPos + 32}
        width={300}
        height={20}
        opacity={contentAppear}
      >
        <div>
          <HandDrawnUnderline
            width={300}
            color={event.highlight ? V.green : V.ink}
            progress={underlineProgress}
          />
        </div>
      </foreignObject>
    </g>
  );
};

// 메인 씬
export const VintageTimelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const W = 1920;
  const H = 1080;
  const centerX = W / 2;
  const timelineTop = 130;
  const timelineBottom = H - 100;
  const nodeSpacing = (timelineBottom - timelineTop) / (EVENTS.length - 1);

  // 타임라인 선 그려지기
  const lineProgress = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 타이틀 등장
  const titleAppear = spring({ frame, fps, config: { damping: 20, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ backgroundColor: V.bg, fontFamily: "Georgia, serif" }}>
      {/* 배경 종이 질감 */}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter id="paper-texture">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={V.bg}
          filter="url(#paper-texture)"
          opacity={0.06}
        />
      </svg>

      {/* 상단 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleAppear,
          transform: `translateY(${(1 - titleAppear) * -20}px)`,
        }}
      >
        <span
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 38,
            fontWeight: "bold",
            color: V.ink,
            letterSpacing: "0.05em",
          }}
        >
          서울 아파트 가격의 역사
        </span>
        <span
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 24,
            color: V.muted,
            marginLeft: 20,
            fontStyle: "italic",
          }}
        >
          2010 — 2024
        </span>
      </div>

      {/* SVG 메인 타임라인 */}
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {/* 수직 점선 타임라인 */}
        <line
          x1={centerX}
          y1={timelineTop}
          x2={centerX}
          y2={timelineTop + (timelineBottom - timelineTop) * lineProgress}
          stroke={V.ink}
          strokeWidth={4}
          strokeDasharray="16 12"
          strokeLinecap="round"
        />

        {/* 각 이벤트 노드 */}
        {EVENTS.map((event, i) => {
          const yPos = timelineTop + i * nodeSpacing;
          const nodeStartFrame = 15 + i * 28;
          if (frame < nodeStartFrame) return null;
          return (
            <TimelineNode
              key={event.year}
              event={event}
              yPos={yPos}
              centerX={centerX}
              startFrame={nodeStartFrame}
            />
          );
        })}
      </svg>

      {/* 하단 출처 */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          right: 60,
          fontFamily: "Georgia, serif",
          fontSize: 20,
          color: V.muted,
          fontStyle: "italic",
          opacity: 0.7,
        }}
      >
        Source: KB부동산 · 2024
      </div>
    </AbsoluteFill>
  );
};

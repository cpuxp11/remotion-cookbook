import React, { useRef, useEffect, useState } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import rough from "roughjs";

// HOC 빈티지 팔레트 (크림 + HOC 포인트)
const V = {
  bg: "#F4F1E1",
  ink: "#2C2F29",
  accent: "#1100F5",   // HOC 블루를 포인트로
  muted: "#7A7A6A",
};

// 해커톤 타임라인 이벤트
const EVENTS = [
  {
    time: "DAY 0",
    label: "팀 결성, 아이디어 공유",
    side: "left" as const,
    highlight: false,
  },
  {
    time: "12H",
    label: "밤새 코딩 시작",
    side: "right" as const,
    highlight: false,
  },
  {
    time: "24H",
    label: "프로토타입 완성",
    side: "left" as const,
    highlight: false,
  },
  {
    time: "48H",
    label: "세상에 선보이다",
    side: "right" as const,
    highlight: true,   // ← 클라이맥스
  },
  {
    time: "NOW",
    label: "여러분을 응원합니다 ⚡",
    side: "left" as const,
    highlight: false,
  },
];

// roughjs 손그림 밑줄
export const HandDrawnUnderline: React.FC<{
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
  const offset = totalLen * (1 - Math.max(0, progress));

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

// 타임라인 노드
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
    extrapolateLeft: "clamp",
  });

  const isLeft = event.side === "left";
  const nodeRadius = event.highlight ? 14 : 10;
  const textOffsetX = 80;
  const textX = isLeft
    ? centerX - textOffsetX - 40
    : centerX + textOffsetX + 40;
  const lineEndX = isLeft
    ? centerX - nodeRadius * nodeScale - 40
    : centerX + nodeRadius * nodeScale + 40;
  const textAnchor = isLeft ? "end" : "start";

  return (
    <g>
      {/* 노드 원 */}
      <circle
        cx={centerX}
        cy={yPos}
        r={nodeRadius * Math.max(0, nodeScale)}
        fill={V.bg}
        stroke={event.highlight ? V.accent : V.ink}
        strokeWidth={event.highlight ? 4 : 3}
      />
      {event.highlight && (
        <circle
          cx={centerX}
          cy={yPos}
          r={6 * Math.max(0, nodeScale)}
          fill={V.accent}
        />
      )}

      {/* 수평 점선 연결 */}
      <line
        x1={isLeft ? centerX - nodeRadius * Math.max(0, nodeScale) : centerX + nodeRadius * Math.max(0, nodeScale)}
        y1={yPos}
        x2={lineEndX}
        y2={yPos}
        stroke={V.ink}
        strokeWidth={1.5}
        opacity={Math.max(0, contentAppear)}
        strokeDasharray="4 3"
      />

      {/* 시간 텍스트 */}
      <text
        x={textX}
        y={yPos - 28}
        textAnchor={textAnchor}
        fontFamily="Courier Prime, Courier, monospace"
        fontSize={48}
        fontWeight="bold"
        fill={event.highlight ? V.accent : V.ink}
        opacity={Math.max(0, contentAppear)}
      >
        {event.time}
      </text>

      {/* 설명 텍스트 */}
      <text
        x={textX}
        y={yPos + 4}
        textAnchor={textAnchor}
        fontFamily="Georgia, serif"
        fontSize={26}
        fill={V.muted}
        fontStyle="italic"
        opacity={Math.max(0, contentAppear)}
      >
        {event.label}
      </text>

      {/* roughjs 손그림 밑줄 (foreignObject) */}
      <foreignObject
        x={isLeft ? textX - 260 : textX}
        y={yPos + 10}
        width={260}
        height={20}
        opacity={Math.max(0, contentAppear)}
      >
        <div>
          <HandDrawnUnderline
            width={260}
            color={event.highlight ? V.accent : V.ink}
            progress={underlineProgress}
          />
        </div>
      </foreignObject>
    </g>
  );
};

export const HOCVintageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const W = 1920;
  const H = 1080;
  const centerX = W / 2;
  const timelineTop = 120;
  const timelineBottom = H - 110;
  const nodeSpacing = (timelineBottom - timelineTop) / (EVENTS.length - 1);

  // 세로 점선 타임라인 그려지기
  const lineProgress = interpolate(frame, [0, 45], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // 타이틀 등장
  const titleAppear = spring({ frame, fps, config: { damping: 20, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ backgroundColor: V.bg }}>

      {/* 배경 종이 질감 */}
      <svg width="100%" height="100%" style={{ position: "absolute" }}>
        <defs>
          <filter id="hoc-paper">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </defs>
        <rect width="100%" height="100%" fill={V.bg} filter="url(#hoc-paper)" opacity={0.06} />
      </svg>

      {/* 상단 타이틀 */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: Math.max(0, titleAppear),
          transform: `translateY(${(1 - titleAppear) * -20}px)`,
        }}
      >
        <span style={{
          fontFamily: "Georgia, serif",
          fontSize: 34,
          fontWeight: "bold",
          color: V.ink,
          letterSpacing: "0.05em",
        }}>
          HIGH OUTPUT CLUB
        </span>
        <span style={{
          fontFamily: "Courier, monospace",
          fontSize: 22,
          color: V.accent,
          marginLeft: 20,
          letterSpacing: "0.2em",
        }}>
          HACKATHON 2025
        </span>
      </div>

      {/* SVG 타임라인 */}
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {/* 수직 점선 */}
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

        {/* 이벤트 노드들 */}
        {EVENTS.map((event, i) => {
          const yPos = timelineTop + i * nodeSpacing;
          const nodeStartFrame = 15 + i * 28;
          if (frame < nodeStartFrame) return null;
          return (
            <TimelineNode
              key={event.time}
              event={event}
              yPos={yPos}
              centerX={centerX}
              startFrame={nodeStartFrame}
            />
          );
        })}
      </svg>

      {/* 하단 출처 */}
      <div style={{
        position: "absolute",
        bottom: 28,
        right: 60,
        fontFamily: "Georgia, serif",
        fontSize: 20,
        color: V.muted,
        fontStyle: "italic",
        opacity: 0.7,
      }}>
        highoutput.club · 2025
      </div>
    </AbsoluteFill>
  );
};

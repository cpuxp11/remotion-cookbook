import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, PRICE_DATA } from "../constants";

export const ChartScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAppear = spring({ frame, fps, config: { damping: 20, stiffness: 200 } });

  // 차트 그려지는 진행도 (0→1, 0~240프레임)
  const drawProgress = interpolate(frame, [20, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2021년 급등 하이라이트 (frame 220 이후)
  const highlightAppear = spring({
    frame: frame - 230,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const maxPrice = Math.max(...PRICE_DATA.map((d) => d.price)); // 11.5
  const minYear = PRICE_DATA[0].year;
  const maxYear = PRICE_DATA[PRICE_DATA.length - 1].year;

  const chartW = 1400;
  const chartH = 480;
  const padL = 80;
  const padB = 60;
  const padT = 40;

  const toX = (year: number) =>
    padL + ((year - minYear) / (maxYear - minYear)) * (chartW - padL - 40);
  const toY = (price: number) =>
    chartH - padB - (price / (maxPrice + 1)) * (chartH - padB - padT);

  // SVG path 생성
  const totalPoints = PRICE_DATA.length;
  const visibleCount = Math.ceil(drawProgress * (totalPoints - 1));

  const buildPath = (count: number) => {
    const pts = PRICE_DATA.slice(0, count + 1);
    if (pts.length === 0) return "";
    return pts
      .map((d, i) => `${i === 0 ? "M" : "L"} ${toX(d.year)} ${toY(d.price)}`)
      .join(" ");
  };

  const linePath = buildPath(visibleCount);

  // 현재 끝점
  const lastVisible = PRICE_DATA[Math.min(visibleCount, PRICE_DATA.length - 1)];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* 타이틀 */}
      <div
        style={{
          opacity: titleAppear,
          transform: `translateY(${(1 - titleAppear) * -20}px)`,
          fontSize: 40,
          fontWeight: 700,
          color: COLORS.text,
          marginBottom: 40,
          alignSelf: "flex-start",
          marginLeft: 180,
        }}
      >
        서울 아파트 중위가격 추이
        <span style={{ fontSize: 24, color: COLORS.textMuted, fontWeight: 400, marginLeft: 20 }}>
          (단위: 억 원)
        </span>
      </div>

      {/* SVG 차트 */}
      <svg width={chartW} height={chartH} style={{ overflow: "visible" }}>
        {/* Y축 그리드 라인 */}
        {[0, 3, 6, 9, 12].map((val) => (
          <g key={val}>
            <line
              x1={padL}
              y1={toY(val)}
              x2={chartW - 40}
              y2={toY(val)}
              stroke={COLORS.border}
              strokeWidth={1}
              strokeDasharray="4,4"
            />
            <text
              x={padL - 12}
              y={toY(val) + 6}
              textAnchor="end"
              fill={COLORS.textMuted}
              fontSize={20}
            >
              {val}
            </text>
          </g>
        ))}

        {/* X축 연도 레이블 */}
        {PRICE_DATA.filter((_, i) => i % 2 === 0).map((d) => (
          <text
            key={d.year}
            x={toX(d.year)}
            y={chartH - 10}
            textAnchor="middle"
            fill={COLORS.textMuted}
            fontSize={20}
          >
            {d.year}
          </text>
        ))}

        {/* 2021 급등 하이라이트 영역 */}
        <rect
          x={toX(2020)}
          y={padT}
          width={toX(2022) - toX(2020)}
          height={chartH - padB - padT}
          fill={COLORS.danger}
          opacity={highlightAppear * 0.12}
        />

        {/* 메인 라인 */}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke={COLORS.danger}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* 현재 끝점 닷 */}
        {drawProgress > 0.05 && (
          <circle
            cx={toX(lastVisible.year)}
            cy={toY(lastVisible.price)}
            r={8}
            fill={COLORS.danger}
          />
        )}

        {/* 2021 레이블 */}
        {highlightAppear > 0.1 && (
          <g>
            <text
              x={toX(2021)}
              y={toY(11.5) - 20}
              textAnchor="middle"
              fill={COLORS.danger}
              fontSize={26}
              fontWeight={700}
            >
              11.5억
            </text>
            <text
              x={toX(2021)}
              y={toY(11.5) - 48}
              textAnchor="middle"
              fill={COLORS.danger}
              fontSize={20}
              opacity={0.8}
            >
              ▲ 2021년 급등
            </text>
          </g>
        )}
      </svg>

      {/* 하단 인사이트 */}
      {highlightAppear > 0.3 && (
        <div
          style={{
            opacity: highlightAppear,
            marginTop: 32,
            fontSize: 28,
            color: COLORS.textMuted,
            textAlign: "center",
          }}
        >
          10년 만에{" "}
          <span style={{ color: COLORS.danger, fontWeight: 700 }}>+157%</span>
          {"  "}|{"  "}같은 기간 청년 소득 상승:{" "}
          <span style={{ color: COLORS.safe, fontWeight: 700 }}>+64%</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

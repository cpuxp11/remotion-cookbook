import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ─── 상수 ───────────────────────────────────────────────────────────────────
const W = 1080;
const H = 1080;
const BLOCK = 16;            // 픽셀 블록 크기 (px)
const LETTER_W = 5 * BLOCK;  // 80px
const GAP = 14;              // 글자 간격
const WORD_GAP = 36;         // 단어 사이 공백
const SLOT = LETTER_W + GAP; // 94px

const LINE1_Y = 300;  // "HIGH OUTPUT" 시작 Y
const LINE2_Y = 460;  // "CLUB" 시작 Y
const LETTER_H = 7 * BLOCK; // 112px

// ─── 4 커서 색상 ─────────────────────────────────────────────────────────────
const CURSOR_COLORS = ["#4D7FFF", "#FFE234", "#FFFFFF", "#FF6B6B"] as const;

// ─── 5×7 픽셀 폰트 ─────────────────────────────────────────────────────────
// 각 숫자 = 5비트 행 (비트4=왼쪽, 비트0=오른쪽)
const FONT: Record<string, number[]> = {
  H: [0b10001, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  I: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b11111],
  G: [0b01110, 0b10001, 0b10000, 0b10111, 0b10001, 0b10001, 0b01110],
  O: [0b01110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  U: [0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  T: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  P: [0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000, 0b10000],
  L: [0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b11111],
  B: [0b11110, 0b10001, 0b10001, 0b11110, 0b10001, 0b10001, 0b11110],
  C: [0b01110, 0b10001, 0b10000, 0b10000, 0b10000, 0b10001, 0b01110],
};

// ─── 블록 타입 ──────────────────────────────────────────────────────────────
interface PixelBlock {
  x: number;
  y: number;
  cursorIdx: number; // 0~3
  revealX: number;   // 이 x에 커서가 도달하면 등장
}

// ─── 텍스트 → 블록 리스트 ─────────────────────────────────────────────────
function buildTextBlocks(
  chars: string[],
  startX: number,
  startY: number,
  cursorAssign: (charIdx: number) => number
): PixelBlock[] {
  const blocks: PixelBlock[] = [];
  let x = startX;

  chars.forEach((ch, ci) => {
    if (ch === " ") { x += WORD_GAP; return; }
    const rows = FONT[ch] ?? [];
    rows.forEach((bits, row) => {
      for (let col = 0; col < 5; col++) {
        if (bits & (1 << (4 - col))) {
          const bx = x + col * BLOCK;
          blocks.push({
            x: bx,
            y: startY + row * BLOCK,
            cursorIdx: cursorAssign(ci),
            revealX: bx + BLOCK / 2,
          });
        }
      }
    });
    x += SLOT;
  });

  return blocks;
}

// ─── 레이아웃 계산 ──────────────────────────────────────────────────────────
// Line1: "HIGH OUTPUT" → 10글자 + 1공백
// H(94)+I(94)+G(94)+H(94) + SPACE(36) + O(94)+U(94)+T(94)+P(94)+U(94)+T(80)
// = 4*94 + 36 + 5*94 + 80 = 376+36+470+80 = 962px
const LINE1_CHARS = ["H", "I", "G", "H", " ", "O", "U", "T", "P", "U", "T"];
const LINE1_W = 4 * SLOT + WORD_GAP + 5 * SLOT + LETTER_W; // 962
const LINE1_X = (W - LINE1_W) / 2; // ≈59

// Line2: "CLUB" → 4글자
// C(94)+L(94)+U(94)+B(80) = 362px
const LINE2_CHARS = ["C", "L", "U", "B"];
const LINE2_W = 3 * SLOT + LETTER_W; // 362
const LINE2_X = (W - LINE2_W) / 2; // ≈359

// ─── 커서 섹션 경계 (Line1 기준 startX 추적) ─────────────────────────────
// H:59, I:153, G:247, H:341 → Cursor0: charIdx 0-3 (x: 59~420)
// O:435, U:529, T:623 → Cursor1: charIdx 5-7 (x: 435~703)
// P:717, U:811, T:905 → Cursor2: charIdx 8-10 (x: 717~985)
// Line2 CLUB → Cursor3: all (x: 359~720)

const SECTION_START = [
  { cursorIdx: 0, xStart: LINE1_X,           xEnd: LINE1_X + 4 * SLOT,                        yCenter: LINE1_Y + LETTER_H / 2 },
  { cursorIdx: 1, xStart: LINE1_X + 4 * SLOT + WORD_GAP, xEnd: LINE1_X + 4 * SLOT + WORD_GAP + 3 * SLOT, yCenter: LINE1_Y + LETTER_H / 2 },
  { cursorIdx: 2, xStart: LINE1_X + 4 * SLOT + WORD_GAP + 3 * SLOT, xEnd: LINE1_X + LINE1_W,  yCenter: LINE1_Y + LETTER_H / 2 },
  { cursorIdx: 3, xStart: LINE2_X,           xEnd: LINE2_X + LINE2_W,                          yCenter: LINE2_Y + LETTER_H / 2 },
] as const;

// ─── 오프스크린 시작 위치 (4 모서리) ────────────────────────────────────────
const OFF_SCREEN = [
  { x: -80, y: -80 },    // 좌상
  { x: W + 80, y: -80 }, // 우상
  { x: -80, y: H + 80 }, // 좌하
  { x: W + 80, y: H + 80 }, // 우하
];

// ─── 타이핑 텍스트 ────────────────────────────────────────────────────────
const SUBTITLE = "HACKATHON 2026";

// ─── 메인 컴포넌트 ────────────────────────────────────────────────────────
export const HOCPixelOutro2026: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 블록 데이터 (한 번만 계산)
  const allBlocks = useMemo<PixelBlock[]>(() => {
    const line1 = buildTextBlocks(
      LINE1_CHARS,
      LINE1_X,
      LINE1_Y,
      (ci) => {
        if (ci <= 3) return 0;
        if (ci <= 7) return 1;
        return 2;
      }
    );
    const line2 = buildTextBlocks(LINE2_CHARS, LINE2_X, LINE2_Y, () => 3);
    return [...line1, ...line2];
  }, []);

  // ── 커서 위치 계산 ────────────────────────────────────────────────────────
  const cursorPositions = SECTION_START.map((sec) => {
    const off = OFF_SCREEN[sec.cursorIdx];

    // Phase 1: 0~25f 날아서 모임 (중앙 근처)
    const gatherProgress = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
    const gatherX = interpolate(gatherProgress, [0, 1], [off.x, W / 2]);
    const gatherY = interpolate(gatherProgress, [0, 1], [off.y, H / 2]);

    // Phase 2: 30~55f 자기 섹션 시작점으로 이동
    const positionProgress = spring({ frame: frame - 30, fps, config: { damping: 16, stiffness: 90 } });
    const posX = interpolate(positionProgress, [0, 1], [gatherX, sec.xStart - 20]);
    const posY = interpolate(positionProgress, [0, 1], [gatherY, sec.yCenter]);

    // Phase 3: 60~130f 텍스트 빌드 (가로 스윕)
    const sweepProgress = interpolate(frame, [60, 130], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const sweepX = interpolate(sweepProgress, [0, 1], [sec.xStart, sec.xEnd + 20]);

    // Phase 4: 165~180f 위로 날아감
    const flyAway = spring({ frame: frame - 165, fps, config: { damping: 20, stiffness: 120 } });
    const finalX = frame < 60 ? posX : sweepX;
    const finalY = frame < 60 ? posY : frame >= 165 ? sec.yCenter - flyAway * 200 : sec.yCenter;
    const opacity = frame >= 165 ? Math.max(0, 1 - flyAway * 1.5) : 1;

    return { x: finalX, y: finalY, opacity };
  });

  // ── 블록 가시성 (커서 x 위치 기반) ───────────────────────────────────────
  const revealed = allBlocks.map((b) => {
    const cx = cursorPositions[b.cursorIdx].x;
    return cx >= b.revealX;
  });

  // ── 자막 타이핑 (130~160f) ─────────────────────────────────────────────────
  const typingFrame = Math.max(0, frame - 130);
  const charCount = Math.floor(typingFrame * SUBTITLE.length / 30);
  const displaySub = SUBTITLE.slice(0, Math.min(charCount, SUBTITLE.length));
  const subOpacity = interpolate(frame, [130, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── HOC 로고 최종 등장 (170~180f) ────────────────────────────────────────
  const logoAppear = spring({ frame: frame - 170, fps, config: { damping: 10, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>

      {/* 배경 미세 그리드 */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
        <defs>
          <pattern id="pgrid" width={BLOCK} height={BLOCK} patternUnits="userSpaceOnUse">
            <path d={`M ${BLOCK} 0 L 0 0 0 ${BLOCK}`} fill="none" stroke="#4466FF" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pgrid)" />
      </svg>

      {/* 픽셀 블록들 */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          {CURSOR_COLORS.map((color, i) => (
            <filter key={i} id={`glow-${i}`}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          ))}
        </defs>

        {allBlocks.map((b, i) => {
          if (!revealed[i]) return null;
          const color = CURSOR_COLORS[b.cursorIdx];
          return (
            <g key={i} filter={`url(#glow-${b.cursorIdx})`}>
              {/* 3D 베이스 블록 */}
              <rect
                x={b.x}
                y={b.y}
                width={BLOCK - 2}
                height={BLOCK - 2}
                rx={1}
                fill={color}
                opacity={0.9}
              />
              {/* 하이라이트 (좌상) */}
              <rect
                x={b.x}
                y={b.y}
                width={BLOCK - 2}
                height={3}
                rx={1}
                fill="rgba(255,255,255,0.45)"
              />
              <rect
                x={b.x}
                y={b.y}
                width={3}
                height={BLOCK - 2}
                fill="rgba(255,255,255,0.25)"
              />
              {/* 그림자 (우하) */}
              <rect
                x={b.x}
                y={b.y + BLOCK - 4}
                width={BLOCK - 2}
                height={3}
                fill="rgba(0,0,0,0.4)"
              />
            </g>
          );
        })}

        {/* 4 커서 도트 */}
        {cursorPositions.map((cp, i) => {
          const color = CURSOR_COLORS[i];
          return (
            <g key={i} opacity={cp.opacity}>
              {/* 커서 몸체 */}
              <rect
                x={cp.x - 14}
                y={cp.y - 7}
                width={28}
                height={14}
                rx={7}
                fill={color}
              />
              {/* 커서 글로우 */}
              <rect
                x={cp.x - 14}
                y={cp.y - 7}
                width={28}
                height={14}
                rx={7}
                fill={color}
                opacity={0.4}
                transform="scale(1.6)"
                style={{ transformOrigin: `${cp.x}px ${cp.y}px` }}
              />
              {/* 커서 트레일 */}
              <rect
                x={cp.x - 30}
                y={cp.y - 3}
                width={20}
                height={6}
                rx={3}
                fill={color}
                opacity={0.25}
              />
            </g>
          );
        })}
      </svg>

      {/* 자막: HACKATHON 2026 */}
      {displaySub.length > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: subOpacity,
            fontFamily: "SF Mono, Menlo, Consolas, monospace",
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: "#FFE234",
          }}
        >
          {displaySub}
          {charCount < SUBTITLE.length && (
            <span
              style={{
                display: "inline-block",
                width: 3,
                height: "1em",
                background: "#FFE234",
                verticalAlign: "middle",
                marginLeft: 4,
                opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0,
              }}
            />
          )}
        </div>
      )}

      {/* 최종 HOC 로고 페이드인 */}
      {frame >= 170 && (
        <div
          style={{
            position: "absolute",
            bottom: 48,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: Math.max(0, logoAppear) * 0.5,
            fontSize: 18,
            fontFamily: "Pretendard, sans-serif",
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: "#FFFFFF",
          }}
        >
          highoutput.club
        </div>
      )}
    </AbsoluteFill>
  );
};

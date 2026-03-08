// ============================================================
// Layout Helpers — 좌표 계산 유틸리티
// SVG 영역에서 텍스트/레이블이 잘리거나 겹치는 버그 방지
// HTML 영역은 Flexbox 사용 필수 → 이 유틸은 SVG 전용
// ============================================================

// ─── 텍스트 폭 추정 ───────────────────────────────────────────
// SVG text는 렌더 전까지 폭을 모르므로 글자수 × fontSize × ratio로 추정
// 한글 = 1.0, 영문/숫자 = ~0.55, 콤마/점 = ~0.3
const CHAR_RATIOS = {
  korean: 0.95,   // 한글 한 글자당 fontSize 대비 비율
  latin: 0.55,    // 영문/숫자
  narrow: 0.3,    // 콤마, 점, 공백
} as const;

function getCharRatio(char: string): number {
  if (/[\u3131-\uD79D]/.test(char)) return CHAR_RATIOS.korean;
  if (/[.,\s:;]/.test(char)) return CHAR_RATIOS.narrow;
  return CHAR_RATIOS.latin;
}

/**
 * 텍스트의 렌더링 폭을 추정한다.
 * @param text - 측정할 텍스트
 * @param fontSize - px 단위 폰트 크기
 * @returns 추정 폭 (px)
 */
export function estimateTextWidth(text: string, fontSize: number): number {
  let totalRatio = 0;
  for (const char of text) {
    totalRatio += getCharRatio(char);
  }
  return totalRatio * fontSize;
}

// ─── Safe X 좌표 (오른쪽 잘림 방지) ──────────────────────────
/**
 * 데이터 포인트의 X 좌표에 레이블을 배치할 때,
 * 레이블이 SVG/컨테이너 오른쪽을 넘어가지 않도록 보정한다.
 *
 * @param dataX - 데이터 포인트의 원래 X 좌표
 * @param labelText - 표시할 텍스트
 * @param fontSize - 텍스트 폰트 크기
 * @param containerWidth - SVG 또는 컨테이너 전체 폭
 * @param margin - 오른쪽 여백 (기본 16px)
 * @param anchor - textAnchor 기준 ("middle" | "start" | "end")
 */
export function getSafeX(
  dataX: number,
  labelText: string,
  fontSize: number,
  containerWidth: number,
  margin: number = 16,
  anchor: "middle" | "start" | "end" = "middle"
): number {
  const textW = estimateTextWidth(labelText, fontSize);

  if (anchor === "middle") {
    const halfW = textW / 2;
    // 오른쪽 넘침 방지
    const maxX = containerWidth - halfW - margin;
    // 왼쪽 넘침 방지
    const minX = halfW + margin;
    return Math.max(minX, Math.min(dataX, maxX));
  }

  if (anchor === "start") {
    return Math.min(dataX, containerWidth - textW - margin);
  }

  // anchor === "end"
  return Math.max(dataX, textW + margin);
}

// ─── Safe Y 좌표 (위/아래 잘림 방지) ─────────────────────────
/**
 * Y 좌표에서 레이블이 컨테이너 밖으로 나가지 않도록 보정한다.
 *
 * @param dataY - 데이터 포인트의 원래 Y 좌표
 * @param labelHeight - 레이블 높이 (fontSize * lineCount)
 * @param containerHeight - 컨테이너 전체 높이
 * @param margin - 여백 (기본 16px)
 * @param position - 레이블이 데이터 포인트 위인지 아래인지
 */
export function getSafeY(
  dataY: number,
  labelHeight: number,
  containerHeight: number,
  margin: number = 16,
  position: "above" | "below" = "above"
): number {
  if (position === "above") {
    // 위에 배치 — 0보다 작으면 아래로 밀어줌
    const proposed = dataY - labelHeight - margin;
    return proposed < margin ? dataY + margin : proposed;
  }
  // 아래에 배치 — 컨테이너 밖이면 위로 당겨줌
  const proposed = dataY + margin;
  return proposed + labelHeight > containerHeight - margin
    ? dataY - labelHeight - margin
    : proposed;
}

// ─── 리스트 아이템 중심 Y (범례 등 균등 배치) ─────────────────
/**
 * 범례나 리스트를 균등하게 배치할 때 각 아이템의 중심 Y를 계산한다.
 *
 * @param index - 아이템 인덱스 (0-based)
 * @param itemHeight - 아이템 하나의 높이
 * @param startY - 리스트 시작 Y
 */
export function getListItemCenterY(
  index: number,
  itemHeight: number,
  startY: number
): number {
  return startY + index * itemHeight + itemHeight / 2;
}

// ─── Annotation 좌표 자동 계산 ────────────────────────────────
/**
 * AnnotationCallout의 from/to 좌표를 자동으로 계산한다.
 * 파이 차트나 원형 차트에서 특정 세그먼트를 가리킬 때 유용.
 *
 * @param cx - 차트 중심 X
 * @param cy - 차트 중심 Y
 * @param radius - 차트 반지름
 * @param angleDeg - 세그먼트 중심 각도 (degrees, 12시=−90)
 * @param pullOut - from 지점을 중심에서 얼마나 바깥에 놓을지 (0~1, radius 비율)
 * @param labelOffset - to 지점을 from에서 얼마나 더 바깥에 놓을지 (px)
 */
export function getAnnotationCoords(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
  pullOut: number = 0.8,
  labelOffset: number = 80
): { fromX: number; fromY: number; toX: number; toY: number } {
  const rad = (angleDeg * Math.PI) / 180;
  const fromX = cx + radius * pullOut * Math.cos(rad);
  const fromY = cy + radius * pullOut * Math.sin(rad);
  const toX = fromX + labelOffset * Math.cos(rad);
  const toY = fromY + labelOffset * Math.sin(rad);
  return { fromX, fromY, toX, toY };
}

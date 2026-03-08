// ============================================================
// Element-level Composition Schema
// 이 파일이 "계약서"다.
//
// JSON 생성 측(에이전트)과 렌더러(Remotion 컴포넌트) 모두
// 이 타입을 기준으로 삼는다.
//
// 변경할 때는 반드시 두 쪽 다 같이 업데이트할 것.
// ============================================================

import { Theme, Platform } from "./tokens";

// ─── 스타일 ─────────────────────────────────────────────────
// fill / strokeColor 분리: CSS/SVG 방식과 동일하게 명시적으로 구분
export interface ElementStyle {
  fill: string;             // 배경·텍스트 색상 ("transparent" 허용)
  strokeColor?: string;     // 테두리·선 색상 (strokeWidth > 0 이면 필수)
  strokeWidth?: number;     // 0 = 없음, 기본값 0
  strokeStyle?: "solid" | "dashed" | "dotted";
  fontSize?: number;        // px 단위. 28 미만 금지 (tokens.ts TYPE 스케일 참고)
  fontWeight?: number | "normal" | "bold";
  fontFamily?: string;
  letterSpacing?: string;   // em 단위 문자열 ("0.02em")
  opacity?: number;         // 0~1, 기본값 1
  blendMode?: React.CSSProperties["mixBlendMode"];
  filter?: string;          // CSS filter 문자열
}

// ─── 앵커 포인트 ─────────────────────────────────────────────
// 오프셋 계산의 기준점을 명시한다.
// 모호함 제거: anchorPoint가 없으면 렌더러가 추측해야 하고 버그가 생긴다.
export type AnchorPointH = "left" | "center" | "right";
export type AnchorPointV = "top" | "center" | "bottom";

export interface PositionSpec {
  // 기준이 되는 다른 element의 id, 또는 "canvas"
  anchor: string | "canvas";

  // 앵커 요소의 어느 모서리를 기준점으로 삼는지 (기본값: "center")
  // 예: { h: "left", v: "bottom" } = 앵커 요소 왼쪽 아래 모서리 기준
  anchorPoint?: { h: AnchorPointH; v: AnchorPointV };

  // 앵커 기준점으로부터의 픽셀 오프셋
  offsetX: number;
  offsetY: number;

  // 이 요소 자신의 어느 모서리를 offsetX/Y 기준점으로 쓸지
  // 예: { h: "left" } = 요소 왼쪽이 anchorX + offsetX에 위치
  selfAlign?: { h: AnchorPointH; v: AnchorPointV };
}

// ─── 사이즈 ──────────────────────────────────────────────────
export interface SizeSpec {
  width: number | "100%";
  height: number | "100%";
}

// ─── 애니메이션 ───────────────────────────────────────────────
// durationInFrames가 없으면 "항상 표시(persistent)"로 간주
export type AnimationType =
  | "persistent"   // 항상 표시, 애니메이션 없음 (구 "static"의 명확한 대체)
  | "fadeIn"
  | "slideUp"
  | "slideIn"
  | "popIn"
  | "drawPath"
  | "splitReveal"  // 문자별 분리 등장 (구체적 방향은 direction 필드로 지정)
  | "counter";     // 숫자 카운팅

export interface AnimationSpec {
  type: AnimationType;
  durationInFrames?: number; // "persistent"일 때 생략 가능
  delayInFrames?: number;    // 기본값 0
  // splitReveal 등에서 방향 지정
  direction?: "left" | "right" | "up" | "down";
  // spring 설정 오버라이드 (기본값: SPRING.snappy)
  spring?: { damping?: number; stiffness?: number; mass?: number };
}

// ─── 엘리먼트 타입별 추가 필드 ────────────────────────────────
interface BaseElement {
  id: string;
  style: ElementStyle;
  position: PositionSpec;
  size: SizeSpec;
  animation: AnimationSpec;
}

export interface TextElement extends BaseElement {
  type: "text";
  text: string;
}

export interface ShapeElement extends BaseElement {
  type: "shape";
  shape?: "rect" | "circle" | "ellipse"; // 기본값: "rect"
}

export interface SvgPathElement extends BaseElement {
  type: "svgPath";
  pathData: string; // SVG path d 속성값
}

export type AnyElement = TextElement | ShapeElement | SvgPathElement;

// ─── 글로벌 이펙트 ────────────────────────────────────────────
export interface GlobalEffects {
  scanLines?: boolean;    // 기본값: false
  vignette?: boolean;     // 기본값: true
  filmGrain?: boolean;    // 기본값: false
  chromaticAberration?: boolean; // 기본값: false
}

// ─── 최상위 CompositionSpec ───────────────────────────────────
// 이 타입이 JSON의 root 타입이다.
// width/height/fps 필수: 렌더러가 더 이상 "추측"하지 않는다.
export interface CompositionSpec {
  // 필수: 캔버스 크기와 FPS 명시 (없으면 TypeScript 컴파일 에러)
  width: number;
  height: number;
  fps?: number;           // 기본값: 30
  durationInFrames?: number; // 기본값: 애니메이션 종료 프레임 + 30 홀드

  // 테마/플랫폼 (tokens.ts와 연동)
  theme?: Theme;
  platform?: Platform;

  // 배경
  backgroundColor: string;
  backgroundType?: "solid" | "grid" | "dots";
  gridCellSize?: number;  // backgroundType:"grid"일 때 사용

  globalEffects?: GlobalEffects;

  elements: AnyElement[];
}

// ─── 런타임 검증 유틸 ─────────────────────────────────────────
// 빌드 타임(TypeScript)으로 잡히지 않는 값 검증
export function validateCompositionSpec(spec: CompositionSpec): string[] {
  const errors: string[] = [];

  // 캔버스 크기
  if (!spec.width || !spec.height) {
    errors.push("composition.width / height 필수");
  }

  spec.elements.forEach((el) => {
    // strokeColor 검증
    if ((el.style.strokeWidth ?? 0) > 0 && !el.style.strokeColor) {
      errors.push(
        `[${el.id}] strokeWidth > 0 이면 strokeColor 필수`
      );
    }

    // 최소 폰트 크기
    if (el.type === "text" && (el.style.fontSize ?? 99) < 28) {
      errors.push(`[${el.id}] fontSize < 28px 금지 (현재: ${el.style.fontSize})`);
    }

    // anchorPoint 기본값 경고 (오류 아님, 정보성)
    if (!el.position.anchorPoint) {
      errors.push(
        `[${el.id}] anchorPoint 미지정 → 렌더러가 "center/center" 가정`
      );
    }
  });

  return errors;
}

// ─── 좌표 계산 헬퍼 ───────────────────────────────────────────
// 렌더러 컴포넌트가 anchorPoint를 일관되게 계산하기 위해 사용
export function resolvePosition(
  spec: PositionSpec,
  anchorRect: { x: number; y: number; w: number; h: number },
  selfSize: { w: number; h: number }
): { left: number; top: number } {
  const ap = spec.anchorPoint ?? { h: "center", v: "center" };
  const sa = spec.selfAlign  ?? { h: "center", v: "center" };

  // 앵커 기준점 좌표
  const anchorX =
    ap.h === "left"   ? anchorRect.x :
    ap.h === "right"  ? anchorRect.x + anchorRect.w :
    anchorRect.x + anchorRect.w / 2;

  const anchorY =
    ap.v === "top"    ? anchorRect.y :
    ap.v === "bottom" ? anchorRect.y + anchorRect.h :
    anchorRect.y + anchorRect.h / 2;

  // 오프셋 적용 후 이 요소의 기준점 좌표
  const selfAnchorX = anchorX + spec.offsetX;
  const selfAnchorY = anchorY + spec.offsetY;

  // selfAlign으로 실제 left/top 계산
  const left =
    sa.h === "left"   ? selfAnchorX :
    sa.h === "right"  ? selfAnchorX - selfSize.w :
    selfAnchorX - selfSize.w / 2;

  const top =
    sa.v === "top"    ? selfAnchorY :
    sa.v === "bottom" ? selfAnchorY - selfSize.h :
    selfAnchorY - selfSize.h / 2;

  return { left, top };
}

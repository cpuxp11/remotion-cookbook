// ============================================================
// Custom Transition Presentations (커스텀 전환 효과)
// @remotion/transitions의 TransitionPresentation 인터페이스 구현
// ============================================================
import React from "react";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";

// ------------------------------------------------------------
// Helper: 공통 wrapper style
// ------------------------------------------------------------
const baseStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  position: "absolute",
  top: 0,
  left: 0,
};

// ============================================================
// T01. Zoom Through — 확대하며 다음 씬으로
// ============================================================
const ZoomThroughComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  const scale = isEntering ? 0.5 + p * 0.5 : 1 + p * 2;
  const opacity = isEntering ? p : 1 - p;

  return (
    <div style={{ ...baseStyle, transform: `scale(${scale})`, opacity }}>
      {children}
    </div>
  );
};

export const zoomThrough = (): TransitionPresentation<Record<string, unknown>> => ({
  component: ZoomThroughComponent,
  props: {},
});

// ============================================================
// T02. Iris (Circle Reveal) — 원형 확대 노출
// ============================================================
const IrisComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const radius = p * 150;
    return (
      <div
        style={{
          ...baseStyle,
          clipPath: `circle(${radius}% at 50% 50%)`,
        }}
      >
        {children}
      </div>
    );
  }
  return <div style={baseStyle}>{children}</div>;
};

export const iris = (): TransitionPresentation<Record<string, unknown>> => ({
  component: IrisComponent,
  props: {},
});

// ============================================================
// T03. Blinds (Venetian) — 블라인드 수평 분할
// ============================================================
type BlindsProps = {
  count: number;
  [key: string]: unknown;
};

const BlindsComponent: React.FC<TransitionPresentationComponentProps<BlindsProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { count } = passedProps;
  const sliceH = 100 / count;

  if (isEntering) {
    const rects = Array.from({ length: count }, (_, i) => {
      const y = sliceH * i;
      const h = sliceH * p;
      return `M 0 ${y} H 100 V ${y + h} H 0 Z`;
    }).join(" ");

    return (
      <div
        style={{
          ...baseStyle,
          clipPath: `path("${rects}")`,
        }}
      >
        {children}
      </div>
    );
  }
  return <div style={baseStyle}>{children}</div>;
};

// SVG path clip-path는 퍼센트 안 먹으므로 inset 기반으로 변경
const BlindsAltComponent: React.FC<TransitionPresentationComponentProps<BlindsProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { count } = passedProps;

  if (!isEntering) return <div style={baseStyle}>{children}</div>;

  return (
    <div style={baseStyle}>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${(100 / count) * i}%`,
            height: `${100 / count}%`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transform: `scaleY(${p})`,
              transformOrigin: "top",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: `${-(100 / count) * i}%`,
                width: "100%",
                height: `${count * 100}%`,
              }}
            >
              {children}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const blinds = (count = 8): TransitionPresentation<BlindsProps> => ({
  component: BlindsAltComponent,
  props: { count },
});

// ============================================================
// T04. Color Block Wipe — 색 블록이 먼저 밀고, 뒤에 씬 노출
// ============================================================
type ColorBlockProps = {
  color: string;
  [key: string]: unknown;
};

const ColorBlockComponent: React.FC<TransitionPresentationComponentProps<ColorBlockProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { color } = passedProps;

  if (!isEntering) {
    return (
      <div style={baseStyle}>
        {children}
        <div
          style={{
            ...baseStyle,
            backgroundColor: color,
            transform: `translateX(${-100 + p * 100}%)`,
          }}
        />
      </div>
    );
  }

  const revealP = Math.max(0, (p - 0.4) / 0.6);
  return (
    <div style={{ ...baseStyle, opacity: revealP > 0 ? 1 : 0 }}>
      {children}
    </div>
  );
};

export const colorBlock = (color = "#FFEB00"): TransitionPresentation<ColorBlockProps> => ({
  component: ColorBlockComponent,
  props: { color },
});

// ============================================================
// T05. Whip Pan — 고속 수평 이동 (모션 블러 느낌)
// ============================================================
const WhipPanComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  const x = isEntering ? (1 - p) * 100 : -p * 100;
  const blur = isEntering
    ? Math.max(0, (1 - p) * 20)
    : Math.max(0, p * 20);

  return (
    <div
      style={{
        ...baseStyle,
        transform: `translateX(${x}%)`,
        filter: `blur(${blur}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const whipPan = (): TransitionPresentation<Record<string, unknown>> => ({
  component: WhipPanComponent,
  props: {},
});

// ============================================================
// T06. Glitch — RGB 분리 + 깜빡임
// ============================================================
const GlitchComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const glitchIntensity = Math.max(0, 1 - p * 2);
    const offsetX = Math.sin(p * 50) * 20 * glitchIntensity;
    const show = p > 0.3 ? 1 : (Math.floor(p * 30) % 2 === 0 ? 1 : 0);

    return (
      <div style={{ ...baseStyle, opacity: show }}>
        <div
          style={{
            ...baseStyle,
            transform: `translateX(${offsetX}px)`,
            mixBlendMode: "screen" as const,
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  const slice = Math.floor(p * 20) % 3;
  const offsets = [0, -10, 15];
  return (
    <div
      style={{
        ...baseStyle,
        transform: `translateX(${offsets[slice]}px)`,
        opacity: p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3,
      }}
    >
      {children}
    </div>
  );
};

export const glitch = (): TransitionPresentation<Record<string, unknown>> => ({
  component: GlitchComponent,
  props: {},
});

// ============================================================
// T07. Diagonal Wipe — 대각선 와이프
// ============================================================
type DiagonalWipeProps = {
  angle: number;
  [key: string]: unknown;
};

const DiagonalWipeComponent: React.FC<TransitionPresentationComponentProps<DiagonalWipeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { angle } = passedProps;

  if (!isEntering) return <div style={baseStyle}>{children}</div>;

  const offset = (1 - p) * 200 - 100;
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = Math.sin(rad);

  return (
    <div
      style={{
        ...baseStyle,
        clipPath: `polygon(
          ${50 + dx * offset - dy * 200}% ${50 + dy * offset + dx * 200}%,
          ${50 + dx * offset + dy * 200}% ${50 + dy * offset - dx * 200}%,
          ${50 + dx * 200 + dy * 200}% ${50 + dy * 200 - dx * 200}%,
          ${50 + dx * 200 - dy * 200}% ${50 + dy * 200 + dx * 200}%
        )`,
      }}
    >
      {children}
    </div>
  );
};

export const diagonalWipe = (angle = 45): TransitionPresentation<DiagonalWipeProps> => ({
  component: DiagonalWipeComponent,
  props: { angle },
});

// ============================================================
// T08. Pixelate Dissolve — 픽셀화 디졸브
// ============================================================
const PixelateComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const pixelSize = Math.max(1, Math.floor((1 - p) * 40));
    const svgFilter = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='p'><feFlood x='0' y='0' width='${pixelSize}' height='${pixelSize}'/><feComposite width='${pixelSize}' height='${pixelSize}'/><feTile result='a'/><feComposite in='SourceGraphic' in2='a' operator='in'/><feMorphology operator='dilate' radius='${Math.floor(pixelSize / 2)}'/></filter></svg>#p")`;

    return (
      <div style={{ ...baseStyle, opacity: p, filter: p < 0.9 ? pixelFilter(pixelSize) : "none" }}>
        {children}
      </div>
    );
  }

  const pixelSize = Math.max(1, Math.floor(p * 40));
  return (
    <div style={{ ...baseStyle, opacity: 1 - p, filter: p > 0.1 ? pixelFilter(pixelSize) : "none" }}>
      {children}
    </div>
  );
};

function pixelFilter(size: number): string {
  if (size <= 1) return "none";
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg'><filter id='p'><feFlood x='0' y='0' width='${size}' height='${size}'/><feComposite width='${size}' height='${size}'/><feTile result='a'/><feComposite in='SourceGraphic' in2='a' operator='in'/><feMorphology operator='dilate' radius='${Math.floor(size / 2)}'/></filter></svg>`)
  }#p")`;
}

export const pixelate = (): TransitionPresentation<Record<string, unknown>> => ({
  component: PixelateComponent,
  props: {},
});

// ============================================================
// T09. Cross Zoom — 양쪽 동시 확대 교차
// ============================================================
const CrossZoomComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const scale = 1.5 - p * 0.5;
    const blur = (1 - p) * 8;
    return (
      <div style={{ ...baseStyle, transform: `scale(${scale})`, opacity: p, filter: `blur(${blur}px)` }}>
        {children}
      </div>
    );
  }

  const scale = 1 + p * 0.5;
  const blur = p * 8;
  return (
    <div style={{ ...baseStyle, transform: `scale(${scale})`, opacity: 1 - p, filter: `blur(${blur}px)` }}>
      {children}
    </div>
  );
};

export const crossZoom = (): TransitionPresentation<Record<string, unknown>> => ({
  component: CrossZoomComponent,
  props: {},
});

// ============================================================
// T10. Slide Push — 밀어내기 (새 씬이 기존 씬을 밀어냄)
// ============================================================
type PushProps = {
  direction: "from-left" | "from-right" | "from-top" | "from-bottom";
  [key: string]: unknown;
};

const PushComponent: React.FC<TransitionPresentationComponentProps<PushProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { direction } = passedProps;

  const axes: Record<string, [string, number]> = {
    "from-left": ["X", -1],
    "from-right": ["X", 1],
    "from-top": ["Y", -1],
    "from-bottom": ["Y", 1],
  };

  const [axis, sign] = axes[direction];
  const offset = isEntering
    ? (1 - p) * sign * 100
    : -p * sign * 100;

  return (
    <div style={{ ...baseStyle, transform: `translate${axis}(${offset}%)` }}>
      {children}
    </div>
  );
};

export const push = (direction: PushProps["direction"] = "from-right"): TransitionPresentation<PushProps> => ({
  component: PushComponent,
  props: { direction },
});

// ============================================================
// T11. Morph Scale — 중앙 확대 후 축소 모프
// ============================================================
const MorphScaleComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const scale = p < 0.5 ? 0 : (p - 0.5) * 2;
    return (
      <div style={{ ...baseStyle, transform: `scale(${scale})`, opacity: p < 0.5 ? 0 : 1 }}>
        {children}
      </div>
    );
  }

  const scale = p < 0.5 ? 1 + p : 0;
  return (
    <div style={{ ...baseStyle, transform: `scale(${scale})`, opacity: p < 0.5 ? 1 : 0 }}>
      {children}
    </div>
  );
};

export const morphScale = (): TransitionPresentation<Record<string, unknown>> => ({
  component: MorphScaleComponent,
  props: {},
});

// ============================================================
// T12. Light Leak — 백색 플래시 전환
// ============================================================
type LightLeakProps = {
  color: string;
  [key: string]: unknown;
};

const LightLeakComponent: React.FC<TransitionPresentationComponentProps<LightLeakProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { color } = passedProps;

  const flashOpacity = p < 0.5
    ? p * 2
    : (1 - p) * 2;

  return (
    <div style={baseStyle}>
      <div style={{ ...baseStyle, opacity: isEntering ? p : 1 - p }}>
        {children}
      </div>
      <div
        style={{
          ...baseStyle,
          backgroundColor: color,
          opacity: flashOpacity * 0.7,
          pointerEvents: "none" as const,
        }}
      />
    </div>
  );
};

export const lightLeak = (color = "#FFFFFF"): TransitionPresentation<LightLeakProps> => ({
  component: LightLeakComponent,
  props: { color },
});

// ============================================================
// T13. Rotate In — 회전하며 등장
// ============================================================
type RotateProps = {
  degrees: number;
  [key: string]: unknown;
};

const RotateComponent: React.FC<TransitionPresentationComponentProps<RotateProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { degrees } = passedProps;

  if (isEntering) {
    const rot = (1 - p) * degrees;
    return (
      <div
        style={{
          ...baseStyle,
          transform: `rotate(${rot}deg) scale(${0.5 + p * 0.5})`,
          opacity: p,
        }}
      >
        {children}
      </div>
    );
  }

  const rot = p * -degrees;
  return (
    <div
      style={{
        ...baseStyle,
        transform: `rotate(${rot}deg) scale(${1 - p * 0.5})`,
        opacity: 1 - p,
      }}
    >
      {children}
    </div>
  );
};

export const rotateIn = (degrees = 90): TransitionPresentation<RotateProps> => ({
  component: RotateComponent,
  props: { degrees },
});

// ============================================================
// T14. Split — 화면 분할 열림
// ============================================================
type SplitProps = {
  direction: "horizontal" | "vertical";
  [key: string]: unknown;
};

const SplitComponent: React.FC<TransitionPresentationComponentProps<SplitProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { direction } = passedProps;

  if (!isEntering) {
    const half = p * 50;
    const clipPath = direction === "horizontal"
      ? `polygon(0 0, ${50 - half}% 0, ${50 - half}% 100%, 0 100%)`
      : `polygon(0 0, 100% 0, 100% ${50 - half}%, 0 ${50 - half}%)`;
    const clipPath2 = direction === "horizontal"
      ? `polygon(${50 + half}% 0, 100% 0, 100% 100%, ${50 + half}% 100%)`
      : `polygon(0 ${50 + half}%, 100% ${50 + half}%, 100% 100%, 0 100%)`;

    return (
      <>
        <div style={{ ...baseStyle, clipPath }}>{children}</div>
        <div style={{ ...baseStyle, clipPath: clipPath2 }}>{children}</div>
      </>
    );
  }

  return <div style={{ ...baseStyle, opacity: p > 0.3 ? 1 : 0 }}>{children}</div>;
};

export const split = (direction: SplitProps["direction"] = "horizontal"): TransitionPresentation<SplitProps> => ({
  component: SplitComponent,
  props: { direction },
});

// ============================================================
// T15. Squeeze — 압축 후 확장
// ============================================================
const SqueezeComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const scaleX = p;
    return (
      <div style={{ ...baseStyle, transform: `scaleX(${scaleX})`, transformOrigin: "center" }}>
        {children}
      </div>
    );
  }

  const scaleX = 1 - p;
  return (
    <div style={{ ...baseStyle, transform: `scaleX(${scaleX})`, transformOrigin: "center" }}>
      {children}
    </div>
  );
};

export const squeeze = (): TransitionPresentation<Record<string, unknown>> => ({
  component: SqueezeComponent,
  props: {},
});

// ============================================================
// T16. Radial Wipe — 시계 방향 원형 와이프
// ============================================================
const RadialWipeComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (!isEntering) return <div style={baseStyle}>{children}</div>;

  const angle = p * 360;
  const points: string[] = ["50% 50%", "50% 0%"];

  if (angle > 0) {
    const segments = Math.min(angle, 360);
    for (let a = 0; a <= segments; a += 5) {
      const rad = ((a - 90) * Math.PI) / 180;
      const x = 50 + Math.cos(rad) * 70;
      const y = 50 + Math.sin(rad) * 70;
      points.push(`${x}% ${y}%`);
    }
  }

  return (
    <div style={{ ...baseStyle, clipPath: `polygon(${points.join(", ")})` }}>
      {children}
    </div>
  );
};

export const radialWipe = (): TransitionPresentation<Record<string, unknown>> => ({
  component: RadialWipeComponent,
  props: {},
});

// ============================================================
// T17. Swirl — 회전 + 축소 소용돌이
// ============================================================
const SwirlComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    const rot = (1 - p) * 720;
    const scale = p;
    return (
      <div style={{ ...baseStyle, transform: `rotate(${rot}deg) scale(${scale})`, opacity: p }}>
        {children}
      </div>
    );
  }

  const rot = p * 720;
  const scale = 1 - p;
  return (
    <div style={{ ...baseStyle, transform: `rotate(${rot}deg) scale(${scale})`, opacity: 1 - p }}>
      {children}
    </div>
  );
};

export const swirl = (): TransitionPresentation<Record<string, unknown>> => ({
  component: SwirlComponent,
  props: {},
});

// ============================================================
// T18. Curtain — 커튼 양쪽 열림
// ============================================================
const CurtainComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (!isEntering) {
    return (
      <>
        <div
          style={{
            ...baseStyle,
            clipPath: `inset(0 ${p * 50}% 0 0)`,
          }}
        >
          {children}
        </div>
        <div
          style={{
            ...baseStyle,
            clipPath: `inset(0 0 0 ${100 - p * 50}%)`,
          }}
        >
          {children}
        </div>
      </>
    );
  }

  return <div style={{ ...baseStyle, opacity: p > 0.2 ? 1 : 0 }}>{children}</div>;
};

export const curtain = (): TransitionPresentation<Record<string, unknown>> => ({
  component: CurtainComponent,
  props: {},
});

// ============================================================
// T19. Bounce Drop — 위에서 떨어지며 바운스
// ============================================================
const BounceDropComponent: React.FC<TransitionPresentationComponentProps<Record<string, unknown>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;

  if (isEntering) {
    // Bounce easing
    const bounce = p < 0.5
      ? -100 * (1 - p * 2) * (1 - p * 2)
      : p < 0.75
        ? -100 * 0.1 * Math.sin((p - 0.5) * Math.PI * 4)
        : 0;
    const y = bounce;
    return (
      <div style={{ ...baseStyle, transform: `translateY(${y}%)` }}>
        {children}
      </div>
    );
  }

  return (
    <div style={{ ...baseStyle, transform: `translateY(${p * 100}%)`, opacity: 1 - p }}>
      {children}
    </div>
  );
};

export const bounceDrop = (): TransitionPresentation<Record<string, unknown>> => ({
  component: BounceDropComponent,
  props: {},
});

// ============================================================
// T20. Wipe with Trail — 와이프 + 색 잔상
// ============================================================
type WipeTrailProps = {
  color: string;
  [key: string]: unknown;
};

const WipeTrailComponent: React.FC<TransitionPresentationComponentProps<WipeTrailProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const { color } = passedProps;

  if (isEntering) {
    const clipX = (1 - p) * 100;
    return (
      <div style={{ ...baseStyle, clipPath: `inset(0 0 0 ${clipX}%)` }}>
        {children}
      </div>
    );
  }

  return (
    <div style={baseStyle}>
      {children}
      <div
        style={{
          ...baseStyle,
          background: `linear-gradient(to right, transparent ${p * 80}%, ${color} ${p * 100}%)`,
          opacity: 0.4,
        }}
      />
    </div>
  );
};

export const wipeTrail = (color = "#FFEB00"): TransitionPresentation<WipeTrailProps> => ({
  component: WipeTrailComponent,
  props: { color },
});

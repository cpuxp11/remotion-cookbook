// ============================================================
// TextEffectsTest — 28가지 텍스트 효과 시연
// After Effects / Photoshop 스타일 테스트
// 각 120f (4초) × 28 = 3360f (112초)
// ============================================================
import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  random,
  Series,
} from "remotion";
import { COLORS, FONT_FAMILY, TYPE, LAYOUT, SPRING } from "../LotoSafety/data";

const F = 150; // frames per scene
const TEXT_KR = "안전은 습관입니다";
const TEXT_EN = "SAFETY FIRST";
const TEXT_SHORT = "위험!";

// ============================================================
// Shell
// ============================================================
const Shell: React.FC<{
  label: string;
  bg?: string;
  children: React.ReactNode;
}> = ({ label, bg = COLORS.bgDark, children }) => (
  <div
    style={{
      width: LAYOUT.width,
      height: LAYOUT.height,
      backgroundColor: bg,
      fontFamily: FONT_FAMILY,
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 40,
        left: 60,
        fontSize: TYPE.caption.size,
        fontWeight: 600,
        color: COLORS.accent,
        letterSpacing: "0.05em",
      }}
    >
      {label}
    </div>
    {children}
  </div>
);

// ============================================================
// 01. Typewriter 타자기
// ============================================================
const S01: React.FC = () => {
  const frame = useCurrentFrame();
  const n = Math.min(TEXT_KR.length, Math.floor(frame / 3));
  return (
    <Shell label="01. Typewriter 타자기">
      <div style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.textLight }}>
        {TEXT_KR.slice(0, n)}
        <span style={{ color: COLORS.accent, opacity: frame % 16 < 10 ? 1 : 0 }}>|</span>
      </div>
    </Shell>
  );
};

// ============================================================
// 02. Bounce In 글자별 바운스
// ============================================================
const S02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Shell label="02. Bounce In 바운스">
      <div style={{ display: "flex", gap: 4 }}>
        {TEXT_KR.split("").map((c, i) => {
          const s = Math.max(0, spring({ frame: Math.max(0, frame - i * 4), fps, config: SPRING.bouncy }));
          return <span key={i} style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.textLight, display: "inline-block", transform: `scale(${s})`, opacity: Math.min(1, s) }}>{c}</span>;
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// 03. Wave 물결
// ============================================================
const S03: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = Math.min(1, frame / 30);
  return (
    <Shell label="03. Wave 물결">
      <div style={{ display: "flex", gap: 4 }}>
        {TEXT_KR.split("").map((c, i) => (
          <span key={i} style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.textLight, display: "inline-block", transform: `translateY(${Math.sin((frame - i * 3) * 0.15) * 20 * enter}px)`, opacity: enter }}>{c}</span>
        ))}
      </div>
    </Shell>
  );
};

// ============================================================
// 04. Shake 흔들림
// ============================================================
const S04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const active = frame > 40;
  const sx = active ? Math.sin(frame * 1.2) * 6 + Math.sin(frame * 2.7) * 3 : 0;
  const sy = active ? Math.cos(frame * 1.5) * 4 : 0;
  const sr = active ? Math.sin(frame * 0.9) * 1.5 : 0;
  return (
    <Shell label="04. Shake 흔들림">
      <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.danger, opacity: e, transform: `translate(${sx}px,${sy}px) rotate(${sr}deg) scale(${e})` }}>{TEXT_SHORT}</div>
    </Shell>
  );
};

// ============================================================
// 05. Fan Rotate 부채꼴
// ============================================================
const S05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = TEXT_EN.split("");
  const mid = (chars.length - 1) / 2;
  return (
    <Shell label="05. Fan Rotate 부채꼴">
      <div style={{ display: "flex", gap: 2 }}>
        {chars.map((c, i) => {
          const p = Math.min(1, spring({ frame: Math.max(0, frame - Math.abs(i - mid) * 2), fps, config: { damping: 12, stiffness: 100 } }));
          return <span key={i} style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.textLight, display: "inline-block", transform: `rotate(${(1 - p) * (i - mid) * -15}deg)`, transformOrigin: "bottom center", opacity: p }}>{c}</span>;
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// 06. Scale Pop 스케일 팝
// ============================================================
const S06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Shell label="06. Scale Pop 스케일 팝">
      <div style={{ display: "flex", gap: 4 }}>
        {TEXT_KR.split("").map((c, i) => {
          const s = Math.max(0, spring({ frame: Math.max(0, frame - i * 5), fps, config: { damping: 6, stiffness: 150 } }));
          return <span key={i} style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.accent, display: "inline-block", transform: `scale(${s})` }}>{c}</span>;
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// 07. Blur Fade 블러 페이드
// ============================================================
const S07: React.FC = () => {
  const frame = useCurrentFrame();
  const p = Math.min(1, frame / 40);
  return (
    <Shell label="07. Blur Fade 블러 페이드">
      <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, filter: `blur(${(1 - p) * 20}px)`, transform: `scale(${0.8 + p * 0.2})`, opacity: p }}>{TEXT_KR}</div>
    </Shell>
  );
};

// ============================================================
// 08. Slide Up 글자별 슬라이드
// ============================================================
const S08: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Shell label="08. Slide Up 슬라이드">
      <div style={{ display: "flex", gap: 4 }}>
        {TEXT_KR.split("").map((c, i) => {
          const p = Math.min(1, spring({ frame: Math.max(0, frame - i * 3), fps, config: SPRING.snappy }));
          return <span key={i} style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.textLight, display: "inline-block", transform: `translateY(${(1 - p) * 80}px)`, opacity: p }}>{c}</span>;
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// 09. 3D Flip 회전
// ============================================================
const S09: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.min(1, spring({ frame, fps, config: { damping: 15, stiffness: 80 } }));
  return (
    <Shell label="09. 3D Flip 회전">
      <div style={{ perspective: 800 }}>
        <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.accent, transform: `rotateX(${(1 - p) * 90}deg) rotateY(${(1 - p) * -30}deg)`, opacity: p }}>{TEXT_KR}</div>
      </div>
    </Shell>
  );
};

// ============================================================
// 10. Glitch RGB 글리치
// ============================================================
const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const gf = Math.floor(frame / 2);
  const on = frame > 30 && frame % 8 < 3;
  const ox = on ? (random(`gx${gf}`) - 0.5) * 16 : 0;
  const oy = on ? (random(`gy${gf}`) - 0.5) * 8 : 0;
  const sk = on ? (random(`gs${gf}`) - 0.5) * 6 : 0;
  const r = on ? 4 : 0;
  return (
    <Shell label="10. Glitch RGB 글리치">
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: "rgba(255,0,0,0.6)", transform: `translate(${ox - r}px,${oy}px) skewX(${sk}deg)`, opacity: e, mixBlendMode: "screen" as const }}>{TEXT_KR}</div>
        <div style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: "rgba(0,255,255,0.6)", transform: `translate(${ox + r}px,${oy}px) skewX(${sk}deg)`, opacity: e, mixBlendMode: "screen" as const }}>{TEXT_KR}</div>
        <div style={{ position: "relative", fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, transform: `translate(${ox}px,${oy}px) skewX(${sk}deg)`, opacity: e }}>{TEXT_KR}</div>
      </div>
    </Shell>
  );
};

// ============================================================
// 11. Scan Line 스캔라인
// ============================================================
const S11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const lineY = (frame * 8) % (LAYOUT.height + 100) - 50;
  return (
    <Shell label="11. Scan Line 스캔라인">
      <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, opacity: e }}>{TEXT_KR}</div>
      {/* Scan line */}
      <div style={{ position: "absolute", left: 0, right: 0, top: lineY, height: 4, backgroundColor: COLORS.accent, opacity: 0.7, boxShadow: `0 0 30px 10px ${COLORS.accent}`, zIndex: 10 }} />
      {/* Horizontal line overlay */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px)", pointerEvents: "none" }} />
    </Shell>
  );
};

// ============================================================
// 12. Slice Offset 슬라이스
// ============================================================
const S12: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const slices = 8;
  const sliceH = LAYOUT.height / slices;
  const on = frame > 30 && frame % 12 < 4;
  return (
    <Shell label="12. Slice Offset 슬라이스">
      {Array.from({ length: slices }).map((_, i) => {
        const ox = on ? (random(`sl${Math.floor(frame / 2)}-${i}`) - 0.5) * 60 : 0;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, clipPath: `inset(${i * sliceH}px 0 ${LAYOUT.height - (i + 1) * sliceH}px 0)`, transform: `translateX(${ox}px)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, opacity: e }}>{TEXT_KR}</div>
          </div>
        );
      })}
    </Shell>
  );
};

// ============================================================
// 13. VHS Tracking VHS
// ============================================================
const S13: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const trackingBand = frame > 20 ? Math.sin(frame * 0.3) * 40 : 0;
  const jitter = frame > 20 ? Math.sin(frame * 7) * 2 : 0;
  const colorBleed = frame > 20 ? 3 : 0;
  return (
    <Shell label="13. VHS Tracking VHS 트래킹">
      <div style={{ position: "relative" }}>
        {/* Color bleed */}
        <div style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: "rgba(255,0,100,0.4)", transform: `translate(${colorBleed}px, ${jitter}px)`, opacity: e }}>{TEXT_KR}</div>
        {/* Main */}
        <div style={{ position: "relative", fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, transform: `translateX(${jitter}px)`, opacity: e }}>{TEXT_KR}</div>
      </div>
      {/* Tracking band */}
      <div style={{ position: "absolute", left: 0, right: 0, top: LAYOUT.height / 2 + trackingBand, height: 30, background: "linear-gradient(transparent, rgba(255,255,255,0.1), transparent)", zIndex: 10 }} />
      {/* Noise overlay */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.8' seed='${frame}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, pointerEvents: "none" }} />
    </Shell>
  );
};

// ============================================================
// 14. Pixel Sort 픽셀 소트 (SVG Displacement)
// ============================================================
const S14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const displace = frame > 20 ? interpolate(Math.sin(frame * 0.08), [-1, 1], [0, 80]) : 0;
  const filterId = `pixelsort-${Math.floor(frame / 2)}`;
  return (
    <Shell label="14. Pixel Sort 픽셀소트">
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.01 0.2" numOctaves={1} seed={Math.floor(frame / 3)} result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={displace} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, opacity: e, filter: `url(#${filterId})` }}>{TEXT_KR}</div>
    </Shell>
  );
};

// ============================================================
// 15. Static Noise 정적 노이즈
// ============================================================
const S15: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const noiseOpacity = frame > 30 ? 0.15 + Math.sin(frame * 0.5) * 0.1 : 0;
  return (
    <Shell label="15. Static Noise 노이즈">
      <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, opacity: e, position: "relative", zIndex: 2 }}>{TEXT_KR}</div>
      {/* Full screen static */}
      <div style={{ position: "absolute", inset: 0, opacity: noiseOpacity, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' seed='${frame}' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, pointerEvents: "none", zIndex: 3 }} />
      {/* Occasional white flash */}
      {frame % 30 < 2 && frame > 30 && (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "white", opacity: 0.05, zIndex: 4 }} />
      )}
    </Shell>
  );
};

// ============================================================
// 16. Chromatic Aberration 색수차 (강화판)
// ============================================================
const S16: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const pulse = Math.sin(frame * 0.1) * 0.5 + 0.5;
  const offset = 3 + pulse * 5;
  return (
    <Shell label="16. Chromatic Aberration 색수차">
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: "rgba(255,0,0,0.7)", transform: `translate(${-offset}px, ${-offset * 0.5}px) scale(${1 + pulse * 0.01})`, opacity: e, mixBlendMode: "screen" as const }}>{TEXT_KR}</div>
        <div style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: "rgba(0,255,0,0.7)", transform: `translate(0px, ${offset * 0.3}px)`, opacity: e, mixBlendMode: "screen" as const }}>{TEXT_KR}</div>
        <div style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: "rgba(0,0,255,0.7)", transform: `translate(${offset}px, ${-offset * 0.3}px) scale(${1 - pulse * 0.01})`, opacity: e, mixBlendMode: "screen" as const }}>{TEXT_KR}</div>
        <div style={{ position: "relative", fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, opacity: e }}>{TEXT_KR}</div>
      </div>
    </Shell>
  );
};

// ============================================================
// 17. Card Flip 카드 뒤집기
// ============================================================
const S17: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 20, stiffness: 60 } });
  const rot = p * 180;
  const showBack = rot > 90;
  return (
    <Shell label="17. Card Flip 카드 뒤집기">
      <div style={{ perspective: 1000, width: 600, height: 300 }}>
        <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d" as const, transform: `rotateY(${rot}deg)` }}>
          {/* Front */}
          <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" as const, backgroundColor: COLORS.accent, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.bgDark }}>앞면: {TEXT_SHORT}</div>
          </div>
          {/* Back */}
          <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" as const, backgroundColor: COLORS.danger, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotateY(180deg)" }}>
            <div style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.textLight }}>뒷면: 안전제일</div>
          </div>
        </div>
      </div>
    </Shell>
  );
};

// ============================================================
// 18. Cube Rotate 큐브 회전
// ============================================================
const S18: React.FC = () => {
  const frame = useCurrentFrame();
  const rotY = interpolate(frame, [0, F], [0, 360], { extrapolateRight: "clamp" });
  const rotX = interpolate(frame, [0, F], [0, 90], { extrapolateRight: "clamp" });
  const sz = 150; // half size
  return (
    <Shell label="18. Cube Rotate 큐브">
      <div style={{ perspective: 1200 }}>
        <div style={{ width: sz * 2, height: sz * 2, position: "relative", transformStyle: "preserve-3d" as const, transform: `rotateY(${rotY}deg) rotateX(${rotX}deg)` }}>
          {/* Front */}
          <div style={{ position: "absolute", width: sz * 2, height: sz * 2, backgroundColor: "rgba(255,235,0,0.9)", display: "flex", alignItems: "center", justifyContent: "center", transform: `translateZ(${sz}px)`, borderRadius: 8 }}>
            <span style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.bgDark }}>안전</span>
          </div>
          {/* Back */}
          <div style={{ position: "absolute", width: sz * 2, height: sz * 2, backgroundColor: "rgba(255,59,48,0.9)", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotateY(180deg) translateZ(${sz}px)`, borderRadius: 8 }}>
            <span style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.textLight }}>위험</span>
          </div>
          {/* Left */}
          <div style={{ position: "absolute", width: sz * 2, height: sz * 2, backgroundColor: "rgba(52,199,89,0.9)", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotateY(-90deg) translateZ(${sz}px)`, borderRadius: 8 }}>
            <span style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.bgDark }}>예방</span>
          </div>
          {/* Right */}
          <div style={{ position: "absolute", width: sz * 2, height: sz * 2, backgroundColor: "rgba(0,122,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotateY(90deg) translateZ(${sz}px)`, borderRadius: 8 }}>
            <span style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.textLight }}>습관</span>
          </div>
        </div>
      </div>
    </Shell>
  );
};

// ============================================================
// 19. Parallax Layers 패럴랙스
// ============================================================
const S19: React.FC = () => {
  const frame = useCurrentFrame();
  const scroll = frame * 2;
  const layers = [
    { text: "안전", size: 120, color: "rgba(255,255,255,0.08)", speed: 0.3 },
    { text: "예방", size: 100, color: "rgba(255,255,255,0.12)", speed: 0.6 },
    { text: "습관", size: 80, color: "rgba(255,255,255,0.18)", speed: 1.0 },
    { text: TEXT_KR, size: TYPE.title.size, color: COLORS.textLight, speed: 1.5 },
  ];
  return (
    <Shell label="19. Parallax 패럴랙스">
      {layers.map((l, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: l.size, fontWeight: 700, color: l.color, transform: `translateX(${-scroll * l.speed + 200}px)`, whiteSpace: "nowrap" }}>{l.text}</div>
        </div>
      ))}
    </Shell>
  );
};

// ============================================================
// 20. Fold/Unfold 종이 접기
// ============================================================
const S20: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.min(1, spring({ frame, fps, config: { damping: 20, stiffness: 60 } }));
  const topAngle = (1 - p) * -90;
  const botAngle = (1 - p) * 90;
  return (
    <Shell label="20. Fold/Unfold 접기">
      <div style={{ perspective: 800, position: "relative", width: 800, height: 200 }}>
        {/* Top half */}
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "50%", overflow: "hidden", transformOrigin: "bottom center", transform: `rotateX(${topAngle}deg)`, backgroundColor: COLORS.accent, borderRadius: "16px 16px 0 0", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 0 }}>
          <div style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.bgDark, clipPath: "inset(0 0 0 0)" }}>{TEXT_KR}</div>
        </div>
        {/* Bottom half */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "50%", overflow: "hidden", transformOrigin: "top center", transform: `rotateX(${botAngle}deg)`, backgroundColor: COLORS.accent, borderRadius: "0 0 16px 16px", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 0 }}>
          <div style={{ fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.bgDark, transform: "translateY(-100%)", clipPath: "inset(50% 0 0 0)" }}>{TEXT_KR}</div>
        </div>
      </div>
    </Shell>
  );
};

// ============================================================
// 21. Spiral Text 나선형
// ============================================================
const S21: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = TEXT_KR.split("");
  const p = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  return (
    <Shell label="21. Spiral 나선형">
      <div style={{ position: "relative", width: 500, height: 500 }}>
        {chars.map((c, i) => {
          const angle = (i / chars.length) * Math.PI * 2 + frame * 0.02;
          const radius = 80 + i * 20;
          const targetR = p * radius;
          const x = 250 + Math.cos(angle) * targetR;
          const y = 250 + Math.sin(angle) * targetR;
          const charP = Math.min(1, spring({ frame: Math.max(0, frame - i * 5), fps, config: SPRING.bouncy }));
          return (
            <span key={i} style={{ position: "absolute", left: x, top: y, fontSize: TYPE.subtitle.size, fontWeight: 700, color: COLORS.accent, transform: `translate(-50%,-50%) rotate(${angle * 180 / Math.PI + 90}deg) scale(${Math.max(0, charP)})`, opacity: Math.min(1, charP) }}>{c}</span>
          );
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// 22. Zoom Through 줌 스루
// ============================================================
const S22: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 30, 60, F], [8, 1, 1, 0.3], { extrapolateRight: "clamp" });
  const opacity = interpolate(frame, [0, 15, 100, F], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  const blur = interpolate(frame, [0, 30, 60, F], [10, 0, 0, 8], { extrapolateRight: "clamp" });
  return (
    <Shell label="22. Zoom Through 줌 스루">
      <div style={{ fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.textLight, transform: `scale(${scale})`, opacity, filter: `blur(${blur}px)` }}>{TEXT_KR}</div>
    </Shell>
  );
};

// ============================================================
// 23. Shatter 파편
// ============================================================
const S23: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = TEXT_KR.split("");
  // Assemble first (0~40f), then hold (40~80f), then shatter (80~F)
  const assembleP = Math.min(1, spring({ frame, fps, config: SPRING.snappy }));
  const shatterStart = 80;
  const isShatter = frame >= shatterStart;
  const shatterP = isShatter ? Math.min(1, (frame - shatterStart) / (F - shatterStart)) : 0;
  return (
    <Shell label="23. Shatter 파편">
      <div style={{ display: "flex", gap: 4, position: "relative" }}>
        {chars.map((c, i) => {
          const rx = (random(`sx${i}`) - 0.5) * 800;
          const ry = (random(`sy${i}`) - 0.5) * 600;
          const rr = (random(`sr${i}`) - 0.5) * 720;
          // Enter from random → center
          const enterX = (1 - assembleP) * rx;
          const enterY = (1 - assembleP) * ry;
          const enterR = (1 - assembleP) * rr;
          // Shatter: center → random (different direction)
          const exitX = shatterP * (random(`ex${i}`) - 0.5) * 1200;
          const exitY = shatterP * (random(`ey${i}`) - 0.5) * 800;
          const exitR = shatterP * (random(`er${i}`) - 0.5) * 1080;
          const x = isShatter ? exitX : enterX;
          const y = isShatter ? exitY : enterY;
          const r = isShatter ? exitR : enterR;
          const o = isShatter ? 1 - shatterP : Math.min(1, assembleP);
          return <span key={i} style={{ fontSize: TYPE.title.size, fontWeight: 700, color: COLORS.accent, display: "inline-block", transform: `translate(${x}px,${y}px) rotate(${r}deg)`, opacity: o }}>{c}</span>;
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// 24. Extrude 3D 돌출
// ============================================================
const S24: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const depth = 12;
  return (
    <Shell label="24. Extrude 3D 돌출">
      <div style={{ position: "relative", transform: `rotate(${-5 + p * 5}deg)` }}>
        {/* Shadow layers (back to front) */}
        {Array.from({ length: depth }).map((_, i) => (
          <div key={i} style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: `rgba(255,235,0,${0.03})`, transform: `translate(${(depth - i) * 2 * p}px, ${(depth - i) * 2 * p}px)` }}>{TEXT_KR}</div>
        ))}
        {/* Dark edge layers */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={`e${i}`} style={{ position: "absolute", fontSize: TYPE.impact.size, fontWeight: 800, color: `rgba(180,160,0,0.6)`, transform: `translate(${(4 - i) * p}px, ${(4 - i) * p}px)` }}>{TEXT_KR}</div>
        ))}
        {/* Front face */}
        <div style={{ position: "relative", fontSize: TYPE.impact.size, fontWeight: 800, color: COLORS.accent, opacity: p }}>{TEXT_KR}</div>
      </div>
    </Shell>
  );
};

// ============================================================
// 25. Neon Glow 네온 글로우
// ============================================================
const S25: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const pulse = Math.sin(frame * 0.15) * 0.5 + 0.5;
  const flicker = frame % 60 < 3 ? 0.3 : 1; // occasional flicker
  const glowSize = 10 + pulse * 20;
  const glowColor = "rgba(255,235,0,";
  return (
    <Shell label="25. Neon Glow 네온">
      <div style={{
        fontSize: TYPE.impact.size,
        fontWeight: 800,
        color: COLORS.accent,
        opacity: e * flicker,
        textShadow: `0 0 ${glowSize}px ${glowColor}0.8), 0 0 ${glowSize * 2}px ${glowColor}0.4), 0 0 ${glowSize * 3}px ${glowColor}0.2), 0 0 ${glowSize * 4}px ${glowColor}0.1)`,
      }}>
        {TEXT_KR}
      </div>
      {/* Reflection */}
      <div style={{
        fontSize: TYPE.impact.size,
        fontWeight: 800,
        color: COLORS.accent,
        opacity: e * flicker * 0.15,
        transform: "scaleY(-0.4) translateY(-20px)",
        filter: "blur(4px)",
        textShadow: `0 0 ${glowSize}px ${glowColor}0.5)`,
      }}>
        {TEXT_KR}
      </div>
    </Shell>
  );
};

// ============================================================
// 26. Stroke Draw SVG 윤곽선 그리기
// ============================================================
const S26: React.FC = () => {
  const frame = useCurrentFrame();
  const dashLen = 2000;
  const drawP = interpolate(frame, [0, 60], [dashLen, 0], { extrapolateRight: "clamp" });
  const fillP = interpolate(frame, [60, 90], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Shell label="26. Stroke Draw 윤곽선">
      <svg width={900} height={200} viewBox="0 0 900 200">
        {/* Outlined text */}
        <text
          x="450"
          y="140"
          textAnchor="middle"
          fontSize={TYPE.impact.size}
          fontWeight={800}
          fontFamily={FONT_FAMILY}
          fill={`rgba(255,235,0,${fillP})`}
          stroke={COLORS.accent}
          strokeWidth={2}
          strokeDasharray={dashLen}
          strokeDashoffset={drawP}
        >
          {TEXT_EN}
        </text>
      </svg>
    </Shell>
  );
};

// ============================================================
// 27. Mask Reveal 마스크 공개
// ============================================================
const S27: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.min(1, spring({ frame, fps, config: SPRING.smooth }));
  const radius = p * 120; // percentage
  return (
    <Shell label="27. Mask Reveal 마스크">
      <div style={{
        fontSize: TYPE.impact.size,
        fontWeight: 800,
        color: COLORS.accent,
        clipPath: `circle(${radius}% at 50% 50%)`,
      }}>
        {TEXT_KR}
      </div>
      {/* Border ring */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: p * LAYOUT.width * 2.4,
        height: p * LAYOUT.width * 2.4,
        borderRadius: "50%",
        border: `2px solid rgba(255,235,0,${0.3 * (1 - p)})`,
        transform: "translate(-50%,-50%)",
        pointerEvents: "none",
      }} />
    </Shell>
  );
};

// ============================================================
// 28. Kinetic Typography 키네틱 타이포
// ============================================================
const S28: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = ["안전은", "선택이", "아닌", "의무입니다"];
  const directions = [
    { x: -400, y: 0 },   // from left
    { x: 400, y: 0 },    // from right
    { x: 0, y: -300 },   // from top
    { x: 0, y: 300 },    // from bottom
  ];
  return (
    <Shell label="28. Kinetic Typography 키네틱">
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", maxWidth: 1200, padding: "0 100px" }}>
        {words.map((w, i) => {
          const p = Math.min(1, spring({ frame: Math.max(0, frame - i * 12), fps, config: SPRING.snappy }));
          const d = directions[i];
          const x = (1 - p) * d.x;
          const y = (1 - p) * d.y;
          const rot = (1 - p) * (i % 2 === 0 ? -20 : 20);
          const isAccent = i === 3; // last word emphasized
          return (
            <span key={i} style={{
              fontSize: isAccent ? TYPE.impact.size : TYPE.title.size,
              fontWeight: isAccent ? 800 : 700,
              color: isAccent ? COLORS.accent : COLORS.textLight,
              display: "inline-block",
              transform: `translate(${x}px,${y}px) rotate(${rot}deg)`,
              opacity: p,
            }}>{w}</span>
          );
        })}
      </div>
    </Shell>
  );
};

// ============================================================
// Main Composition
// ============================================================
export const EFFECTS_TOTAL_FRAMES = F * 28;

export const TextEffectsTest: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={F}><S01 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S02 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S03 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S04 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S05 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S06 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S07 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S08 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S09 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S10 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S11 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S12 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S13 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S14 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S15 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S16 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S17 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S18 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S19 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S20 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S21 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S22 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S23 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S24 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S25 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S26 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S27 /></Series.Sequence>
    <Series.Sequence durationInFrames={F}><S28 /></Series.Sequence>
  </Series>
);

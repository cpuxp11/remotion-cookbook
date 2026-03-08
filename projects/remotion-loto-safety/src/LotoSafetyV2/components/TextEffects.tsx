// ============================================================
// TextEffects.tsx — 재사용 가능한 키네틱 텍스트 효과 컴포넌트
// TextEffectsTest의 효과를 추출·매개변수화
// ============================================================
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  random,
} from 'remotion';

// ─── BlurFadeText (S07 기반) ───────────────────────────────
// blur + scale 등장. 인트로 타이틀에 적합.
interface BlurFadeTextProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  fontFamily?: string;
  delay?: number;
  fadeDuration?: number;
  textAlign?: React.CSSProperties['textAlign'];
  whiteSpace?: React.CSSProperties['whiteSpace'];
  lineHeight?: number;
  letterSpacing?: string;
  textShadow?: string;
  style?: React.CSSProperties;
}

export const BlurFadeText: React.FC<BlurFadeTextProps> = ({
  text,
  fontSize,
  fontWeight = 700,
  color,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  fadeDuration = 40,
  textAlign = 'center',
  whiteSpace = 'pre-line',
  lineHeight = 1.3,
  letterSpacing = '-0.01em',
  textShadow,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - delay);
  const p = Math.min(1, localFrame / fadeDuration);

  return (
    <p
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        lineHeight,
        letterSpacing,
        textAlign,
        whiteSpace,
        margin: 0,
        filter: `blur(${(1 - p) * 20}px)`,
        transform: `scale(${0.85 + p * 0.15})`,
        opacity: p,
        textShadow,
        ...style,
      }}
    >
      {text}
    </p>
  );
};

// ─── GlitchText (S10 기반) ────────────────────────────────
// RGB 분리 글리치. 위험 사례 피크에 적합.
interface GlitchTextProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  fontFamily?: string;
  delay?: number;
  glitchStart?: number;
  glitchIntensity?: number;
  textShadow?: string;
  style?: React.CSSProperties;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize,
  fontWeight = 800,
  color,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  glitchStart = 10,
  glitchIntensity = 1.0,
  textShadow,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  const e = Math.min(1, spring({ frame: localFrame, fps, config: { damping: 200 } }));
  const gf = Math.floor(localFrame / 2);
  const on = localFrame > glitchStart && localFrame % 8 < 3;
  const ox = on ? (random(`gx${gf}`) - 0.5) * 16 * glitchIntensity : 0;
  const oy = on ? (random(`gy${gf}`) - 0.5) * 8 * glitchIntensity : 0;
  const sk = on ? (random(`gs${gf}`) - 0.5) * 6 * glitchIntensity : 0;
  const r = on ? 4 * glitchIntensity : 0;

  const baseStyle: React.CSSProperties = {
    fontFamily,
    fontSize,
    fontWeight,
    margin: 0,
    ...style,
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <p style={{ ...baseStyle, position: 'absolute', color: 'rgba(255,0,0,0.6)', transform: `translate(${ox - r}px,${oy}px) skewX(${sk}deg)`, opacity: e, mixBlendMode: 'screen', pointerEvents: 'none', whiteSpace: 'pre-line', textAlign: 'center', width: '100%' }}>
        {text}
      </p>
      <p style={{ ...baseStyle, position: 'absolute', color: 'rgba(0,255,255,0.6)', transform: `translate(${ox + r}px,${oy}px) skewX(${sk}deg)`, opacity: e, mixBlendMode: 'screen', pointerEvents: 'none', whiteSpace: 'pre-line', textAlign: 'center', width: '100%' }}>
        {text}
      </p>
      <p style={{ ...baseStyle, position: 'relative', color, transform: `translate(${ox}px,${oy}px) skewX(${sk}deg)`, opacity: e, whiteSpace: 'pre-line', textAlign: 'center', textShadow }}>
        {text}
      </p>
    </div>
  );
};

// ─── SliceOffsetText (S12 기반) ───────────────────────────
// 수평 슬라이스 분열. 위험사례2 피크에 적합.
interface SliceOffsetTextProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  fontFamily?: string;
  delay?: number;
  sliceCount?: number;
  sliceStart?: number;
  containerWidth?: number;
  containerHeight?: number;
  textShadow?: string;
}

export const SliceOffsetText: React.FC<SliceOffsetTextProps> = ({
  text,
  fontSize,
  fontWeight = 800,
  color,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  sliceCount = 8,
  sliceStart = 10,
  containerWidth = 1080,
  containerHeight = 300,
  textShadow,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  const e = Math.min(1, spring({ frame: localFrame, fps, config: { damping: 200 } }));
  const sliceH = containerHeight / sliceCount;
  const on = localFrame > sliceStart && localFrame % 12 < 4;

  return (
    <div style={{ position: 'relative', width: containerWidth, height: containerHeight }}>
      {Array.from({ length: sliceCount }).map((_, i) => {
        const ox = on ? (random(`sl${Math.floor(localFrame / 2)}-${i}`) - 0.5) * 60 : 0;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `inset(${i * sliceH}px 0 ${containerHeight - (i + 1) * sliceH}px 0)`,
              transform: `translateX(${ox}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <p
              style={{
                fontFamily,
                fontSize,
                fontWeight,
                color,
                opacity: e,
                margin: 0,
                whiteSpace: 'pre-line',
                textAlign: 'center',
                lineHeight: 1.3,
                textShadow,
              }}
            >
              {text}
            </p>
          </div>
        );
      })}
    </div>
  );
};

// ─── ScalePopChars (S06 기반) ─────────────────────────────
// 글자별 스케일 팝. 올바른 절차 체크리스트에 적합.
interface ScalePopCharsProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  fontFamily?: string;
  delay?: number;
  charDelay?: number;
  gap?: number;
  style?: React.CSSProperties;
}

export const ScalePopChars: React.FC<ScalePopCharsProps> = ({
  text,
  fontSize,
  fontWeight = 700,
  color,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  charDelay = 5,
  gap = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  return (
    <div style={{ display: 'flex', gap, flexWrap: 'wrap', ...style }}>
      {text.split('').map((c, i) => {
        const s = Math.max(0, spring({ frame: Math.max(0, localFrame - i * charDelay), fps, config: { damping: 6, stiffness: 150 } }));
        return (
          <span
            key={i}
            style={{
              fontFamily,
              fontSize,
              fontWeight,
              color,
              display: 'inline-block',
              transform: `scale(${s})`,
              whiteSpace: 'pre',
            }}
          >
            {c}
          </span>
        );
      })}
    </div>
  );
};

// ─── NeonGlowText (S25 기반) ──────────────────────────────
// 네온 글로우 + 깜빡임. CTA에 적합.
interface NeonGlowTextProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  glowColor: string;
  fontFamily?: string;
  delay?: number;
  pulseSeed?: number;
  style?: React.CSSProperties;
}

export const NeonGlowText: React.FC<NeonGlowTextProps> = ({
  text,
  fontSize,
  fontWeight = 800,
  color,
  glowColor,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  pulseSeed = 0.15,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  const e = Math.min(1, spring({ frame: localFrame, fps, config: { damping: 200 } }));
  const pulse = Math.sin(localFrame * pulseSeed) * 0.5 + 0.5;
  const flicker = localFrame % 60 < 3 ? 0.3 : 1;
  const glowSize = 10 + pulse * 20;

  return (
    <p
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        opacity: e * flicker,
        margin: 0,
        textAlign: 'center',
        lineHeight: 1.3,
        letterSpacing: '-0.01em',
        textShadow: `0 0 ${glowSize}px ${glowColor}80, 0 0 ${glowSize * 2}px ${glowColor}40, 0 0 ${glowSize * 3}px ${glowColor}20`,
        ...style,
      }}
    >
      {text}
    </p>
  );
};

// ─── SlideUpChars (S08 기반) ──────────────────────────────
// 글자별 위로 슬라이드 등장. LOTO 정의 헤딩에 적합.
interface SlideUpCharsProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  fontFamily?: string;
  delay?: number;
  charDelay?: number;
  slideDistance?: number;
  gap?: number;
  style?: React.CSSProperties;
  textShadow?: string;
}

export const SlideUpChars: React.FC<SlideUpCharsProps> = ({
  text,
  fontSize,
  fontWeight = 700,
  color,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  charDelay = 3,
  slideDistance = 80,
  gap = 4,
  style,
  textShadow,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  return (
    <div style={{ display: 'flex', gap, flexWrap: 'nowrap', ...style }}>
      {text.split('').map((c, i) => {
        const p = Math.min(1, spring({ frame: Math.max(0, localFrame - i * charDelay), fps, config: { damping: 20, stiffness: 200 } }));
        return (
          <span
            key={i}
            style={{
              fontFamily,
              fontSize,
              fontWeight,
              color,
              display: 'inline-block',
              transform: `translateY(${(1 - p) * slideDistance}px)`,
              opacity: p,
              whiteSpace: 'pre',
              textShadow,
            }}
          >
            {c}
          </span>
        );
      })}
    </div>
  );
};

// ─── ShakeText (S04 기반) ─────────────────────────────────
// 진동 + 흔들림. 위험사례 피크 보조 효과.
interface ShakeTextProps {
  text: string;
  fontSize: number;
  fontWeight?: number;
  color: string;
  fontFamily?: string;
  delay?: number;
  shakeStart?: number;
  intensity?: number;
  textShadow?: string;
  style?: React.CSSProperties;
}

export const ShakeText: React.FC<ShakeTextProps> = ({
  text,
  fontSize,
  fontWeight = 800,
  color,
  fontFamily = "'Noto Sans KR', sans-serif",
  delay = 0,
  shakeStart = 10,
  intensity = 1.0,
  textShadow,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);

  const e = Math.min(1, spring({ frame: localFrame, fps, config: { damping: 200 } }));
  const active = localFrame > shakeStart;
  const sx = active ? (Math.sin(localFrame * 1.2) * 6 + Math.sin(localFrame * 2.7) * 3) * intensity : 0;
  const sy = active ? Math.cos(localFrame * 1.5) * 4 * intensity : 0;
  const sr = active ? Math.sin(localFrame * 0.9) * 1.5 * intensity : 0;

  return (
    <p
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        opacity: e,
        margin: 0,
        transform: `translate(${sx}px,${sy}px) rotate(${sr}deg) scale(${e})`,
        textAlign: 'center',
        whiteSpace: 'pre-line',
        lineHeight: 1.3,
        textShadow,
        ...style,
      }}
    >
      {text}
    </p>
  );
};

// ─── PeakOverlay ─────────────────────────────────────────
// 피크 모먼트 전체화면 어두운 오버레이 + 중앙 텍스트 레이어
// 씬 내부에서 쓰는 범용 유틸
interface PeakOverlayProps {
  children: React.ReactNode;
  visible: boolean;
  localFrame: number;
  bgColor?: string;
  maxBgOpacity?: number;
}

export const PeakOverlay: React.FC<PeakOverlayProps> = ({
  children,
  visible,
  localFrame,
  bgColor = 'rgba(0,0,0,',
  maxBgOpacity = 0.8,
}) => {
  const bgOpacity = interpolate(localFrame, [0, 15], [0, maxBgOpacity], { extrapolateRight: 'clamp' });

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `${bgColor}${bgOpacity})`,
        zIndex: 10,
      }}
    >
      {children}
    </div>
  );
};

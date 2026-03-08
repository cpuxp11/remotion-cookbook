export const COLORS = {
  bg: '#0c0a09',
  surface: '#1c1917',
  border: '#292524',
  amber: '#fbbf24',
  white: '#fafaf9',
  muted: '#a8a29e',
  dim: '#78716c',
  green: '#4ade80',
  blue: '#60a5fa',
  purple: '#a78bfa',
  red: '#f87171',
};

export const FONTS = {
  ui: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"SF Mono", "Fira Code", "Cascadia Code", Consolas, monospace',
  brand: 'Georgia, "Times New Roman", serif',
};

export const VIDEO = {
  width: 1080,
  height: 700,
  fps: 30,
  totalFrames: 1110,
};

export const SCENE_FRAMES = {
  scene1: { start: 0, duration: 120 },
  scene2: { start: 120, duration: 150 },
  scene3: { start: 270, duration: 160 },
  scene4: { start: 430, duration: 130 },
  scene5: { start: 560, duration: 140 },
  scene6: { start: 700, duration: 120 },
  scene7: { start: 820, duration: 180 },
  scene8: { start: 1000, duration: 110 },
} as const;

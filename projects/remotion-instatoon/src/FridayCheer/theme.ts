export const FPS = 30;
export const TOTAL_FRAMES = 150; // 5 seconds

export const COLOR = {
  bg: '#0A0A0F',
  accent: '#FF6B35',
  accentGlow: 'rgba(255,107,53,0.35)',
  highlight: '#4ECDC4',
  highlightGlow: 'rgba(78,205,196,0.3)',
  gold: '#FFD43B',
  goldGlow: 'rgba(255,212,59,0.3)',
  text: '#F5F5F5',
  textSub: '#B8B8B8',
} as const;

export const SPR = {
  smooth: { damping: 200 },
  snappy: { damping: 20, stiffness: 200 },
  bouncy: { damping: 8 },
  slam: { damping: 12, stiffness: 300, mass: 0.8 },
  elastic: { damping: 6, stiffness: 250 },
} as const;

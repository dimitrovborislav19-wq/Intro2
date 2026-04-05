export const introConfig = {
  duration: 4.8,
  scene1End: 2.2,
  transitionEnd: 3.4,
  palette: {
    dark: '#02070a',
    teal: '#1ddfd1',
    cyan: '#63f5ff',
    emerald: '#3be8aa',
  },
  mood: {
    cameraPushPx: 110,
    particleCount: 90,
    baseGlow: 0.18,
    transitionGlowBoost: 0.24,
  },
};

export function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export const introConfig = {
  duration: 4.8,
  timings: {
    scene1Start: 0.0,
    scene1End: 2.2,
    transitionStart: 2.2,
    transitionEnd: 3.4,
    scene2Start: 3.4,
    scene2End: 4.8,
  },
  palette: {
    dark: '#02070a',
    deepBlue: '#07141d',
    teal: '#1ddfd1',
    cyan: '#63f5ff',
    ice: '#cafcff',
  },
  mood: {
    cameraPushPx: 120,
    particleCount: 96,
    baseGlow: 0.16,
    transitionGlowBoost: 0.28,
    transitionBlurMax: 0.16,
  },
};

export function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

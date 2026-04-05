import { smoothstep } from '../config/introConfig.js';

export class DormantCoreScene {
  constructor(layer) {
    this.root = document.createElement('div');
    this.root.className = 'scene-layer dormant-core-scene';

    this.core = document.createElement('div');
    this.core.className = 'core-center';

    this.pupil = document.createElement('div');
    this.pupil.className = 'core-pupil';

    this.rings = [38, 52, 68].map((size) => {
      const ring = document.createElement('div');
      ring.className = 'ring';
      ring.style.width = `${size}vmin`;
      ring.style.height = `${size}vmin`;
      this.root.appendChild(ring);
      return ring;
    });

    this.core.appendChild(this.pupil);
    this.root.appendChild(this.core);
    layer.appendChild(this.root);
  }

  update(state) {
    const ringPulse = smoothstep(0.06, 0.95, state.transitionWeight);
    const slowBreath = Math.sin(state.seconds * 1.1) * 0.5 + 0.5;

    this.root.style.opacity = `${1 - state.scene2Weight * 0.85}`;

    this.core.style.transform = `translate(-50%, -50%) scale(${1 + ringPulse * 0.06})`;
    this.core.style.boxShadow = `
      0 0 0.6vmin rgba(105, 255, 250, ${0.12 + ringPulse * 0.1}),
      0 0 6vmin rgba(9, 129, 145, ${0.18 + ringPulse * 0.16}),
      inset 0 0 1.8vmin rgba(84, 231, 244, ${0.12 + slowBreath * 0.08}),
      inset 0 0 7vmin rgba(0, 0, 0, 0.74)
    `;

    this.pupil.style.opacity = `${0.78 + slowBreath * 0.12 + ringPulse * 0.08}`;
    this.pupil.style.transform = `scale(${1 + slowBreath * 0.03})`;

    this.rings.forEach((ring, i) => {
      const offset = i * 0.08;
      const expand = 1 + ringPulse * (0.18 + i * 0.07);
      const alpha = 0.2 + ringPulse * (0.35 - i * 0.06);
      ring.style.opacity = `${0.35 + (1 - state.scene2Weight) * 0.45}`;
      ring.style.transform = `translate(-50%, -50%) scale(${expand}) rotate(${state.seconds * (4 + i * 2)}deg)`;
      ring.style.borderColor = `rgba(110, 240, 238, ${Math.max(0.1, alpha - offset)})`;
      ring.style.filter = `blur(${ringPulse * 0.04}vmin)`;
    });
  }
}

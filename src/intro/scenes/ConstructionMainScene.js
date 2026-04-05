import { smoothstep } from '../config/introConfig.js';

export class ConstructionMainScene {
  constructor(layer) {
    this.root = document.createElement('div');
    this.root.className = 'scene-layer construction-main-scene';

    this.shell = document.createElement('div');
    this.shell.className = 'construction-shell';

    this.structRings = [18, 28, 38, 49].map((size, i) => {
      const ring = document.createElement('div');
      ring.className = 'struct-ring';
      ring.style.setProperty('--size', `${size}vmin`);
      ring.style.setProperty('--rot', `${12 + i * 18}deg`);
      this.shell.appendChild(ring);
      return ring;
    });

    this.center = document.createElement('div');
    this.center.className = 'construction-center';

    this.root.append(this.shell, this.center);
    layer.appendChild(this.root);
  }

  update(state) {
    const appear = smoothstep(2.9, 4.1, state.seconds);
    const settle = smoothstep(3.7, 4.7, state.seconds);

    this.root.style.opacity = `${Math.max(0, appear)}`;
    this.root.style.transform = `translateY(${(1 - appear) * 2.8}vmin) scale(${0.97 + appear * 0.03})`;

    this.center.style.transform = `translate(-50%, -50%) scale(${0.8 + appear * 0.25 - settle * 0.05}) rotate(${state.seconds * 8}deg)`;

    this.structRings.forEach((ring, i) => {
      const spin = state.seconds * (5 + i * 2);
      const depthShift = (1 - settle) * (i * 1.4);
      ring.style.transform = `translate(-50%, -50%) rotate(${spin}deg) skew(${depthShift * 0.4}deg)`;
      ring.style.opacity = `${0.14 + appear * (0.6 - i * 0.08)}`;
    });
  }
}

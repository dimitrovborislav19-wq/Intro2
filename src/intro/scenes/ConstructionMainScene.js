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
      ring.style.setProperty('--rot', `${8 + i * 16}deg`);
      this.shell.appendChild(ring);
      return ring;
    });

    this.struts = Array.from({ length: 6 }, (_, i) => {
      const strut = document.createElement('div');
      strut.className = 'construct-strut';
      strut.style.setProperty('--a', `${i * 60}deg`);
      this.shell.appendChild(strut);
      return strut;
    });

    this.center = document.createElement('div');
    this.center.className = 'construction-center';

    this.root.append(this.shell, this.center);
    layer.appendChild(this.root);
  }

  update(state) {
    const appear = smoothstep(3.15, 4.1, state.seconds);
    const settle = smoothstep(3.75, 4.8, state.seconds);

    this.root.style.opacity = `${appear}`;
    this.root.style.transform = `translateY(${(1 - appear) * 3.4}vmin) scale(${0.94 + appear * 0.06})`;

    this.center.style.transform = `translate(-50%, -50%) scale(${0.72 + appear * 0.34 - settle * 0.07}) rotate(${state.seconds * 7}deg)`;

    this.structRings.forEach((ring, i) => {
      const spin = state.seconds * (4 + i * 1.4);
      const depthShift = (1 - settle) * (i * 1.5);
      ring.style.transform = `translate(-50%, -50%) rotate(${spin}deg) skew(${depthShift * 0.4}deg)`;
      ring.style.opacity = `${0.12 + appear * (0.64 - i * 0.09)}`;
    });

    this.struts.forEach((strut, i) => {
      const travel = (1 - settle) * (8 + i * 2.6);
      strut.style.opacity = `${appear * (0.28 + i * 0.06)}`;
      strut.style.transform = `translate(-50%, -50%) rotate(${i * 60 + state.seconds * 2.5}deg) translateY(${-travel}vmin)`;
    });
  }
}

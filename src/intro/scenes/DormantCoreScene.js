import { smoothstep } from '../config/introConfig.js';

export class DormantCoreScene {
  constructor(layer) {
    this.root = document.createElement('div');
    this.root.className = 'scene-layer dormant-core-scene';

    this.core = document.createElement('div');
    this.core.className = 'core-center';

    this.pupil = document.createElement('div');
    this.pupil.className = 'core-pupil';

    this.iris = document.createElement('div');
    this.iris.className = 'core-iris';

    this.scanLine = document.createElement('div');
    this.scanLine.className = 'core-scanline';

    this.rings = [34, 48, 62].map((size) => {
      const ring = document.createElement('div');
      ring.className = 'ring';
      ring.style.width = `${size}vmin`;
      ring.style.height = `${size}vmin`;
      this.root.appendChild(ring);
      return ring;
    });

    this.core.append(this.iris, this.pupil, this.scanLine);
    this.root.appendChild(this.core);
    layer.appendChild(this.root);
  }

  update(state) {
    const pulse = smoothstep(0.1, 0.96, state.transitionProgress);
    const restrainedMotion = Math.sin(state.seconds * 0.7) * 0.5 + 0.5;

    this.root.style.opacity = `${1 - state.scene2Weight * 0.92}`;

    this.core.style.transform = `translate(-50%, -50%) scale(${1 + pulse * 0.08})`;
    this.core.style.boxShadow = `
      0 0 0.8vmin rgba(98, 240, 244, ${0.08 + pulse * 0.18}),
      0 0 7vmin rgba(8, 102, 126, ${0.12 + pulse * 0.2}),
      inset 0 0 2vmin rgba(104, 241, 255, ${0.08 + restrainedMotion * 0.08}),
      inset 0 0 8vmin rgba(0, 0, 0, 0.78)
    `;

    this.iris.style.opacity = `${0.34 + pulse * 0.28}`;
    this.iris.style.transform = `translate(-50%, -50%) scale(${0.88 + pulse * 0.2}) rotate(${state.seconds * 6}deg)`;

    this.pupil.style.opacity = `${0.78 + restrainedMotion * 0.08}`;
    this.pupil.style.transform = `translate(-50%, -50%) scale(${0.94 + restrainedMotion * 0.03})`;

    this.scanLine.style.opacity = `${0.08 + pulse * 0.45}`;
    this.scanLine.style.transform = `translate(-50%, -50%) rotate(${8 + pulse * 12}deg)`;

    this.rings.forEach((ring, i) => {
      const ringPulse = 1 + pulse * (0.12 + i * 0.08);
      const ringAlpha = 0.22 + pulse * (0.34 - i * 0.08);
      ring.style.opacity = `${0.3 + (1 - state.scene2Weight) * 0.45}`;
      ring.style.transform = `translate(-50%, -50%) scale(${ringPulse}) rotate(${state.seconds * (3 + i * 1.8)}deg)`;
      ring.style.borderColor = `rgba(110, 240, 238, ${Math.max(0.1, ringAlpha)})`;
    });
  }
}

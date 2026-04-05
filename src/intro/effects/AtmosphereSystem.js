import { introConfig } from '../config/introConfig.js';

export class AtmosphereSystem {
  constructor(root) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'intro-layer particles';
    this.ctx = this.canvas.getContext('2d');
    this.particles = Array.from({ length: introConfig.mood.particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.6 + 0.45,
      drift: Math.random() * 0.03 + 0.005,
      twinkle: Math.random() * Math.PI * 2,
      depth: Math.random() * 0.8 + 0.2,
    }));

    this.onResize = () => this.resize();
    root.appendChild(this.canvas);
    this.resize();
    window.addEventListener('resize', this.onResize);
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  update(dt, state) {
    const { width, height } = this.canvas;
    this.ctx.clearRect(0, 0, width, height);

    for (const p of this.particles) {
      p.y -= p.drift * dt * (0.24 + state.scene2Weight * 1.3);
      p.twinkle += dt * 0.0013;
      if (p.y < -0.04) p.y = 1.05;

      const alpha = 0.05 + Math.sin(p.twinkle) * 0.04 + state.transitionWeight * 0.08;
      const px = p.x * width + Math.sin(p.twinkle * 0.5) * 8 * p.depth;
      const py = p.y * height;

      this.ctx.beginPath();
      this.ctx.arc(px, py, p.size * (0.75 + state.scene2Weight * 0.65), 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(152, 246, 252, ${Math.max(0.035, alpha)})`;
      this.ctx.fill();
    }
  }

  destroy() {
    window.removeEventListener('resize', this.onResize);
    this.canvas.remove();
  }
}

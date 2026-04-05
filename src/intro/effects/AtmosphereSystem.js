import { introConfig } from '../config/introConfig.js';

export class AtmosphereSystem {
  constructor(root) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'intro-layer particles';
    this.ctx = this.canvas.getContext('2d');
    this.particles = Array.from({ length: introConfig.mood.particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.8 + 0.5,
      drift: Math.random() * 0.03 + 0.005,
      twinkle: Math.random() * Math.PI * 2,
      depth: Math.random() * 0.8 + 0.2,
    }));
    root.appendChild(this.canvas);
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  update(dt, state) {
    const { width, height } = this.canvas;
    this.ctx.clearRect(0, 0, width, height);

    for (const p of this.particles) {
      p.y -= p.drift * dt * (0.25 + state.scene2Weight * 1.2);
      p.twinkle += dt * 0.0013;
      if (p.y < -0.03) p.y = 1.03;

      const alpha = 0.08 + Math.sin(p.twinkle) * 0.05 + state.transitionWeight * 0.08;
      const px = p.x * width + Math.sin(p.twinkle * 0.5) * 7 * p.depth;
      const py = p.y * height;

      this.ctx.beginPath();
      this.ctx.arc(px, py, p.size * (0.8 + state.scene2Weight * 0.6), 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(132, 243, 242, ${Math.max(0.04, alpha)})`;
      this.ctx.fill();
    }
  }
}

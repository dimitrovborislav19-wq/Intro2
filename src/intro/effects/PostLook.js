import { introConfig } from '../config/introConfig.js';

export class PostLook {
  constructor(root) {
    this.glow = document.createElement('div');
    this.glow.className = 'post-glow';
    this.vignette = document.createElement('div');
    this.vignette.className = 'vignette';

    root.append(this.glow, this.vignette);
  }

  update(state) {
    const glow = introConfig.mood.baseGlow + state.transitionWeight * introConfig.mood.transitionGlowBoost;
    this.glow.style.opacity = glow.toFixed(3);
    this.glow.style.transform = `scale(${1 + state.transitionWeight * 0.03 + state.scene2Weight * 0.015})`;
    this.vignette.style.opacity = `${0.57 - state.transitionWeight * 0.14 + state.scene2Weight * 0.1}`;
  }
}

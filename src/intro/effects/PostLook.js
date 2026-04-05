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
    this.vignette.style.opacity = `${0.54 - state.transitionWeight * 0.12 + state.scene2Weight * 0.08}`;
  }
}

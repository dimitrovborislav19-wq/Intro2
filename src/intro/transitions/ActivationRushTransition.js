import { introConfig, lerp, smoothstep } from '../config/introConfig.js';

export class ActivationRushTransition {
  constructor(layer) {
    this.layer = layer;
    this.layer.classList.add('activation-transition');

    this.pulse = document.createElement('div');
    this.pulse.className = 'activation-pulse';
    this.layer.appendChild(this.pulse);
  }

  update(state) {
    const p = smoothstep(0.0, 1.0, state.transitionProgress);
    const rush = p * p;

    this.layer.style.transform = `translateZ(0) scale(${lerp(1, 1.032, rush)}) translateY(${lerp(0, -1.7, rush)}vmin)`;
    this.layer.style.filter = `blur(${rush * introConfig.mood.transitionBlurMax}vmin) brightness(${lerp(1, 1.3, rush)})`;
    this.layer.style.opacity = `${1 - rush * 0.13}`;

    this.pulse.style.opacity = `${state.transitionWeight * 0.85}`;
    this.pulse.style.transform = `translate(-50%, -50%) scale(${lerp(0.45, 2.2, p)})`;
    this.pulse.style.boxShadow = `0 0 ${lerp(0, introConfig.mood.cameraPushPx, p)}px rgba(99, 245, 255, ${0.08 + rush * 0.25})`;
  }
}

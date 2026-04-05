import { introConfig, smoothstep } from '../config/introConfig.js';

export class ActivationRushTransition {
  constructor(layer) {
    this.layer = layer;
    this.layer.classList.add('activation-transition');
  }

  update(state) {
    const transitionProgress = smoothstep(
      introConfig.scene1End,
      introConfig.transitionEnd,
      state.seconds,
    );

    const rush = transitionProgress * transitionProgress;
    const zPush = rush * introConfig.mood.cameraPushPx;

    this.layer.style.transform = `translateZ(0) scale(${1 + rush * 0.03}) translateY(${-rush * 1.5}vmin)`;
    this.layer.style.filter = `blur(${rush * 0.14}vmin) brightness(${1 + rush * 0.28})`;
    this.layer.style.opacity = `${1 - rush * 0.12}`;

    this.layer.style.setProperty('--activation-pulse', `${transitionProgress}`);
    this.layer.style.boxShadow = `inset 0 0 ${zPush * 0.14}px rgba(99, 245, 255, ${rush * 0.17})`;
  }
}

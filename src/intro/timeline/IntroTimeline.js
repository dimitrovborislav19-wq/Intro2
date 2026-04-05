import { introConfig, clamp01 } from '../config/introConfig.js';

export class IntroTimeline {
  getState(elapsedSeconds) {
    const t = clamp01(elapsedSeconds / introConfig.duration);
    const seconds = t * introConfig.duration;

    const scene1Weight = clamp01((introConfig.scene1End - seconds) / 0.7);
    const transitionWeight = clamp01(1 - Math.abs((seconds - 2.8) / 0.7));
    const scene2Weight = clamp01((seconds - introConfig.transitionEnd) / 0.8);

    return {
      normalizedTime: t,
      seconds,
      scene1Weight,
      transitionWeight,
      scene2Weight,
      phase:
        seconds < introConfig.scene1End
          ? 'scene1'
          : seconds < introConfig.transitionEnd
            ? 'transition'
            : 'scene2',
    };
  }
}

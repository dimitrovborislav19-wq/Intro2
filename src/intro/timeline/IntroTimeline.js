import { introConfig, clamp01, smoothstep } from '../config/introConfig.js';

export class IntroTimeline {
  getState(elapsedSeconds) {
    const t = clamp01(elapsedSeconds / introConfig.duration);
    const seconds = t * introConfig.duration;
    const { timings } = introConfig;

    const scene1Weight = 1 - smoothstep(timings.transitionStart - 0.35, timings.transitionStart + 0.45, seconds);
    const transitionWeight = smoothstep(timings.transitionStart, timings.transitionStart + 0.35, seconds)
      * (1 - smoothstep(timings.transitionEnd - 0.32, timings.transitionEnd, seconds));
    const scene2Weight = smoothstep(timings.scene2Start - 0.25, timings.scene2Start + 0.7, seconds);

    return {
      normalizedTime: t,
      seconds,
      scene1Weight: clamp01(scene1Weight),
      transitionWeight: clamp01(transitionWeight),
      scene2Weight: clamp01(scene2Weight),
      scene1Progress: clamp01((seconds - timings.scene1Start) / (timings.scene1End - timings.scene1Start)),
      transitionProgress: clamp01(
        (seconds - timings.transitionStart) / (timings.transitionEnd - timings.transitionStart),
      ),
      scene2Progress: clamp01((seconds - timings.scene2Start) / (timings.scene2End - timings.scene2Start)),
      phase:
        seconds < timings.scene1End
          ? 'scene1'
          : seconds < timings.transitionEnd
            ? 'transition'
            : 'scene2',
    };
  }
}

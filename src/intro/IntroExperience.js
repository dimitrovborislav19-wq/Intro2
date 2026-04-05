import { IntroTimeline } from './timeline/IntroTimeline.js';
import { DormantCoreScene } from './scenes/DormantCoreScene.js';
import { ActivationRushTransition } from './transitions/ActivationRushTransition.js';
import { ConstructionMainScene } from './scenes/ConstructionMainScene.js';
import { AtmosphereSystem } from './effects/AtmosphereSystem.js';
import { PostLook } from './effects/PostLook.js';
import { introConfig } from './config/introConfig.js';

export class IntroExperience {
  constructor(container) {
    this.container = container;
    this.root = document.createElement('div');
    this.root.className = 'intro-root';

    this.mainLayer = document.createElement('div');
    this.mainLayer.className = 'intro-layer';

    this.fog = document.createElement('div');
    this.fog.className = 'fog-overlay';

    this.root.append(this.mainLayer, this.fog);
    this.container.appendChild(this.root);

    this.timeline = new IntroTimeline();
    this.scene1 = new DormantCoreScene(this.mainLayer);
    this.scene2 = new ConstructionMainScene(this.mainLayer);
    this.transition = new ActivationRushTransition(this.mainLayer);
    this.atmosphere = new AtmosphereSystem(this.root);
    this.postLook = new PostLook(this.root);

    this.startTime = 0;
    this.lastTime = 0;
    this.rafId = null;

    this.tick = this.tick.bind(this);
  }

  start() {
    this.startTime = performance.now();
    this.lastTime = this.startTime;
    this.rafId = requestAnimationFrame(this.tick);
  }

  tick(now) {
    const elapsedMs = now - this.startTime;
    const elapsed = (elapsedMs / 1000) % introConfig.duration;
    const dt = now - this.lastTime;
    this.lastTime = now;

    const state = this.timeline.getState(elapsed);

    this.scene1.update(state);
    this.transition.update(state);
    this.scene2.update(state);
    this.atmosphere.update(dt, state);
    this.postLook.update(state);

    this.fog.style.opacity = `${0.3 + state.transitionWeight * 0.26 + state.scene2Weight * 0.12}`;

    this.rafId = requestAnimationFrame(this.tick);
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    this.atmosphere.destroy();
    this.root.remove();
  }
}

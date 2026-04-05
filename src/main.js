import { IntroExperience } from './intro/IntroExperience.js';

const container = document.getElementById('app');
if (!container) {
  throw new Error('Missing #app container.');
}

const intro = new IntroExperience(container);
intro.start();

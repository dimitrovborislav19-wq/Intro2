import "./style.css";
import * as THREE from "three";
import { createCamera } from "./core/camera.js";
import { createRenderer } from "./core/renderer.js";
import { createPostProcessing } from "./effects/postProcessing.js";
import { createJarvisScene } from "./scenes/jarvisScene.js";
import { createHud } from "./ui/hud.js";

const renderer = createRenderer();
document.body.appendChild(renderer.domElement);

const camera = createCamera();
const { scene, update: updateScene } = createJarvisScene();
const { composer, onResize, update: updateEffects } = createPostProcessing(renderer, scene, camera);
createHud();

const clock = new THREE.Clock();

function handleResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  onResize(width, height);
}

window.addEventListener("resize", handleResize);

function animate() {
  const elapsedTime = clock.getElapsedTime();

  updateScene(elapsedTime);
  updateEffects(elapsedTime);
  composer.render();

  requestAnimationFrame(animate);
}

animate();

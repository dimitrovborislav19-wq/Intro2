import * as THREE from "three";

function createSegmentedArcRing({
  radius,
  innerWidth,
  segmentCount,
  activeSegments,
  color,
  emissive,
  emissiveIntensity,
  z = 0,
  randomSeed = 0
}) {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity,
    metalness: 0.5,
    roughness: 0.32,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide
  });

  const angleStep = (Math.PI * 2) / segmentCount;
  for (let i = 0; i < segmentCount; i += 1) {
    const normalized = (Math.sin(i * 17.23 + randomSeed) + 1) * 0.5;
    if (normalized > activeSegments) {
      continue;
    }

    const inset = 0.1 + normalized * 0.22;
    const arcLength = angleStep * (0.45 + normalized * 0.25);
    const start = i * angleStep + inset;

    const geometry = new THREE.RingGeometry(radius - innerWidth, radius, 64, 1, start, arcLength);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = z;
    group.add(mesh);
  }

  return group;
}

function createTickRing() {
  const group = new THREE.Group();
  const tickMaterial = new THREE.MeshStandardMaterial({
    color: 0x9fe7ff,
    emissive: 0x2ba0c9,
    emissiveIntensity: 0.38,
    metalness: 0.4,
    roughness: 0.34
  });

  for (let i = 0; i < 120; i += 1) {
    const major = i % 10 === 0;
    const medium = i % 5 === 0;
    const width = major ? 0.05 : medium ? 0.032 : 0.018;
    const height = major ? 0.24 : medium ? 0.15 : 0.09;
    const depth = major ? 0.03 : 0.02;

    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, tickMaterial);
    const angle = (i / 120) * Math.PI * 2;
    const radialOffset = major ? 2.03 : medium ? 2.0 : 1.97;
    mesh.position.set(Math.cos(angle) * radialOffset, Math.sin(angle) * radialOffset, major ? 0.03 : 0.015);
    mesh.rotation.z = angle;
    group.add(mesh);
  }

  return group;
}

function createParticleField(count = 280) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.6 + Math.pow(Math.random(), 0.8) * 4.8;
    const ySpread = 0.45 + Math.random() * 2.8;
    const idx = i * 3;

    positions[idx] = Math.cos(angle) * radius;
    positions[idx + 1] = (Math.random() - 0.5) * ySpread;
    positions[idx + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 1.6;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x87d6ff,
    size: 0.022,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  return new THREE.Points(geometry, material);
}

function createAtmosphericClouds() {
  const group = new THREE.Group();

  const cloudMaterial = new THREE.MeshBasicMaterial({
    color: 0x17344f,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  for (let i = 0; i < 10; i += 1) {
    const radius = 3.4 + i * 0.55;
    const torus = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.06 + i * 0.01, 12, 120), cloudMaterial.clone());
    torus.rotation.x = Math.PI * 0.5;
    torus.rotation.z = i * 0.37;
    torus.position.z = -2.6 - i * 0.3;
    torus.material.opacity = Math.max(0.06, 0.22 - i * 0.015);
    group.add(torus);
  }

  return group;
}

export function createJarvisScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x010409);
  scene.fog = new THREE.FogExp2(0x010409, 0.082);

  const ambient = new THREE.AmbientLight(0x75a9ff, 0.2);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0x9ad8ff, 1.3);
  keyLight.position.set(1.8, 2.7, 3.6);
  scene.add(keyLight);

  const coolBackLight = new THREE.PointLight(0x2f95ff, 1.5, 14, 2);
  coolBackLight.position.set(-1.8, 0.8, -3.8);
  scene.add(coolBackLight);

  const reactorLight = new THREE.PointLight(0xff805d, 2.3, 11, 2);
  reactorLight.position.set(0, 0, 0.9);
  scene.add(reactorLight);

  const mainRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.08, 0.068, 32, 260),
    new THREE.MeshStandardMaterial({
      color: 0x95e9ff,
      emissive: 0x23a8d8,
      emissiveIntensity: 0.78,
      metalness: 0.55,
      roughness: 0.27
    })
  );

  const midRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.04, 24, 220),
    new THREE.MeshStandardMaterial({
      color: 0x7bcce8,
      emissive: 0x15779f,
      emissiveIntensity: 0.36,
      metalness: 0.48,
      roughness: 0.38,
      transparent: true,
      opacity: 0.86
    })
  );
  midRing.position.z = -0.05;

  const outerGuideRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.98, 0.018, 20, 240),
    new THREE.MeshStandardMaterial({
      color: 0x75c6e2,
      emissive: 0x0f4b6f,
      emissiveIntensity: 0.32,
      metalness: 0.45,
      roughness: 0.45,
      transparent: true,
      opacity: 0.7
    })
  );
  outerGuideRing.position.z = -0.12;

  const arcRingFront = createSegmentedArcRing({
    radius: 1.74,
    innerWidth: 0.06,
    segmentCount: 24,
    activeSegments: 0.66,
    color: 0x8fe3ff,
    emissive: 0x1f8db8,
    emissiveIntensity: 0.56,
    z: 0.05,
    randomSeed: 0.24
  });

  const arcRingBack = createSegmentedArcRing({
    radius: 2.22,
    innerWidth: 0.045,
    segmentCount: 32,
    activeSegments: 0.52,
    color: 0x61b5d4,
    emissive: 0x0f557a,
    emissiveIntensity: 0.32,
    z: -0.2,
    randomSeed: 1.44
  });

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.37, 72, 72),
    new THREE.MeshStandardMaterial({
      color: 0xffaf88,
      emissive: 0xff613f,
      emissiveIntensity: 1.2,
      metalness: 0.12,
      roughness: 0.28
    })
  );

  const irisShell = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 64, 64),
    new THREE.MeshPhysicalMaterial({
      color: 0x6ec6eb,
      transparent: true,
      opacity: 0.12,
      transmission: 0.96,
      thickness: 0.9,
      roughness: 0.1,
      metalness: 0.06
    })
  );

  const irisRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.02, 18, 120),
    new THREE.MeshStandardMaterial({
      color: 0xb9eeff,
      emissive: 0x33a0ca,
      emissiveIntensity: 0.72,
      metalness: 0.38,
      roughness: 0.24
    })
  );

  const coreGlow = new THREE.Mesh(
    new THREE.CircleGeometry(0.9, 80),
    new THREE.MeshBasicMaterial({
      color: 0xff8d6b,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  coreGlow.position.z = -0.08;

  const tickRing = createTickRing();
  const particles = createParticleField();
  const atmosphericClouds = createAtmosphericClouds();

  scene.add(mainRing, midRing, outerGuideRing, arcRingFront, arcRingBack, core, irisShell, irisRing, coreGlow, tickRing, particles, atmosphericClouds);

  return {
    scene,
    update(elapsedTime) {
      mainRing.rotation.z = elapsedTime * 0.27;
      mainRing.rotation.x = Math.sin(elapsedTime * 0.22) * 0.04;

      midRing.rotation.z = -elapsedTime * 0.19;
      midRing.rotation.y = Math.sin(elapsedTime * 0.17) * 0.08;

      outerGuideRing.rotation.z = elapsedTime * 0.07;

      arcRingFront.rotation.z = elapsedTime * 0.15;
      arcRingBack.rotation.z = -elapsedTime * 0.09;
      arcRingBack.rotation.x = Math.sin(elapsedTime * 0.11) * 0.03;

      tickRing.rotation.z = -elapsedTime * 0.14;
      tickRing.rotation.x = Math.sin(elapsedTime * 0.16) * 0.04;

      irisShell.rotation.y = elapsedTime * 0.1;
      irisRing.rotation.z = -elapsedTime * 0.32;

      const reactorPulse = 1 + Math.sin(elapsedTime * 2.1) * 0.045;
      const secondaryPulse = 1 + Math.sin(elapsedTime * 1.4 + 1.8) * 0.028;
      core.scale.setScalar(reactorPulse);
      irisShell.scale.setScalar(secondaryPulse);
      coreGlow.scale.setScalar(1 + Math.sin(elapsedTime * 1.2) * 0.06);
      coreGlow.material.opacity = 0.14 + Math.sin(elapsedTime * 2.6) * 0.035;

      reactorLight.intensity = 2.05 + Math.sin(elapsedTime * 2.4) * 0.32;
      coolBackLight.intensity = 1.2 + Math.sin(elapsedTime * 0.8 + 1.1) * 0.15;

      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.x = Math.sin(elapsedTime * 0.09) * 0.08;

      atmosphericClouds.rotation.z = elapsedTime * 0.018;
      atmosphericClouds.position.y = Math.sin(elapsedTime * 0.12) * 0.08;
    }
  };
}

export const CinematicCompositeShader = {
  uniforms: {
    tDiffuse: { value: null },
    vignetteStrength: { value: 0.42 },
    contrast: { value: 1.06 },
    grainAmount: { value: 0.018 },
    time: { value: 0 }
  },
  vertexShader: `
    varying vec2 vUv;

    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float vignetteStrength;
    uniform float contrast;
    uniform float grainAmount;
    uniform float time;

    float random(vec2 uv) {
      return fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);

      vec2 centered = vUv - 0.5;
      float vignette = smoothstep(0.92, 0.18, dot(centered, centered));

      float grain = (random(vUv + time * 0.04) - 0.5) * grainAmount;
      vec3 color = ((base.rgb - 0.5) * contrast + 0.5) + grain;
      color *= mix(1.0 - vignetteStrength, 1.0, vignette);

      gl_FragColor = vec4(color, base.a);
    }
  `
};

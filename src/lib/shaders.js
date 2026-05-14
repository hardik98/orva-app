export const vertexShader = `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;

  attribute vec3 pos1;
  attribute vec3 pos2;
  attribute vec3 pos3;
  attribute vec3 aColor;
  attribute float aIsInnerDNA;

  varying vec3 vColor;
  varying float vIsInnerDNA;

  void main() {
    vColor = aColor;
    vIsInnerDNA = aIsInnerDNA;

    float angle0 = uTime * 0.2;
    float c0 = cos(angle0);
    float s0 = sin(angle0);
    mat2 rot0 = mat2(c0, -s0, s0, c0);

    vec3 p0 = position;
    p0.xz = rot0 * p0.xz;

    vec3 p1 = pos1;
    p1.xz = rot0 * p1.xz;

    vec3 p2 = pos2;
    vec3 p3 = pos3;

    if (aIsInnerDNA > 0.5) {
      float angleInner = uTime * 0.6;
      float ci = cos(angleInner);
      float si = sin(angleInner);
      mat2 rotInner = mat2(ci, -si, si, ci);
      p2.xz = rotInner * p2.xz;
      p3.xz = rotInner * p3.xz;
    }

    vec3 targetPos = p0;
    if (uProgress < 1.0) {
      targetPos = mix(p0, p1, uProgress);
    } else if (uProgress < 2.0) {
      targetPos = mix(p1, p2, uProgress - 1.0);
    } else {
      targetPos = mix(p2, p3, uProgress - 2.0);
    }

    float wobble = smoothstep(2.0, 1.0, uProgress);
    targetPos.y += sin(uTime * 2.0 + targetPos.x * 0.5) * 0.2 * wobble;
    targetPos.x += cos(uTime * 2.0 + targetPos.y * 0.5) * 0.2 * wobble;

    vec4 mvPosition = modelViewMatrix * vec4(targetPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeMod = mix(1.0, 0.7, smoothstep(1.0, 3.0, uProgress));
    gl_PointSize = (uSize * sizeMod) * (20.0 / -mvPosition.z);
  }
`;

export const fragmentShader = `
  uniform vec3 uColorHuman;
  uniform float uProgress;

  varying vec3 vColor;
  varying float vIsInnerDNA;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float alpha = (0.5 - dist) * 2.5;
    vec3 finalColor = vColor;

    if (uProgress > 2.0) {
      float t = clamp(uProgress - 2.0, 0.0, 1.0);
      if (vIsInnerDNA < 0.5) {
        finalColor = mix(vColor, uColorHuman, t);
        alpha *= mix(1.0, 0.20, t);
      } else {
        finalColor = mix(vColor, vec3(1.0, 0.8, 0.85), t);
        alpha *= mix(1.0, 1.2, t);
      }
    }

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

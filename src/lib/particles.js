import { PARTICLE_COUNT, HELIX_RADIUS, PAN_MAX, RUNG_COUNT, HELIX_STRAND_PHASE } from './config';

function randomInEllipsoid(rx, ry, rz, cx, cy, cz, surfaceOnly = false) {
  const theta = Math.random() * 2 * Math.PI;
  const phi   = Math.acos(2 * Math.random() - 1);
  const r     = surfaceOnly ? Math.pow(Math.random(), 0.2) : Math.cbrt(Math.random());

  return {
    x: cx + rx * r * Math.sin(phi) * Math.cos(theta),
    y: cy + ry * r * Math.sin(phi) * Math.sin(theta),
    z: cz + rz * r * Math.cos(phi),
  };
}

function getSpinePoint(centerY) {
  const rY    = (Math.random() - 0.5) * 14 + 1;
  const angle = (rY / 2.5) * Math.PI * 2;
  const radius = 0.85;
  const spread = () => (Math.random() - 0.5) * 0.15;

  if (Math.random() > 0.4) {
    const phase = Math.random() > 0.5 ? 0 : HELIX_STRAND_PHASE;
    return {
      x: Math.cos(angle + phase) * radius + spread(),
      y: centerY + rY + spread(),
      z: Math.sin(angle + phase) * radius + spread(),
    };
  }

  const t  = Math.random();
  const x1 = Math.cos(angle) * radius;
  const z1 = Math.sin(angle) * radius;
  const x2 = Math.cos(angle + HELIX_STRAND_PHASE) * radius;
  const z2 = Math.sin(angle + HELIX_STRAND_PHASE) * radius;

  return {
    x: x1 + (x2 - x1) * t + spread(),
    y: centerY + rY + spread(),
    z: z1 + (z2 - z1) * t + spread(),
  };
}

function getBodyPoint(centerY, loose) {
  const bType   = Math.random();
  const scatter = loose ? 4 : 0;
  let p;

  if (bType < 0.08) {
    p = randomInEllipsoid(1.2, 1.5, 1.3, 0, centerY + 8.5, 0, !loose);
  } else if (bType < 0.45) {
    const yVal       = (Math.random() - 0.5) * 8 + 3;
    const widthScale = yVal > 4
      ? 1.4 + (yVal - 4) * 0.3
      : yVal < 2 ? 1 - (2 - yVal) * 0.15 : 1;
    p = randomInEllipsoid(2.5 * widthScale, 0.8, 1.3, 0, centerY + yVal, 0, !loose);
  } else if (bType < 0.65) {
    const sign   = Math.random() > 0.5 ? -1 : 1;
    const t      = Math.random();
    const thick  = (1 - t * 0.4) * 0.9;
    const offset = randomInEllipsoid(thick, thick, thick, 0, 0, 0, !loose);
    p = {
      x: sign * 3.2 + (sign * 7 - sign * 3.2) * t + offset.x,
      y: centerY + 6 + (-1 - 6) * t + offset.y,
      z: offset.z,
    };
  } else {
    const sign   = Math.random() > 0.5 ? -1 : 1;
    const t      = Math.random();
    const thick  = (1 - t * 0.3) * 1.1;
    const offset = randomInEllipsoid(thick, thick, thick, 0, 0, 0, !loose);
    p = {
      x: sign * 1.4 + (sign * 2.5 - sign * 1.4) * t + offset.x,
      y: centerY - 0.5 + (-12 + 0.5) * t + offset.y,
      z: offset.z,
    };
  }

  if (loose) {
    p.x += (Math.random() - 0.5) * scatter;
    p.y += (Math.random() - 0.5) * scatter;
    p.z += (Math.random() - 0.5) * scatter;
  }

  return p;
}

export function generateParticles() {
  const helixPos       = new Float32Array(PARTICLE_COUNT * 3);
  const scatterPos     = new Float32Array(PARTICLE_COUNT * 3);
  const looseHumanPos  = new Float32Array(PARTICLE_COUNT * 3);
  const humanPos       = new Float32Array(PARTICLE_COUNT * 3);
  const colors         = new Float32Array(PARTICLE_COUNT * 3);
  const isSpine        = new Float32Array(PARTICLE_COUNT);

  const centerY = -PAN_MAX;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3        = i * 3;
    const isStrand  = Math.random() > 0.4;
    const yPos      = 80 - Math.random() * 320;
    const angle     = (yPos / 15) * Math.PI * 2;

    if (isStrand) {
      const phase  = Math.random() > 0.5 ? 0 : HELIX_STRAND_PHASE;
      const spread = (Math.random() - 0.5) * 0.5;
      helixPos[i3]     = Math.cos(angle + phase) * HELIX_RADIUS + spread;
      helixPos[i3 + 1] = yPos + spread;
      helixPos[i3 + 2] = Math.sin(angle + phase) * HELIX_RADIUS + spread;
    } else {
      const rungIdx = Math.floor(Math.random() * RUNG_COUNT);
      const rY      = 80 - rungIdx * (320 / RUNG_COUNT);
      const rAngle  = (rY / 15) * Math.PI * 2;
      const x1      = Math.cos(rAngle) * HELIX_RADIUS;
      const z1      = Math.sin(rAngle) * HELIX_RADIUS;
      const x2      = Math.cos(rAngle + HELIX_STRAND_PHASE) * HELIX_RADIUS;
      const z2      = Math.sin(rAngle + HELIX_STRAND_PHASE) * HELIX_RADIUS;
      const t       = Math.random();
      const spread  = (Math.random() - 0.5) * 0.12;
      helixPos[i3]     = x1 + (x2 - x1) * t + spread;
      helixPos[i3 + 1] = rY + spread;
      helixPos[i3 + 2] = z1 + (z2 - z1) * t + spread;
    }

    colors[i3] = 0.92; colors[i3 + 1] = 0.58; colors[i3 + 2] = 0.60;

    scatterPos[i3]     = (Math.random() - 0.5) * 40;
    scatterPos[i3 + 1] = centerY + (Math.random() - 0.5) * 40;
    scatterPos[i3 + 2] = (Math.random() - 0.5) * 40;

    const spine   = i < PARTICLE_COUNT * 0.15;
    isSpine[i]    = spine ? 1 : 0;

    const pt2 = spine ? getSpinePoint(centerY) : getBodyPoint(centerY, true);
    const pt3 = spine ? getSpinePoint(centerY) : getBodyPoint(centerY, false);

    looseHumanPos[i3]     = pt2.x; looseHumanPos[i3 + 1] = pt2.y; looseHumanPos[i3 + 2] = pt2.z;
    humanPos[i3]          = pt3.x; humanPos[i3 + 1]       = pt3.y; humanPos[i3 + 2]       = pt3.z;
  }

  return { helixPos, scatterPos, looseHumanPos, humanPos, colors, isSpine };
}

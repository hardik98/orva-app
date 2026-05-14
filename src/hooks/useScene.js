import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { generateParticles } from '../lib/particles';
import { vertexShader, fragmentShader } from '../lib/shaders';
import { PAN_MAX, MORPH_START_FRAC, PARTICLE_COUNT } from '../lib/config';

export function useScene(mountRef, scrollContainerRef) {
  const [stage, setStage] = useState(0);
  const targetMorphRef    = useRef(0);
  const stageRef          = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.fog   = new THREE.FogExp2(0x000000, 0.012);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 26);
    scene.add(camera);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const { helixPos, scatterPos, looseHumanPos, humanPos, colors, isSpine } = generateParticles();

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position',   new THREE.BufferAttribute(helixPos,      3));
    geometry.setAttribute('pos1',       new THREE.BufferAttribute(scatterPos,    3));
    geometry.setAttribute('pos2',       new THREE.BufferAttribute(looseHumanPos, 3));
    geometry.setAttribute('pos3',       new THREE.BufferAttribute(humanPos,      3));
    geometry.setAttribute('aColor',     new THREE.BufferAttribute(colors,        3));
    geometry.setAttribute('aIsInnerDNA',new THREE.BufferAttribute(isSpine,       1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uProgress:   { value: 0 },
        uTime:       { value: 0 },
        uColorHuman: { value: new THREE.Color('#eb8f94') },
        uSize:       { value: 5 * Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      blending:    THREE.AdditiveBlending,
      depthWrite:  false,
    });

    scene.add(new THREE.Points(geometry, material));

    const dustPositions = new Float32Array(1500 * 3);
    for (let i = 0; i < 1500; i++) {
      dustPositions[i * 3]     = (Math.random() - 0.5) * 60;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      dustPositions[i * 3 + 2] = -(Math.random() * 40 + 10);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.15, color: new THREE.Color('#eb8f94'),
      transparent: true, opacity: 0.25,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    camera.add(dust);

    const clock    = new THREE.Clock();
    let currentMorph  = 0;
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMorph += (targetMorphRef.current - currentMorph) * 0.05;
      material.uniforms.uProgress.value = currentMorph;
      material.uniforms.uTime.value     = t;
      dust.rotation.y                   = t * -0.05;

      renderer.render(scene, camera);
    };
    animate();

    const onScroll = (e) => {
      const { scrollTop, scrollHeight, clientHeight } = e.target;
      const frac = Math.max(0, Math.min(1, scrollTop / (scrollHeight - clientHeight)));

      camera.position.y = frac <= MORPH_START_FRAC
        ? -(frac / MORPH_START_FRAC) * PAN_MAX
        : -PAN_MAX;

      const morph = frac > MORPH_START_FRAC
        ? ((frac - MORPH_START_FRAC) / (1 - MORPH_START_FRAC)) * 3
        : 0;

      targetMorphRef.current = morph;

      const next = Math.min(3, Math.floor(morph));
      if (next !== stageRef.current) {
        stageRef.current = next;
        setStage(next);
      }
    };

    const scrollEl = scrollContainerRef.current;
    scrollEl?.addEventListener('scroll', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      scrollEl?.removeEventListener('scroll', onScroll);
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, []);

  return stage;
}

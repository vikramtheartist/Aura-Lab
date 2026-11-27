import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  /** Scroll progress across the steps section (0 to 1) */
  scrollProgressRef?: React.MutableRefObject<number>;
}

/**
 * Lightweight, off-screen-paused Three.js atmospheric particle layer.
 * Renders only sparse, weightless warm amber/champagne dust motes over
 * the authentic AuraLab artwork (no grey geometry or placeholder meshes).
 */
export const HeroScene3D: React.FC<HeroScene3DProps> = ({ scrollProgressRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Sparse, delicate warm champagne/amber dust motes concentrated around the cube & objects
    const particleCount = 96;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Cluster around the left-hand cube & orbital zone
      positions[i * 3] = -0.9 + (Math.random() - 0.5) * 5.8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
      scales[i] = 0.5 + Math.random() * 1.35;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uScroll;
        uniform vec2 uMouse;
        uniform float uPixelRatio;
        attribute float aScale;
        attribute float aPhase;
        varying float vAlpha;
        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.42 + aPhase) * 0.22 + (uScroll - 0.5) * -0.45 + uMouse.y * 0.25;
          pos.x += cos(uTime * 0.32 + aPhase * 1.2) * 0.18 + uMouse.x * 0.28;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aScale * 17.0 * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          vAlpha = 0.28 + 0.54 * (0.5 + 0.5 * sin(uTime * 1.1 + aPhase * 1.7));
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          float dist = distance(gl_PointCoord, vec2(0.5));
          if (dist > 0.5) discard;
          float glow = pow(1.0 - dist * 2.0, 2.5);
          gl_FragColor = vec4(1.0, 0.84, 0.54, glow * vAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause WebGL rendering completely when section is outside viewport
    let isVisible = false;
    let rafId = 0;

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = 0;
      if (!isVisible) return;
      rafId = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();
      const scrollP = scrollProgressRef ? scrollProgressRef.current : 0;

      currentMouse.lerp(targetMouse, 0.06);
      camera.position.x = currentMouse.x * 0.32;
      camera.position.y = currentMouse.y * 0.22;
      camera.lookAt(0, 0, 0);

      material.uniforms.uTime.value = t;
      material.uniforms.uScroll.value = scrollP;
      material.uniforms.uMouse.value.copy(currentMouse);
      points.rotation.y = t * 0.015 + scrollP * 0.22;

      renderer.render(scene, camera);
    };
    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return <div ref={containerRef} className="steps-scene-3d" aria-hidden="true" />;
};

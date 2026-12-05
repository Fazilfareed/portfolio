import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 10);

    // Soft circular particle sprite generated on an offscreen canvas
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.35, 'rgba(255,255,255,0.75)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(spriteCanvas);

    // 1. Floating Aurora Particle Field
    const particleCount = 1300;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#38bdf8'), // Sky
      new THREE.Color('#818cf8'), // Indigo
      new THREE.Color('#34d399'), // Emerald
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 32;
      positions[i3 + 1] = (Math.random() - 0.5) * 36;
      positions[i3 + 2] = (Math.random() - 0.5) * 24 - 2;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // 2. Sculptural Kinetic 3D Core (Hero + Scroll-Reactive)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(3.4, 0.3, 0);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerMesh);

    const innerGeo = new THREE.TorusKnotGeometry(1.1, 0.28, 96, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: '#818cf8',
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const ringGeo = new THREE.TorusGeometry(3.15, 0.015, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#34d399',
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 6;
    coreGroup.add(ringMesh);

    // Theme synchronization
    const syncTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        particlesMat.blending = THREE.AdditiveBlending;
        particlesMat.opacity = 0.72;
        outerMat.color.set('#38bdf8');
        outerMat.opacity = 0.22;
        innerMat.color.set('#818cf8');
        innerMat.opacity = 0.24;
        ringMat.color.set('#34d399');
        ringMat.opacity = 0.28;
      } else {
        particlesMat.blending = THREE.NormalBlending;
        particlesMat.opacity = 0.42;
        outerMat.color.set('#0284c7');
        outerMat.opacity = 0.16;
        innerMat.color.set('#4f46e5');
        innerMat.opacity = 0.16;
        ringMat.color.set('#059669');
        ringMat.opacity = 0.2;
      }
      particlesMat.needsUpdate = true;
    };
    syncTheme();

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Pointer & Scroll tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let targetScroll = 0;
    let currentScroll = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      // Adjust core position nicely on narrow screens
      if (window.innerWidth < 1024) {
        coreGroup.position.x = 0.8;
        coreGroup.scale.setScalar(0.75);
      } else {
        coreGroup.position.x = 3.4;
        coreGroup.scale.setScalar(1);
      }
    };
    handleResize();
    handleScroll();

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth interpolation
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      if (!prefersReducedMotion) {
        particles.rotation.y = elapsed * 0.03 + currentPointer.x * 0.12;
        particles.rotation.x = currentScroll * 0.65 + currentPointer.y * 0.08;

        outerMesh.rotation.x = elapsed * 0.14 + currentScroll * 2.2;
        outerMesh.rotation.y = elapsed * 0.2 + currentPointer.x * 0.4;

        innerMesh.rotation.x = -elapsed * 0.22 + currentPointer.y * 0.35;
        innerMesh.rotation.y = elapsed * 0.28 + currentScroll * 3.0;

        ringMesh.rotation.z = elapsed * 0.12 + currentScroll * 1.5;

        // Scroll-driven spatial journey for the 3D core & camera
        const baseX = window.innerWidth < 1024 ? 0.8 : 3.4;
        coreGroup.position.x = baseX - Math.sin(currentScroll * Math.PI) * 5.2;
        coreGroup.position.y = 0.3 - currentScroll * 2.2;
        coreGroup.position.z = -currentScroll * 5.0;

        camera.position.x = currentPointer.x * 0.45;
        camera.position.y = currentPointer.y * 0.3 - currentScroll * 2.4;
        camera.position.z = 10 - currentScroll * 2.8;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      particlesGeo.dispose();
      particlesMat.dispose();
      particleTexture.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

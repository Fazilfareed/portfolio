import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Architectural 3D Computational Wave-Mesh & CAD Cube Lattice.
 * Reacts smoothly to scroll depth and pointer tilt without space/astronomy motifs.
 */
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
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 2.2, 11);

    // 1. Dynamic 3D Computational Terrain / Wave Lattice
    const segX = 48;
    const segY = 36;
    const planeGeo = new THREE.PlaneGeometry(34, 26, segX, segY);
    planeGeo.rotateX(-Math.PI / 2.35);

    const basePositions = new Float32Array(
      planeGeo.attributes.position.array.length,
    );
    basePositions.set(planeGeo.attributes.position.array);

    const planeMat = new THREE.MeshBasicMaterial({
      color: '#10b981',
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const waveMesh = new THREE.Mesh(planeGeo, planeMat);
    waveMesh.position.set(0, -2.5, -3.5);
    scene.add(waveMesh);

    // 2. Crisp CAD Isometric Prism / Cube Lattice (EdgesGeometry)
    const latticeGroup = new THREE.Group();
    latticeGroup.position.set(3.8, 1.0, -1.0);
    scene.add(latticeGroup);

    const cubeSpecs = [
      { size: 2.4, color: '#10b981', opacity: 0.32, pos: [0, 0, 0] as const },
      { size: 1.55, color: '#14b8a6', opacity: 0.35, pos: [0, 0, 0] as const },
      { size: 0.85, color: '#f59e0b', opacity: 0.42, pos: [0, 0, 0] as const },
      { size: 0.65, color: '#10b981', opacity: 0.28, pos: [-2.4, 1.4, -1.2] as const },
      { size: 0.5, color: '#f59e0b', opacity: 0.28, pos: [2.3, -1.3, 0.8] as const },
    ];

    const edgeObjects: {
      line: THREE.LineSegments;
      geo: THREE.EdgesGeometry;
      mat: THREE.LineBasicMaterial;
      boxGeo: THREE.BoxGeometry;
      speed: number;
    }[] = [];

    cubeSpecs.forEach((spec, idx) => {
      const boxGeo = new THREE.BoxGeometry(spec.size, spec.size, spec.size);
      const geo = new THREE.EdgesGeometry(boxGeo);
      const mat = new THREE.LineBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
      });
      const line = new THREE.LineSegments(geo, mat);
      line.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      line.rotation.set(idx * 0.45, idx * 0.6, 0);
      latticeGroup.add(line);
      edgeObjects.push({
        line,
        geo,
        mat,
        boxGeo,
        speed: (idx % 2 === 0 ? 1 : -1) * (0.14 + idx * 0.04),
      });
    });

    // Theme synchronization
    const syncTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        planeMat.color.set('#10b981');
        planeMat.opacity = 0.14;
        edgeObjects.forEach((obj, i) => {
          obj.mat.color.set(i === 2 || i === 4 ? '#f59e0b' : '#10b981');
          obj.mat.opacity = i === 2 ? 0.42 : 0.28;
        });
      } else {
        planeMat.color.set('#059669');
        planeMat.opacity = 0.12;
        edgeObjects.forEach((obj, i) => {
          obj.mat.color.set(i === 2 || i === 4 ? '#d97706' : '#059669');
          obj.mat.opacity = i === 2 ? 0.34 : 0.22;
        });
      }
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

      if (window.innerWidth < 1024) {
        latticeGroup.position.x = 1.2;
        latticeGroup.scale.setScalar(0.75);
      } else {
        latticeGroup.position.x = 3.8;
        latticeGroup.scale.setScalar(1);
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

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      if (!prefersReducedMotion) {
        // Animate computational wave lattice vertices
        const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const waveAmp = 0.55 + currentScroll * 0.45;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const bz = basePositions[i + 2];
          arr[i + 1] =
            basePositions[i + 1] +
            Math.sin(bx * 0.38 + elapsed * 0.9 + currentScroll * 4) *
              Math.cos(bz * 0.35 + elapsed * 0.7) *
              waveAmp;
        }
        posAttr.needsUpdate = true;

        // Rotate isometric CAD cubes cleanly
        edgeObjects.forEach((obj) => {
          obj.line.rotation.x += obj.speed * 0.009;
          obj.line.rotation.y += obj.speed * 0.012;
        });

        const baseX = window.innerWidth < 1024 ? 1.2 : 3.8;
        latticeGroup.position.x = baseX - Math.sin(currentScroll * Math.PI) * 5.4;
        latticeGroup.position.y = 1.0 - currentScroll * 1.4;
        latticeGroup.rotation.y = currentPointer.x * 0.35 + currentScroll * 2.4;
        latticeGroup.rotation.x = currentPointer.y * 0.25 + currentScroll * 1.1;

        // Subtle camera glide
        camera.position.x = currentPointer.x * 0.5;
        camera.position.y = 2.2 + currentPointer.y * 0.35 - currentScroll * 1.2;
        camera.position.z = 11 - currentScroll * 2.2;
        camera.lookAt(0, -0.4, -1.5);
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

      planeGeo.dispose();
      planeMat.dispose();
      edgeObjects.forEach((obj) => {
        obj.boxGeo.dispose();
        obj.geo.dispose();
        obj.mat.dispose();
      });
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

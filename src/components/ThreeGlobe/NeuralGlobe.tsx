import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { AccentColor, ResolvedTheme } from '../../hooks/useTheme';

interface NeuralGlobeProps {
  theme: ResolvedTheme;
  accent: AccentColor;
}

export const NeuralGlobe: React.FC<NeuralGlobeProps> = ({ theme, accent }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return; // Graceful fallback if WebGL context is unavailable
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 4.6;

    const styles = getComputedStyle(document.documentElement);
    const primaryHex = styles.getPropertyValue('--accent').trim() || '#22D3EE';
    const secondaryHex = styles.getPropertyValue('--accent-2').trim() || '#3B82F6';

    const group = new THREE.Group();
    scene.add(group);

    // Outer wireframe geodesic sphere
    const wireGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(primaryHex),
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.18 : 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Particle constellation points
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.62 + (i % 5) * 0.04;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: new THREE.Color(secondaryHex),
      size: 0.045,
      transparent: true,
      opacity: theme === 'dark' ? 0.85 : 0.72,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    group.add(points);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(primaryHex),
      transparent: true,
      opacity: theme === 'dark' ? 0.28 : 0.25,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.6;
    ring.rotation.y = Math.PI / 6;
    group.add(ring);

    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    let rafId = 0;

    const animate = () => {
      if (!isVisible || !renderer) {
        rafId = 0;
        return;
      }
      group.rotation.y += 0.0024;
      group.rotation.x += (mouse.y * 0.5 - group.rotation.x) * 0.04;
      group.rotation.z += (mouse.x * 0.35 - group.rotation.z) * 0.04;
      ring.rotation.z -= 0.0015;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible && rafId === 0) {
            rafId = requestAnimationFrame(animate);
          } else if (!isVisible && rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(container);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      observer?.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
      wireGeo.dispose();
      wireMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer?.dispose();
    };
  }, [theme, accent]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
};

export default NeuralGlobe;

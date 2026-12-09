import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AccentColor, ResolvedTheme } from '../../hooks/useTheme';

interface HeroScene3DProps {
  theme: ResolvedTheme;
  accent: AccentColor;
  onFallback: () => void;
}

type QualityTier = 'lite' | 'full';

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      testCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ||
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl');
    if (!gl) return false;
    // Release probing context if extension available
    const loseCtx = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context');
    loseCtx?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function createAdditiveGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,255,255,0.62)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.14)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface ConstellationInnerProps {
  tier: QualityTier;
  theme: ResolvedTheme;
  accent: AccentColor;
  pointerParallax: boolean;
}

const ConstellationInner: React.FC<ConstellationInnerProps> = ({
  tier,
  theme,
  accent,
  pointerParallax,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const tempObject = useMemo(() => new THREE.Object3D(), []);

  const nodeCount = tier === 'lite' ? 42 : 96;
  const connectionDist = tier === 'lite' ? 2.45 : 2.15;

  // Deterministic neural constellation layout framed cleanly behind hero UI
  const { positions, nodeColors, edgePositions, edgeColors, glowTexture, sphereGeo, lineGeo, pointsGeo, nodeMat, lineMat, pointsMat } =
    useMemo(() => {
      const posArr: THREE.Vector3[] = [];
      const colArr: THREE.Color[] = [];

      const primaryHex =
        accent === 'violet'
          ? '#8B5CF6'
          : accent === 'blue'
          ? '#3B82F6'
          : accent === 'lime'
          ? '#B7F34A'
          : accent === 'mono'
          ? '#94A3B8'
          : '#22D3EE';
      const secondaryHex = accent === 'violet' ? '#22D3EE' : '#8B5CF6';

      const cPrimary = new THREE.Color(primaryHex);
      const cSecondary = new THREE.Color(secondaryHex);

      for (let i = 0; i < nodeCount; i++) {
        // Fibonacci spherical distribution stretched gently into wide cinematic constellation
        const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const radius = 3.1 + ((i * 7) % 11) * 0.24;
        const x = Math.sin(phi) * Math.cos(theta) * radius * 1.45;
        const y = Math.cos(phi) * radius * 0.92;
        const z = Math.sin(phi) * Math.sin(theta) * radius * 0.85;
        posArr.push(new THREE.Vector3(x, y, z));
        colArr.push(i % 3 === 0 ? cSecondary.clone() : cPrimary.clone());
      }

      // Build LineSegments geometry connecting close neural neighbors
      const lineVerts: number[] = [];
      const lineCols: number[] = [];
      for (let i = 0; i < nodeCount; i++) {
        let links = 0;
        for (let j = i + 1; j < nodeCount && links < (tier === 'lite' ? 3 : 4); j++) {
          const d = posArr[i].distanceTo(posArr[j]);
          if (d < connectionDist) {
            lineVerts.push(posArr[i].x, posArr[i].y, posArr[i].z);
            lineVerts.push(posArr[j].x, posArr[j].y, posArr[j].z);
            lineCols.push(colArr[i].r, colArr[i].g, colArr[i].b);
            lineCols.push(colArr[j].r, colArr[j].g, colArr[j].b);
            links++;
          }
        }
      }

      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
      lGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineCols, 3));

      // Sprite glow Points geometry overlapping nodes
      const pVerts = new Float32Array(nodeCount * 3);
      const pCols = new Float32Array(nodeCount * 3);
      for (let i = 0; i < nodeCount; i++) {
        pVerts[i * 3] = posArr[i].x;
        pVerts[i * 3 + 1] = posArr[i].y;
        pVerts[i * 3 + 2] = posArr[i].z;
        pCols[i * 3] = colArr[i].r;
        pCols[i * 3 + 1] = colArr[i].g;
        pCols[i * 3 + 2] = colArr[i].b;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pVerts, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));

      const gTex = createAdditiveGlowTexture();
      const sGeo = new THREE.SphereGeometry(tier === 'lite' ? 0.068 : 0.056, 8, 8);
      const nMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: theme === 'dark' ? 0.85 : 0.55,
      });
      const lMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.24 : 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pMat = new THREE.PointsMaterial({
        size: tier === 'lite' ? 0.65 : 0.78,
        map: gTex,
        vertexColors: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.68 : 0.4,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      return {
        positions: posArr,
        nodeColors: colArr,
        edgePositions: lineVerts,
        edgeColors: lineCols,
        glowTexture: gTex,
        sphereGeo: sGeo,
        lineGeo: lGeo,
        pointsGeo: pGeo,
        nodeMat: nMat,
        lineMat: lMat,
        pointsMat: pMat,
      };
    }, [nodeCount, tier, connectionDist, theme, accent]);

  // Populate initial InstancedMesh transforms & per-instance colors
  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    for (let i = 0; i < nodeCount; i++) {
      tempObject.position.copy(positions[i]);
      const scale = 0.75 + (i % 5) * 0.14;
      tempObject.scale.setScalar(scale);
      tempObject.updateMatrix();
      mesh.setMatrixAt(i, tempObject.matrix);
      mesh.setColorAt(i, nodeColors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [positions, nodeColors, nodeCount, tempObject]);

  // Pointer parallax listener (desktop full-tier only)
  useEffect(() => {
    if (!pointerParallax) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 0.42;
      pointerTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 0.28;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [pointerParallax]);

  // Strict GPU disposal on unmount / recreation
  useEffect(() => {
    return () => {
      sphereGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      glowTexture.dispose();
    };
  }, [sphereGeo, nodeMat, lineGeo, lineMat, pointsGeo, pointsMat, glowTexture]);

  useFrame((_, rawDelta) => {
    const grp = groupRef.current;
    if (!grp) return;
    const dt = Math.min(rawDelta, 0.05);
    grp.rotation.y += dt * (tier === 'lite' ? 0.045 : 0.065);
    grp.rotation.x += dt * 0.014;

    if (pointerParallax) {
      grp.position.x += (pointerTarget.current.x - grp.position.x) * Math.min(1, dt * 3.5);
      grp.position.y += (-pointerTarget.current.y - grp.position.y) * Math.min(1, dt * 3.5);
    }
  });

  // Keep lint calm about helper refs used during geometry construction
  void edgePositions;
  void edgeColors;

  return (
    <group ref={groupRef} position={[1.1, 0.15, 0]}>
      <instancedMesh ref={instancedRef} args={[sphereGeo, nodeMat, nodeCount]} />
      <lineSegments geometry={lineGeo} material={lineMat} />
      <points geometry={pointsGeo} material={pointsMat} />
    </group>
  );
};

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ theme, accent, onFallback }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tier, setTier] = useState<QualityTier>(() => {
    if (typeof window === 'undefined') return 'lite';
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const lowCores = (navigator.hardwareConcurrency || 4) <= 4;
    return isMobile || lowCores ? 'lite' : 'full';
  });
  const [isVisibleInViewport, setIsVisibleInViewport] = useState(true);
  const [isTabActive, setIsTabActive] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [contextReady, setContextReady] = useState<boolean>(() => detectWebGLSupport());

  // Fallback immediately if WebGL unsupported
  useEffect(() => {
    if (!contextReady) {
      onFallback();
    }
  }, [contextReady, onFallback]);

  // Short FPS probe (~380ms) to auto-downgrade 'full' tier on sluggish GPUs
  useEffect(() => {
    if (tier !== 'full') return;
    let raf = 0;
    let frames = 0;
    const start = performance.now();

    const probe = () => {
      frames++;
      const elapsed = performance.now() - start;
      if (elapsed >= 380) {
        const fps = (frames * 1000) / elapsed;
        if (fps < 36) {
          setTier('lite');
        }
        return;
      }
      raf = requestAnimationFrame(probe);
    };

    raf = requestAnimationFrame(probe);
    return () => cancelAnimationFrame(raf);
  }, [tier]);

  // Pause rendering when hero section is off-screen or browser tab hidden
  useEffect(() => {
    const onVisibility = () => {
      setIsTabActive(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);

    const heroEl = document.getElementById('home');
    if (!heroEl || !('IntersectionObserver' in window)) {
      return () => document.removeEventListener('visibilitychange', onVisibility);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        setIsVisibleInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    obs.observe(heroEl);

    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (!contextReady) {
    return null;
  }

  const fogHex = theme === 'dark' ? '#05070B' : '#F8FAFC';
  const active = isVisibleInViewport && isTabActive;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
      style={{ opacity: isVisibleInViewport ? 1 : 0 }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 0, isMobile ? 9.2 : 7.8], fov: 48, near: 0.1, far: 40 }}
        gl={{ antialias: tier === 'full', alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextReady(false);
            onFallback();
          };
          dom.addEventListener('webglcontextlost', handleLost, false);
        }}
      >
        <fogExp2 attach="fog" args={[fogHex, 0.048]} />
        <ConstellationInner
          tier={tier}
          theme={theme}
          accent={accent}
          pointerParallax={tier === 'full' && !isMobile}
        />
      </Canvas>
    </div>
  );
};

export default HeroScene3D;

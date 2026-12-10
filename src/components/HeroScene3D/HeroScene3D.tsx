import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { AccentColor, ResolvedTheme } from '../../hooks/useTheme';
import { CLUSTER_META, ClusterId, sceneRigState } from './sceneRigState';

interface HeroScene3DProps {
  theme: ResolvedTheme;
  accent: AccentColor;
  onFallback: () => void;
}

type QualityTier = 'lite' | 'full';

const CLUSTER_KEYS: ClusterId[] = ['ai', 'mobile', 'backend', 'database', 'frontend'];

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
  const { invalidate, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const currentMorphRef = useRef(0);
  const currentDimRef = useRef(0);
  const currentActiveRef = useRef<ClusterId | null>(null);
  const tempObject = useMemo(() => new THREE.Object3D(), []);
  const scratchVec = useMemo(() => new THREE.Vector3(), []);

  const nodeCount = tier === 'lite' ? 42 : 96;
  const connectionDist = tier === 'lite' ? 2.45 : 2.15;

  useEffect(() => {
    sceneRigState.invalidate = invalidate;
    sceneRigState.isLite = tier === 'lite';
    invalidate();
    return () => {
      if (sceneRigState.invalidate === invalidate) {
        sceneRigState.invalidate = null;
      }
    };
  }, [invalidate, tier]);

  // Precompute both Hero orbital layout & 5-Cluster orbit target positions
  const {
    heroPositions,
    clusterPositions,
    nodeClusterIds,
    baseColors,
    clusterColors,
    mutedColor,
    glowTexture,
    sphereGeo,
    lineGeo,
    pointsGeo,
    nodeMat,
    lineMat,
    pointsMat,
  } = useMemo(() => {
    const heroArr: THREE.Vector3[] = [];
    const clusterArr: THREE.Vector3[] = [];
    const cIds: ClusterId[] = [];
    const baseColArr: THREE.Color[] = [];
    const clusterColArr: THREE.Color[] = [];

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
    const mColor = new THREE.Color(theme === 'dark' ? '#334155' : '#94A3B8');

    for (let i = 0; i < nodeCount; i++) {
      // Hero Fibonacci wide constellation
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.1 + ((i * 7) % 11) * 0.24;
      heroArr.push(
        new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * radius * 1.45,
          Math.cos(phi) * radius * 0.92,
          Math.sin(phi) * Math.sin(theta) * radius * 0.85
        )
      );

      // 5-Cluster orbit assignment (AI / Mobile / Backend / Data / Frontend)
      const clusterId = CLUSTER_KEYS[i % CLUSTER_KEYS.length];
      cIds.push(clusterId);
      const meta = CLUSTER_META[clusterId];
      const localAngle = ((Math.floor(i / CLUSTER_KEYS.length) * 2.39996) % (Math.PI * 2));
      const subRadius = 0.45 + ((i * 5) % 7) * 0.11;
      clusterArr.push(
        new THREE.Vector3(
          meta.offset[0] + Math.cos(localAngle) * subRadius,
          meta.offset[1] + Math.sin(localAngle) * subRadius * 0.8,
          meta.offset[2] + Math.sin(localAngle * 1.7) * 0.45
        )
      );

      baseColArr.push(i % 3 === 0 ? cSecondary.clone() : cPrimary.clone());
      clusterColArr.push(new THREE.Color(meta.hex));
    }

    // Build LineSegments geometry connecting close hero neighbors
    const lineVerts: number[] = [];
    const lineCols: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      let links = 0;
      for (let j = i + 1; j < nodeCount && links < (tier === 'lite' ? 3 : 4); j++) {
        if (heroArr[i].distanceTo(heroArr[j]) < connectionDist) {
          lineVerts.push(heroArr[i].x, heroArr[i].y, heroArr[i].z);
          lineVerts.push(heroArr[j].x, heroArr[j].y, heroArr[j].z);
          lineCols.push(baseColArr[i].r, baseColArr[i].g, baseColArr[i].b);
          lineCols.push(baseColArr[j].r, baseColArr[j].g, baseColArr[j].b);
          links++;
        }
      }
    }

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    lGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineCols, 3));

    const pVerts = new Float32Array(nodeCount * 3);
    const pCols = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      pVerts[i * 3] = heroArr[i].x;
      pVerts[i * 3 + 1] = heroArr[i].y;
      pVerts[i * 3 + 2] = heroArr[i].z;
      pCols[i * 3] = baseColArr[i].r;
      pCols[i * 3 + 1] = baseColArr[i].g;
      pCols[i * 3 + 2] = baseColArr[i].b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pVerts, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCols, 3));

    const gTex = createAdditiveGlowTexture();
    const sGeo = new THREE.SphereGeometry(tier === 'lite' ? 0.068 : 0.056, 8, 8);
    const nMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: theme === 'dark' ? 0.84 : 0.52,
    });
    const lMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.24 : 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pMat = new THREE.PointsMaterial({
      size: tier === 'lite' ? 0.64 : 0.76,
      map: gTex,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.66 : 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return {
      heroPositions: heroArr,
      clusterPositions: clusterArr,
      nodeClusterIds: cIds,
      baseColors: baseColArr,
      clusterColors: clusterColArr,
      mutedColor: mColor,
      glowTexture: gTex,
      sphereGeo: sGeo,
      lineGeo: lGeo,
      pointsGeo: pGeo,
      nodeMat: nMat,
      lineMat: lMat,
      pointsMat: pMat,
    };
  }, [nodeCount, tier, connectionDist, theme, accent]);

  // Initialize InstancedMesh matrices & colors
  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    for (let i = 0; i < nodeCount; i++) {
      tempObject.position.copy(heroPositions[i]);
      tempObject.scale.setScalar(0.75 + (i % 5) * 0.14);
      tempObject.updateMatrix();
      mesh.setMatrixAt(i, tempObject.matrix);
      mesh.setColorAt(i, baseColors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    invalidate();
  }, [heroPositions, baseColors, nodeCount, tempObject, invalidate]);

  // Pointer parallax listener (desktop full-tier only, triggers demand invalidate)
  useEffect(() => {
    if (!pointerParallax) return;
    let lastStamp = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastStamp < 28) return;
      lastStamp = now;
      pointerTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointerTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 0.3;
      invalidate();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [pointerParallax, invalidate]);

  // Demand-driven gentle animation ticks (throttled ~48ms in bright sections, paused when hidden)
  useEffect(() => {
    const intervalMs = tier === 'lite' ? 140 : 48;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        invalidate();
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [tier, invalidate]);

  // GPU resource disposal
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
    const mesh = instancedRef.current;
    if (!grp || !mesh) return;

    const dt = Math.min(rawDelta, 0.05);
    const dim = sceneRigState.sectionDim;
    const speedFactor = 1 - dim * 0.65;

    // Slow gentle ambient rotation + ScrollTrigger yaw offset
    grp.rotation.y += dt * (tier === 'lite' ? 0.025 : 0.042) * speedFactor;
    const targetRotX = sceneRigState.rotYOffset * 0.18;
    grp.rotation.x += (targetRotX - grp.rotation.x) * Math.min(1, dt * 4);

    // Camera scrubbed smoothly via mutable sceneRigState
    const targetCamZ = sceneRigState.camZ;
    const targetCamX = pointerParallax
      ? sceneRigState.camX + pointerTarget.current.x * 0.65
      : sceneRigState.camX;
    const targetCamY = pointerParallax
      ? sceneRigState.camY - pointerTarget.current.y * 0.55
      : sceneRigState.camY;

    camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 5);
    camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 5);
    camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 5);
    camera.lookAt(0, 0, 0);

    // Dim scene opacity smoothly under dense content sections for >=4.5:1 contrast
    if (Math.abs(dim - currentDimRef.current) > 0.01) {
      currentDimRef.current = dim;
      const baseAlpha = theme === 'dark' ? 1 : 0.65;
      const scale = Math.max(0.28, 1 - dim * 0.62) * baseAlpha;
      nodeMat.opacity = 0.84 * scale;
      lineMat.opacity = 0.24 * scale;
      pointsMat.opacity = 0.66 * scale;
    }

    // Morph node geometry between Hero orbital field and 5-Cluster orbit (desktop full tier)
    const targetMorph = tier === 'lite' ? 0 : sceneRigState.morphFactor;
    const activeCluster = sceneRigState.activeCluster;
    const morphChanged = Math.abs(targetMorph - currentMorphRef.current) > 0.008;
    const clusterChanged = activeCluster !== currentActiveRef.current;

    if (morphChanged || clusterChanged) {
      currentMorphRef.current += (targetMorph - currentMorphRef.current) * Math.min(1, dt * 6.5);
      if (Math.abs(targetMorph - currentMorphRef.current) <= 0.008) {
        currentMorphRef.current = targetMorph;
      }
      currentActiveRef.current = activeCluster;

      const posAttr = pointsGeo.getAttribute('position') as THREE.BufferAttribute;
      const colAttr = pointsGeo.getAttribute('color') as THREE.BufferAttribute;

      for (let i = 0; i < nodeCount; i++) {
        scratchVec.lerpVectors(heroPositions[i], clusterPositions[i], currentMorphRef.current);
        tempObject.position.copy(scratchVec);

        const isClusterMatch = activeCluster !== null && nodeClusterIds[i] === activeCluster;
        const baseScale = 0.75 + (i % 5) * 0.14;
        tempObject.scale.setScalar(isClusterMatch ? baseScale * 1.48 : activeCluster ? baseScale * 0.78 : baseScale);
        tempObject.updateMatrix();
        mesh.setMatrixAt(i, tempObject.matrix);

        posAttr.setXYZ(i, scratchVec.x, scratchVec.y, scratchVec.z);

        const targetCol = isClusterMatch
          ? clusterColors[i]
          : activeCluster
          ? mutedColor
          : currentMorphRef.current > 0.45
          ? clusterColors[i]
          : baseColors[i];
        mesh.setColorAt(i, targetCol);
        colAttr.setXYZ(i, targetCol.r, targetCol.g, targetCol.b);
      }

      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      if (morphChanged) {
        invalidate();
      }
    }
  });

  return (
    <group ref={groupRef} position={tier === 'lite' ? [0.25, 0.15, 0] : [0.8, 0.1, 0]}>
      <instancedMesh ref={instancedRef} args={[sphereGeo, nodeMat, nodeCount]} />
      <lineSegments geometry={lineGeo} material={lineMat} />
      <points geometry={pointsGeo} material={pointsMat} />
    </group>
  );
};

interface SceneErrorBoundaryProps {
  onError: () => void;
  children: React.ReactNode;
}

class SceneErrorBoundary extends React.Component<
  SceneErrorBoundaryProps,
  { hasError: boolean }
> {
  constructor(props: SceneErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ theme, accent, onFallback }) => {
  const [tier, setTier] = useState<QualityTier>(() => {
    if (typeof window === 'undefined') return 'lite';
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const lowCores = (navigator.hardwareConcurrency || 4) <= 4;
    return isMobile || lowCores ? 'lite' : 'full';
  });
  const [contextReady, setContextReady] = useState<boolean>(() => detectWebGLSupport());

  useEffect(() => {
    if (!contextReady) onFallback();
  }, [contextReady, onFallback]);

  // Short 380ms FPS probe to auto-downgrade heavy GPU devices to 'lite' tier cleanly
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
        if (fps < 36) setTier('lite');
        return;
      }
      raf = requestAnimationFrame(probe);
    };

    raf = requestAnimationFrame(probe);
    return () => cancelAnimationFrame(raf);
  }, [tier]);

  if (!contextReady) {
    return null;
  }

  const fogHex = theme === 'dark' ? '#05070B' : '#F8FAFC';
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <SceneErrorBoundary onError={onFallback}>
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          frameloop="demand"
          camera={{ position: [0, 0, isMobile ? 9.2 : 7.8], fov: 48, near: 0.1, far: 40 }}
          gl={{ antialias: tier === 'full', alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl, invalidate }) => {
            sceneRigState.invalidate = invalidate;
            const dom = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextReady(false);
              onFallback();
            };
            dom.addEventListener('webglcontextlost', handleLost, false);
            if (gl.getContext().isContextLost()) {
              setContextReady(false);
              onFallback();
              return;
            }
            dom.setAttribute('data-webgl-ready', '1');
            invalidate();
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
    </SceneErrorBoundary>
  );
};

export default HeroScene3D;

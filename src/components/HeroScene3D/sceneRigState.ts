export type ClusterId = 'ai' | 'mobile' | 'backend' | 'database' | 'frontend';

export interface SceneRigState {
  scrollProgress: number;
  morphFactor: number;
  sectionDim: number;
  camX: number;
  camY: number;
  camZ: number;
  rotYOffset: number;
  activeCluster: ClusterId | null;
  isLite: boolean;
  invalidate: (() => void) | null;
}

export const CLUSTER_META: Record<
  ClusterId,
  { index: number; hex: string; offset: [number, number, number] }
> = {
  ai: { index: 0, hex: '#22D3EE', offset: [0, 2.05, 0.45] },
  mobile: { index: 1, hex: '#38BDF8', offset: [2.15, 0.72, -0.2] },
  backend: { index: 2, hex: '#34D399', offset: [1.4, -1.65, 0.35] },
  database: { index: 3, hex: '#818CF8', offset: [-1.4, -1.65, 0.2] },
  frontend: { index: 4, hex: '#8B5CF6', offset: [-2.15, 0.72, -0.25] },
};

export const sceneRigState: SceneRigState = {
  scrollProgress: 0,
  morphFactor: 0,
  sectionDim: 0,
  camX: 0,
  camY: 0,
  camZ: 7.8,
  rotYOffset: 0,
  activeCluster: null,
  isLite: false,
  invalidate: null,
};

import React, { useMemo, useState } from 'react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal, SplitTextReveal } from '../../components/Motion/MotionPrimitives';
import { CLUSTER_META, ClusterId, sceneRigState } from '../../components/HeroScene3D/sceneRigState';
import {
  Cpu,
  Smartphone,
  Server,
  Layout,
  Database,
  ArrowUpRight,
  Sparkles,
  Code2,
  ShieldCheck,
  Layers,
  Orbit,
} from 'lucide-react';

interface ExpertiseProps {
  motionLevel: MotionLevel;
  onSelectProject: (project: Project) => void;
  highlightedCluster?: ClusterId | null;
  onHighlightCluster?: (cluster: ClusterId | null, projectIds: string[]) => void;
  onNavigate?: (sectionId: string) => void;
}

interface TechNode {
  id: string;
  label: string;
  group: ClusterId;
  summary: string;
  connectedTo: string[];
  projectIds: string[];
}

interface DomainGroup {
  id: ClusterId;
  name: string;
  subtitle: string;
  angleDeg: number;
  icon: React.ReactNode;
}

const DOMAIN_GROUPS: DomainGroup[] = [
  { id: 'ai', name: 'AI / ML', subtitle: 'LLMs, RAG, Voice & Vision', angleDeg: -90, icon: <Cpu className="w-4 h-4" /> },
  { id: 'mobile', name: 'Mobile', subtitle: 'Flutter, Dart FFI & BLE', angleDeg: -18, icon: <Smartphone className="w-4 h-4" /> },
  { id: 'backend', name: 'Backend', subtitle: 'FastAPI, Node.js & Sockets', angleDeg: 54, icon: <Server className="w-4 h-4" /> },
  { id: 'database', name: 'Data / Infra', subtitle: 'Postgres, Mongo, Qdrant, Docker', angleDeg: 126, icon: <Database className="w-4 h-4" /> },
  { id: 'frontend', name: 'Frontend', subtitle: 'React, TypeScript & Tailwind', angleDeg: 198, icon: <Layout className="w-4 h-4" /> },
];

const TECH_NODES: TechNode[] = [
  // AI / ML
  { id: 'openai', label: 'OpenAI & Gemini', group: 'ai', summary: 'Adaptive reasoning, structured evaluation guardrails, and multimodal proctoring.', connectedTo: ['fastapi', 'python', 'rag'], projectIds: ['ai-launch-path', 'ai-interview-platform'] },
  { id: 'rag', label: 'RAG & Voice AI', group: 'ai', summary: 'Citation-backed document retrieval, Deepgram STT, MediaPipe vision, and Edge TTS pipelines.', connectedTo: ['openai', 'llamacpp', 'objectbox', 'python'], projectIds: ['ai-launch-path', 'ai-interview-platform', 'offline-ai-assistant'] },
  { id: 'llamacpp', label: 'Ollama & llama.cpp', group: 'ai', summary: 'Quantized GGUF local LLM inference on mobile silicon via Dart FFI.', connectedTo: ['flutter', 'dart', 'objectbox', 'rag'], projectIds: ['offline-ai-assistant'] },
  // Mobile
  { id: 'flutter', label: 'Flutter', group: 'mobile', summary: 'Cross-platform production apps with Clean Architecture, custom painters, and 60fps UI pipelines.', connectedTo: ['dart', 'bloc', 'firebase', 'fastapi', 'llamacpp'], projectIds: ['offline-ai-assistant', 'lollipop', 'runmate', 'lotew'] },
  { id: 'dart', label: 'Dart & FFI', group: 'mobile', summary: 'Strongly typed mobile & FFI systems powering Flutter UIs and C++ native bindings.', connectedTo: ['flutter', 'bloc', 'llamacpp'], projectIds: ['offline-ai-assistant', 'lollipop', 'runmate'] },
  { id: 'bloc', label: 'BLoC & GetX', group: 'mobile', summary: 'Predictable state management and modular dependency injection across enterprise Flutter apps.', connectedTo: ['flutter', 'dart'], projectIds: ['lollipop', 'offline-ai-assistant'] },
  // Backend
  { id: 'fastapi', label: 'FastAPI', group: 'backend', summary: 'High-concurrency async Python microservices, WebSockets, and AI inference gateways.', connectedTo: ['python', 'mysql', 'openai', 'flutter'], projectIds: ['ai-launch-path', 'ai-interview-platform', 'lotew'] },
  { id: 'python', label: 'Python', group: 'backend', summary: 'Backend services, Celery workers, audio/NLP pipelines, and resume parsing.', connectedTo: ['fastapi', 'openai', 'rag'], projectIds: ['ai-launch-path', 'ai-interview-platform', 'lotew'] },
  { id: 'nodejs', label: 'Node.js & Express', group: 'backend', summary: 'Event-driven REST APIs, JWT rotation, and Socket.IO real-time messaging.', connectedTo: ['mongodb', 'react', 'typescript'], projectIds: ['runmate', 'dhun-musicals'] },
  // Data / Infra
  { id: 'mysql', label: 'PostgreSQL', group: 'database', summary: 'Relational schemas, SQLAlchemy migrations, and Supabase-backed persistence.', connectedTo: ['fastapi', 'docker'], projectIds: ['ai-launch-path', 'lotew'] },
  { id: 'mongodb', label: 'MongoDB', group: 'database', summary: 'Document storage and 2dsphere geospatial indexing for location matching.', connectedTo: ['nodejs', 'docker'], projectIds: ['runmate'] },
  { id: 'firebase', label: 'Firebase', group: 'database', summary: 'Auth, Cloud Firestore, Realtime DB, Cloud Functions, Crashlytics, and App Check.', connectedTo: ['flutter', 'react'], projectIds: ['lollipop'] },
  { id: 'objectbox', label: 'Qdrant & ObjectBox', group: 'database', summary: 'On-device embedded vectors and cloud vector search for RAG retrieval.', connectedTo: ['rag', 'llamacpp', 'fastapi'], projectIds: ['offline-ai-assistant', 'ai-interview-platform'] },
  { id: 'docker', label: 'Docker & AWS', group: 'database', summary: 'Containerized deployments, CI/CD with GitHub Actions, and cloud compute hosting.', connectedTo: ['fastapi', 'nodejs', 'mysql'], projectIds: ['lotew', 'runmate'] },
  // Frontend
  { id: 'react', label: 'React', group: 'frontend', summary: 'Component-driven interactive web applications, dashboards, and real-time AI interfaces.', connectedTo: ['typescript', 'nodejs'], projectIds: ['ai-interview-platform', 'dhun-musicals', 'scalvicon'] },
  { id: 'typescript', label: 'TypeScript', group: 'frontend', summary: 'End-to-end type safety across React and Node.js applications.', connectedTo: ['react', 'nodejs'], projectIds: ['dhun-musicals', 'scalvicon'] },
  { id: 'javascript', label: 'JavaScript', group: 'frontend', summary: 'Modern ES2020+ browser APIs, WebSockets, and Web Audio integrations.', connectedTo: ['react', 'typescript', 'nodejs'], projectIds: ['dhun-musicals', 'runmate'] },
];

function getClusterProjectIds(group: ClusterId): string[] {
  const set = new Set<string>();
  TECH_NODES.filter((n) => n.group === group).forEach((n) =>
    n.projectIds.forEach((pid) => set.add(pid))
  );
  return Array.from(set);
}

export const Expertise: React.FC<ExpertiseProps> = ({
  motionLevel,
  onSelectProject,
  highlightedCluster = null,
  onHighlightCluster,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>('openai');
  const [activeGroup, setActiveGroup] = useState<ClusterId | 'all'>('all');

  const selectedNode = useMemo(
    () => TECH_NODES.find((n) => n.id === selectedId) || TECH_NODES[0],
    [selectedId]
  );

  const connectedSet = useMemo(
    () => new Set<string>([selectedNode.id, ...selectedNode.connectedTo]),
    [selectedNode]
  );

  const linkedProjects = useMemo(
    () => projects.filter((p) => selectedNode.projectIds.includes(p.id)),
    [selectedNode]
  );

  const visibleListNodes = useMemo(
    () => (activeGroup === 'all' ? TECH_NODES : TECH_NODES.filter((n) => n.group === activeGroup)),
    [activeGroup]
  );

  const selectCluster = (clusterId: ClusterId | 'all') => {
    setActiveGroup(clusterId);
    if (clusterId === 'all') {
      sceneRigState.activeCluster = null;
      sceneRigState.invalidate?.();
      onHighlightCluster?.(null, []);
      return;
    }

    const firstNode = TECH_NODES.find((n) => n.group === clusterId);
    if (firstNode) setSelectedId(firstNode.id);

    sceneRigState.activeCluster = clusterId;
    sceneRigState.invalidate?.();
    onHighlightCluster?.(clusterId, getClusterProjectIds(clusterId));
  };

  const selectTechNode = (node: TechNode) => {
    setSelectedId(node.id);
    setActiveGroup(node.group);
    sceneRigState.activeCluster = node.group;
    sceneRigState.invalidate?.();
    onHighlightCluster?.(node.group, node.projectIds);
  };

  const isStatic =
    motionLevel === 'minimal' ||
    (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <section
      id="how-i-build"
      className="py-20 sm:py-28 bg-[var(--bg-primary)]/45 relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal motionLevel={motionLevel} className="space-y-2 mb-8 sm:mb-10">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            02 // How I Build
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
            <SplitTextReveal text="Engineering Stack & Architecture." motionLevel={motionLevel} />
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            B.Tech CSE engineer pairing AI/LLM pipelines with production Flutter clients and fast Python/Node.js APIs. Select any cluster or technology below to inspect connected systems and highlight matching projects.
          </p>
        </Reveal>

        {/* Condensed Engineering Approach Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="p-4 sm:p-5 rounded-2xl glass-surface border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--accent-ink)]">
              <Code2 className="w-4 h-4 shrink-0" />
              <span>AI First, Production Ready</span>
            </div>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Structured prompts, citation-grounded RAG, voice streaming, and local GGUF inference without cloud lock-in.
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl glass-surface border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--accent-ink)]">
              <Layers className="w-4 h-4 shrink-0" />
              <span>Clean Architecture</span>
            </div>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Strict separation across UI, domain state (BLoC/GetX), and native bindings (Dart FFI, BLE) for maintainability.
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl glass-surface border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[var(--accent-ink)]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>End-to-End Ownership</span>
            </div>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              FastAPI &amp; Node.js microservices, Docker deployments, WebSockets, and published Google Play mobile releases.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Interactive 3D Skill Orbit Stage + Accessible Cluster/Skill Directory (7 cols) */}
          <div className="lg:col-span-7 space-y-4">

            {/* Interactive 3D Skill Orbit Viewport (paired with persistent 5-cluster R3F background + visible mini orbit indicator) */}
            <div className="relative rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-card)]/85 backdrop-blur-md p-5 sm:p-6 overflow-hidden glow-card space-y-5">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-primary)] font-semibold">
                    <Orbit className={`w-3.5 h-3.5 text-[var(--accent-ink)] ${isStatic ? '' : 'animate-spin [animation-duration:18s]'}`} />
                    3D SKILL ORBIT // SELECT CLUSTER
                  </span>
                  <span className="block text-[11px] font-mono text-[var(--accent-ink)]">
                    ACTIVE: {selectedNode.label.toUpperCase()}
                  </span>
                </div>

                {/* Live Mini 5-Cluster Orbital Indicator (clear visual feedback across all devices/themes) */}
                <div
                  className="relative w-20 h-20 rounded-full border border-[var(--border-accent)] bg-[var(--bg-secondary)]/85 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="w-12 h-12 rounded-full border border-dashed border-[var(--border-strong)] flex items-center justify-center">
                    <span
                      className="w-3 h-3 rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor: CLUSTER_META[selectedNode.group].hex,
                        boxShadow: `0 0 12px ${CLUSTER_META[selectedNode.group].hex}`,
                      }}
                    />
                  </div>
                  {DOMAIN_GROUPS.map((g) => {
                    const rad = (g.angleDeg * Math.PI) / 180;
                    const r = 30;
                    const x = Math.cos(rad) * r;
                    const y = Math.sin(rad) * r;
                    const isActive = activeGroup === g.id || selectedNode.group === g.id;
                    const meta = CLUSTER_META[g.id];
                    return (
                      <span
                        key={`mini-${g.id}`}
                        className="absolute w-3 h-3 rounded-full transition-all duration-300"
                        style={{
                          transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${isActive ? 1.35 : 0.9})`,
                          backgroundColor: meta.hex,
                          opacity: isActive ? 1 : 0.45,
                          boxShadow: isActive ? `0 0 10px ${meta.hex}` : 'none',
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Accessible Orbital Cluster Grid (non-overlapping across all breakpoints) */}
              <div
                role="group"
                aria-label="Engineering skill clusters"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 relative z-10"
              >
                {DOMAIN_GROUPS.map((g) => {
                  const isGroupSelected = activeGroup === g.id || selectedNode.group === g.id;
                  const meta = CLUSTER_META[g.id];
                  const matchCount = getClusterProjectIds(g.id).length;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => selectCluster(g.id)}
                      onMouseEnter={() => {
                        if (!isStatic) {
                          sceneRigState.activeCluster = g.id;
                          sceneRigState.invalidate?.();
                        }
                      }}
                      onMouseLeave={() => {
                        if (!isStatic) {
                          sceneRigState.activeCluster = highlightedCluster || null;
                          sceneRigState.invalidate?.();
                        }
                      }}
                      aria-pressed={activeGroup === g.id}
                      aria-label={`Select ${g.name} skill cluster (${matchCount} matching projects)`}
                      className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
                        isGroupSelected
                          ? 'bg-[var(--bg-card)]/95 border-[var(--accent)] shadow-glow-sm'
                          : 'bg-[var(--bg-card)]/80 border-[var(--border-subtle)] hover:border-[var(--border-accent)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--text-primary)]">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: meta.hex }}
                            aria-hidden="true"
                          />
                          {g.icon}
                          <span>{g.name}</span>
                        </span>
                        <span className="text-[10px] font-mono text-[var(--accent-ink)] shrink-0">
                          {matchCount} proj
                        </span>
                      </div>
                      <p className="text-[11px] font-mono text-[var(--text-secondary)] truncate">
                        {g.subtitle}
                      </p>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => selectCluster('all')}
                  aria-pressed={activeGroup === 'all'}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
                    activeGroup === 'all'
                      ? 'bg-[var(--accent-surface)] border-[var(--accent)]'
                      : 'bg-[var(--bg-card)]/80 border-[var(--border-subtle)] hover:border-[var(--border-accent)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[var(--text-primary)]">
                      All Clusters ({TECH_NODES.length})
                    </span>
                    <span className="text-[10px] font-mono text-[var(--accent-ink)]">Reset</span>
                  </div>
                  <p className="text-[11px] font-mono text-[var(--text-secondary)] truncate">
                    Full Ecosystem Overview
                  </p>
                </button>
              </div>
            </div>

            {/* Visible Keyboard & Screen-Reader Accessible Technology Directory */}
            <div
              role="region"
              aria-label="Technology skills list"
              className="p-5 rounded-2xl glass-surface border border-[var(--border-subtle)] space-y-3"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                  Interactive Skill Nodes ({visibleListNodes.length})
                </span>
                {highlightedCluster && onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent-ink)] hover:underline font-semibold"
                  >
                    <span>View highlighted projects</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {visibleListNodes.map((node) => {
                  const isSelected = node.id === selectedNode.id;
                  const isConnected = connectedSet.has(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => selectTechNode(node)}
                      aria-label={`Select ${node.label} technology node`}
                      aria-pressed={isSelected}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-all ${
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold shadow-glow-sm'
                          : isConnected
                          ? 'bg-[var(--accent-surface)] text-[var(--text-primary)] border-[var(--border-accent)]'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Node Inspector Panel (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-3xl glass-surface border border-[var(--border-accent)] glow-card space-y-6 sticky top-24">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Selected Technology Node
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
                    {selectedNode.label}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--accent-surface)] text-[var(--accent-ink)] border border-[var(--border-accent)] uppercase">
                  {DOMAIN_GROUPS.find((g) => g.id === selectedNode.group)?.name}
                </span>
              </div>

              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {selectedNode.summary}
              </p>

              {/* Connected Nodes */}
              <div className="space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] block">
                  Connected Ecosystem Nodes
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.connectedTo.map((cid) => {
                    const target = TECH_NODES.find((n) => n.id === cid);
                    if (!target) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => selectTechNode(target)}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                      >
                        ↔ {target.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Verified Projects Using This Technology */}
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] block">
                  Verified Projects ({linkedProjects.length})
                </span>
                <div className="space-y-2">
                  {linkedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      data-cursor-label="VIEW"
                      className="w-full p-3.5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] text-left flex items-center justify-between gap-3 group transition-all"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors truncate">
                          {proj.title}
                        </p>
                        <p className="text-[11px] font-mono text-[var(--text-secondary)] truncate">
                          {proj.category}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent-ink)] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

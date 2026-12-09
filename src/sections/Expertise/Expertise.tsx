import React, { useMemo, useState } from 'react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal } from '../../components/Motion/MotionPrimitives';
import { Cpu, Smartphone, Server, Layout, Database, ArrowUpRight, Sparkles, Code2, ShieldCheck, Layers } from 'lucide-react';

interface ExpertiseProps {
  motionLevel: MotionLevel;
  onSelectProject: (project: Project) => void;
}

interface TechNode {
  id: string;
  label: string;
  group: 'mobile' | 'frontend' | 'backend' | 'database' | 'ai' | 'tools';
  summary: string;
  connectedTo: string[];
  projectIds: string[];
}

interface DomainGroup {
  id: TechNode['group'];
  name: string;
  angleDeg: number;
  icon: React.ReactNode;
}

const DOMAIN_GROUPS: DomainGroup[] = [
  { id: 'ai', name: 'AI / ML', angleDeg: -90, icon: <Cpu className="w-4 h-4" /> },
  { id: 'mobile', name: 'Mobile', angleDeg: -18, icon: <Smartphone className="w-4 h-4" /> },
  { id: 'backend', name: 'Backend', angleDeg: 54, icon: <Server className="w-4 h-4" /> },
  { id: 'database', name: 'Data / Infra', angleDeg: 126, icon: <Database className="w-4 h-4" /> },
  { id: 'frontend', name: 'Frontend', angleDeg: 198, icon: <Layout className="w-4 h-4" /> },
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

export const Expertise: React.FC<ExpertiseProps> = ({ motionLevel, onSelectProject }) => {
  const [selectedId, setSelectedId] = useState<string>('openai');
  const [activeGroup, setActiveGroup] = useState<TechNode['group'] | 'all'>('all');

  const selectedNode = useMemo(
    () => TECH_NODES.find((n) => n.id === selectedId) || TECH_NODES[0],
    [selectedId]
  );

  const connectedSet = useMemo(() => {
    const s = new Set<string>([selectedNode.id, ...selectedNode.connectedTo]);
    return s;
  }, [selectedNode]);

  const linkedProjects = useMemo(
    () => projects.filter((p) => selectedNode.projectIds.includes(p.id)),
    [selectedNode]
  );

  // Compute guaranteed non-overlapping radial coordinates in a 800x580 SVG space
  const nodePositions = useMemo(() => {
    const cx = 400;
    const cy = 290;
    const map: Record<string, { x: number; y: number; gx: number; gy: number }> = {};

    DOMAIN_GROUPS.forEach((group) => {
      const rad = (group.angleDeg * Math.PI) / 180;
      const gx = cx + Math.cos(rad) * 108;
      const gy = cy + Math.sin(rad) * 86;
      const groupNodes = TECH_NODES.filter((n) => n.group === group.id);
      const count = groupNodes.length;
      const spread = count >= 4 ? 0.27 : 0.34;
      groupNodes.forEach((node, idx) => {
        const offset = (idx - (count - 1) / 2) * spread;
        const a = rad + offset;
        const isOuter = idx % 2 === 0;
        const rx = isOuter ? 306 : 210;
        const ry = isOuter ? 242 : 168;
        map[node.id] = {
          x: cx + Math.cos(a) * rx,
          y: cy + Math.sin(a) * ry,
          gx,
          gy,
        };
      });
    });
    return map;
  }, []);

  const visibleListNodes = useMemo(
    () => (activeGroup === 'all' ? TECH_NODES : TECH_NODES.filter((n) => n.group === activeGroup)),
    [activeGroup]
  );

  return (
    <section
      id="how-i-build"
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal motionLevel={motionLevel} className="space-y-2 mb-8 sm:mb-10">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            02 // How I Build
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
            Engineering Stack &amp; Architecture.
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            B.Tech CSE engineer pairing AI/LLM pipelines with production Flutter clients and fast Python/Node.js APIs. Select any node across the five core clusters to inspect verified work.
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

          {/* Left: Interactive Radial Node Graph (7 cols on desktop, compact interactive selector on mobile) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Desktop SVG Constellation */}
            <div className="hidden lg:block relative rounded-3xl glass-surface border border-[var(--border-subtle)] p-4 overflow-hidden glow-card">
              <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-mono text-[var(--text-muted)]">
                <span>NODE_GRAPH // CLICK OR HOVER NODE</span>
                <span className="text-[var(--accent-ink)]">ACTIVE: {selectedNode.label.toUpperCase()}</span>
              </div>

              <svg viewBox="0 0 800 580" className="w-full h-auto select-none" role="img" aria-label="Interactive technology constellation centered on Krishna">
                {/* Hub-to-Domain & Domain-to-Tech Edges */}
                {TECH_NODES.map((node) => {
                  const pos = nodePositions[node.id];
                  const isHighlighted = connectedSet.has(node.id);
                  return (
                    <g key={`edge-${node.id}`}>
                      <line
                        x1={400}
                        y1={290}
                        x2={pos.gx}
                        y2={pos.gy}
                        stroke="var(--border-strong)"
                        strokeWidth={1}
                        strokeOpacity={0.35}
                      />
                      <line
                        x1={pos.gx}
                        y1={pos.gy}
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isHighlighted ? 'var(--accent)' : 'var(--border-strong)'}
                        strokeWidth={isHighlighted ? 2 : 1}
                        strokeOpacity={isHighlighted ? 0.85 : 0.35}
                      />
                    </g>
                  );
                })}

                {/* Cross-technology connection edges for selected node */}
                {selectedNode.connectedTo.map((targetId) => {
                  const a = nodePositions[selectedNode.id];
                  const b = nodePositions[targetId];
                  if (!a || !b) return null;
                  return (
                    <line
                      key={`link-${selectedNode.id}-${targetId}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="var(--accent-2)"
                      strokeWidth={1.6}
                      strokeDasharray="4 4"
                      strokeOpacity={0.75}
                    />
                  );
                })}

                {/* Domain Anchor Labels */}
                {DOMAIN_GROUPS.map((g) => {
                  const rad = (g.angleDeg * Math.PI) / 180;
                  const gx = 400 + Math.cos(rad) * 108;
                  const gy = 290 + Math.sin(rad) * 86;
                  const isGroupActive = selectedNode.group === g.id;
                  return (
                    <g key={g.id} transform={`translate(${gx}, ${gy})`}>
                      <rect
                        x={-36}
                        y={-12}
                        width={72}
                        height={24}
                        rx={12}
                        fill="var(--bg-card)"
                        stroke={isGroupActive ? 'var(--accent)' : 'var(--border-strong)'}
                        strokeWidth={isGroupActive ? 1.5 : 1}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={isGroupActive ? 'var(--accent-ink)' : 'var(--text-secondary)'}
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        {g.name}
                      </text>
                    </g>
                  );
                })}

                {/* Central KRISHNA Hub */}
                <g transform="translate(400, 290)">
                  <circle r={40} fill="var(--accent-surface)" stroke="var(--accent)" strokeWidth={1.5} />
                  <circle r={30} fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth={1} />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="var(--text-primary)"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    KRISHNA
                  </text>
                </g>

                {/* Interactive Technology Nodes */}
                {TECH_NODES.map((node) => {
                  const pos = nodePositions[node.id];
                  const isSelected = node.id === selectedNode.id;
                  const isConnected = connectedSet.has(node.id);
                  const shortText =
                    node.id === 'objectbox'
                      ? 'ObjectBox'
                      : node.id === 'llamacpp'
                      ? 'llama.cpp'
                      : node.id === 'openai'
                      ? 'OpenAI / Gemini'
                      : node.id === 'nodejs'
                      ? 'Node.js'
                      : node.label;
                  const w = Math.max(68, shortText.length * 6.5 + 16);
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${shortText} technology node`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                    >
                      <rect
                        x={-w / 2}
                        y={-14}
                        width={w}
                        height={28}
                        rx={10}
                        fill={isSelected ? 'var(--accent)' : isConnected ? 'var(--accent-surface)' : 'var(--bg-card)'}
                        stroke={isSelected || isConnected ? 'var(--accent)' : 'var(--border-subtle)'}
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={isSelected ? 'var(--accent-contrast)' : isConnected ? 'var(--text-primary)' : 'var(--text-secondary)'}
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={isSelected ? '700' : '500'}
                      >
                        {shortText}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Category Filter & Accessible Node Chips (Primary on mobile/tablet, compact switcher below SVG on desktop) */}
            <div className="lg:hidden p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveGroup('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                    activeGroup === 'all'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All ({TECH_NODES.length})
                </button>
                {DOMAIN_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGroup(g.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                      activeGroup === g.id
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {g.icon}
                    <span>{g.name}</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {visibleListNodes.map((node) => {
                  const isSelected = node.id === selectedNode.id;
                  const isConnected = connectedSet.has(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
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

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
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
                        onClick={() => setSelectedId(cid)}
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

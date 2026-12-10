import React, { useState, useMemo } from 'react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { MotionLevel } from '../../hooks/useTheme';
import { Reveal, SplitTextReveal, StaggerContainer, StaggerItem } from '../../components/Motion/MotionPrimitives';
import { ClusterId } from '../../components/HeroScene3D/sceneRigState';
import { Sparkles, Smartphone, Cpu, Globe, Search, X, RotateCcw, ArrowUpRight, BookOpen } from 'lucide-react';

type ProjectFilter = 'all' | 'ai' | 'mobile';

interface ProjectsProps {
  motionLevel: MotionLevel;
  onSelectProject: (project: Project) => void;
  highlightedCluster?: ClusterId | null;
  highlightedProjectIds?: string[];
  onClearClusterHighlight?: () => void;
}

const flagshipProjects = projects.filter((p) => p.tier !== 'client');
const clientWorkProjects = projects.filter((p) => p.tier === 'client');

function matchesFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === 'all') return true;
  const lowerTags = project.tags.map((t) => t.toLowerCase());
  if (filter === 'ai') {
    return lowerTags.some(
      (t) => t.includes('ai') || t.includes('vision') || t === 'rag' || t.includes('voice')
    );
  }
  if (filter === 'mobile') {
    return lowerTags.some(
      (t) => t === 'flutter' || t.includes('mobile') || t === 'iot' || t === 'ble'
    );
  }
  return true;
}

export const Projects: React.FC<ProjectsProps> = ({
  motionLevel,
  onSelectProject,
  highlightedCluster = null,
  highlightedProjectIds = [],
  onClearClusterHighlight,
}) => {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const counts = useMemo(
    () => ({
      all: flagshipProjects.length,
      ai: flagshipProjects.filter((p) => matchesFilter(p, 'ai')).length,
      mobile: flagshipProjects.filter((p) => matchesFilter(p, 'mobile')).length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return flagshipProjects.filter((p) => {
      if (!matchesFilter(p, filter)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, searchQuery]);

  const resetFilters = () => {
    setFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[var(--bg-primary)]/80 relative border-t border-[var(--border-subtle)] transition-colors duration-300 overflow-x-clip"
    >
      <div
        className="absolute top-1/3 left-1/4 w-[500px] h-[300px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <Reveal motionLevel={motionLevel} className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              01 // Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] tracking-tight">
              <SplitTextReveal text="Selected Work." motionLevel={motionLevel} />
            </h2>
            <p className="text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Six core systems spanning conversational &amp; on-device AI pipelines, Google Play mobile apps, and real-time backend architectures.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <label htmlFor="project-search" className="sr-only">
              Search projects by name or technology
            </label>
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Flutter, FastAPI, RAG..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </Reveal>

        {/* Filter Bar */}
        <div className="mb-10 sm:mb-12 flex flex-wrap gap-1.5 p-1.5 glass-surface rounded-2xl border border-[var(--border-subtle)] w-fit max-w-full shadow-sm">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'all'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            All Systems ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => setFilter('ai')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'ai'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Cpu className="w-3 h-3" />
            AI &amp; Vision ({counts.ai})
          </button>
          <button
            type="button"
            onClick={() => setFilter('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'mobile'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            Mobile &amp; IoT ({counts.mobile})
          </button>
        </div>

        {/* Cluster Highlight Indicator (synced from How I Build 3D Orbit) */}
        {highlightedCluster && highlightedProjectIds.length > 0 && (
          <div className="mb-6 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[var(--accent-surface)] border border-[var(--border-accent)] text-xs font-mono">
            <span className="text-[var(--text-primary)]">
              Highlighting projects matching <strong className="text-[var(--accent-ink)] uppercase">{highlightedCluster}</strong> skill cluster
            </span>
            {onClearClusterHighlight && (
              <button
                type="button"
                onClick={onClearClusterHighlight}
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]"
              >
                Clear Highlight
              </button>
            )}
          </div>
        )}

        {/* Flagship 6-Card Grid */}
        {filteredProjects.length > 0 ? (
          <StaggerContainer
            key={`${filter}-${searchQuery}`}
            motionLevel={motionLevel}
            staggerDelay={0.07}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {filteredProjects.map((project, idx) => (
              <StaggerItem
                key={project.id}
                className={filter === 'all' && !searchQuery && idx === 0 ? 'lg:col-span-2' : ''}
              >
                <ProjectCard
                  project={project}
                  onSelect={onSelectProject}
                  motionLevel={motionLevel}
                  featuredWide={filter === 'all' && !searchQuery && idx === 0}
                  highlighted={highlightedProjectIds.includes(project.id)}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <div className="p-10 sm:p-14 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-center space-y-4">
            <p className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              No projects match &quot;{searchQuery || filter}&quot;
            </p>
            <p className="text-base text-[var(--text-secondary)] max-w-md mx-auto">
              Try searching for a different stack like Flutter, FastAPI, RAG, or reset your active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        )}

        {/* Compact Client Work Row */}
        {clientWorkProjects.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[var(--border-subtle)] space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[var(--accent-ink)]" />
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Client Work
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                Production web platforms shipped for businesses
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {clientWorkProjects.map((clientProj) => (
                <article
                  key={clientProj.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--accent-ink)] font-semibold">
                        {clientProj.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-secondary)]">
                        Client Build
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {clientProj.title}
                    </h4>
                    <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                      {clientProj.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap gap-1.5">
                      {clientProj.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => onSelectProject(clientProj)}
                        className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-ink)] font-semibold"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                        <span>Details</span>
                      </button>
                      {clientProj.links.live && (
                        <a
                          href={clientProj.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--accent-ink)] hover:underline font-semibold"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

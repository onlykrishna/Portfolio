import React, { useState, useMemo } from 'react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { ProjectModal } from '../../components/ProjectModal/ProjectModal';
import { Sparkles, Smartphone, Cpu, Globe, Search, X, RotateCcw } from 'lucide-react';

type ProjectFilter = 'all' | 'flagship' | 'mobile' | 'ai' | 'web';

function matchesFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'flagship') return project.flagship;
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
  if (filter === 'web') {
    return lowerTags.some(
      (t) =>
        t === 'e-commerce' ||
        t === 'web architecture' ||
        t === 'client systems' ||
        t === 'live production'
    );
  }
  return true;
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const counts = useMemo(
    () => ({
      all: projects.length,
      flagship: projects.filter((p) => matchesFilter(p, 'flagship')).length,
      mobile: projects.filter((p) => matchesFilter(p, 'mobile')).length,
      ai: projects.filter((p) => matchesFilter(p, 'ai')).length,
      web: projects.filter((p) => matchesFilter(p, 'web')).length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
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
      className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-200 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/3 left-1/4 w-[500px] h-[300px] bg-[#B7F34A]/[0.05] dark:bg-[#B7F34A]/[0.03] rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-6 reveal">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#65a30d] dark:bg-[#B7F34A]" />
              Engineering Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Featured Projects.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              Production systems, on-device AI models, published mobile apps, and real-time distributed platforms.
            </p>
          </div>

          {/* Search Input */}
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
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-ink)] transition-colors"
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
        </div>

        {/* Filter Bar */}
        <div className="mb-10 sm:mb-12 flex flex-wrap gap-1.5 p-1.5 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-subtle)] w-fit max-w-full shadow-sm">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'all'
                ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            All Systems ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => setFilter('flagship')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'flagship'
                ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Sparkles className={`w-3 h-3 ${filter === 'flagship' ? 'text-[#080B0A]' : 'text-[var(--accent-ink)]'}`} />
            Flagship AI ({counts.flagship})
          </button>
          <button
            type="button"
            onClick={() => setFilter('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'mobile'
                ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            Mobile &amp; IoT ({counts.mobile})
          </button>
          <button
            type="button"
            onClick={() => setFilter('ai')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'ai'
                ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Cpu className="w-3 h-3" />
            AI &amp; Vision ({counts.ai})
          </button>
          <button
            type="button"
            onClick={() => setFilter('web')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
              filter === 'web'
                ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <Globe className="w-3 h-3" />
            Live Web &amp; E-Commerce ({counts.web})
          </button>
        </div>

        {/* Projects Grid or Empty State */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 sm:p-14 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-center space-y-4">
            <p className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              No projects match "{searchQuery || filter}"
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto">
              Try searching for a different stack like Flutter, FastAPI, React, RAG, or reset your active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B7F34A] text-[#080B0A] text-xs font-bold hover:bg-[#c6fa5e] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

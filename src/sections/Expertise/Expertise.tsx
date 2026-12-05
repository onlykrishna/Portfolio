import React, { useState } from 'react';
import { skillCategories } from '../../data/skills';
import {
  Cpu,
  Smartphone,
  Server,
  Layout,
  Database,
  Wrench,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const Expertise: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'ai': return <Cpu className="w-5 h-5 text-[var(--accent-ink)]" />;
      case 'mobile': return <Smartphone className="w-5 h-5 text-[var(--accent-ink)]" />;
      case 'backend': return <Server className="w-5 h-5 text-[var(--accent-ink)]" />;
      case 'frontend': return <Layout className="w-5 h-5 text-[var(--accent-ink)]" />;
      case 'databases': return <Database className="w-5 h-5 text-[var(--accent-ink)]" />;
      case 'tools': return <Wrench className="w-5 h-5 text-[var(--accent-ink)]" />;
      default: return <Sparkles className="w-5 h-5 text-[var(--accent-ink)]" />;
    }
  };

  const displayedCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter(c => c.id === activeCategory);

  const getGridClasses = () => {
    if (displayedCategories.length === 1) {
      return 'max-w-xl mx-auto w-full';
    }
    if (displayedCategories.length === 2) {
      return 'grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 w-full';
    }
    return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full';
  };

  return (
    <section id="expertise" className="py-20 sm:py-28 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)] transition-colors duration-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 reveal">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#65a30d] dark:bg-[#B7F34A]" />
              Core Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Technical Expertise.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              Proven frameworks, languages, and distributed systems applied across real-world production products.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-subtle)] shadow-sm">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
              }`}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                }`}
              >
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Responsive Categories Grid */}
        <div key={activeCategory} className={`${getGridClasses()} filter-enter`}>
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-300 flex flex-col justify-between group glow-card h-full relative"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] group-hover:border-[var(--border-accent)] transition-colors">
                      {getCategoryIcon(category.id)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors">
                        {category.name}
                      </h3>
                      <span className="text-[10px] font-mono text-[var(--accent-ink)] uppercase tracking-wider">
                        {category.subtitle}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {category.description}
                </p>

                {/* Skills list with absolute non-shifting tooltips */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`group/skill relative px-2.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-colors cursor-default ${
                        skill.highlight
                          ? 'bg-[var(--bg-card-subtle)] text-[var(--text-primary)] border border-[var(--border-accent)]'
                          : 'bg-[var(--bg-card-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {skill.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#65a30d] dark:bg-[#B7F34A] shrink-0" />
                      )}
                      <span>{skill.name}</span>

                      {skill.relatedProject && (
                        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-200 z-30 whitespace-nowrap text-[10px] text-[var(--accent-ink)] bg-[var(--bg-card)] px-2 py-0.5 rounded-md border border-[var(--border-accent)] shadow-lg">
                          {skill.relatedProject}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom tag */}
              <div className="pt-5 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
                <span>{category.skills.length} core technologies</span>
                <span className="text-[var(--accent-ink)] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Verified in Code
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { ProjectModal } from '../../components/ProjectModal/ProjectModal';
import { Sparkles, Smartphone, Cpu, Globe } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'flagship' | 'ai' | 'mobile' | 'web'>('all');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'flagship') return p.flagship;
    if (filter === 'ai') return p.tags.some(t => t.toLowerCase().includes('ai') || t.toLowerCase().includes('vision') || t.toLowerCase().includes('rag'));
    if (filter === 'mobile') return p.tags.some(t => t.toLowerCase().includes('flutter') || t.toLowerCase().includes('mobile') || t.toLowerCase().includes('iot'));
    if (filter === 'web') return p.tags.some(t => t.toLowerCase().includes('e-commerce') || t.toLowerCase().includes('web') || t.toLowerCase().includes('production') || t.toLowerCase().includes('client'));
    return true;
  });

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#080B0A] relative border-t border-white/[0.06]">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[300px] bg-[#B7F34A]/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 reveal">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
              Engineering Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Featured Projects.
            </h2>
            <p className="text-sm sm:text-base text-[#A1AAA3] max-w-xl">
              Production systems, on-device AI models, published mobile apps, and real-time distributed platforms.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#141B17] rounded-2xl border border-white/[0.08]">
            <button
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                filter === 'all'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[#A1AAA3] hover:text-white'
              }`}
            >
              All Systems ({projects.length})
            </button>
            <button
              onClick={() => setFilter('flagship')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                filter === 'flagship'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[#A1AAA3] hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#B7F34A]" />
              Flagship AI (3)
            </button>
            <button
              onClick={() => setFilter('mobile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                filter === 'mobile'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[#A1AAA3] hover:text-white'
              }`}
            >
              <Smartphone className="w-3 h-3" />
              Mobile &amp; IoT
            </button>
            <button
              onClick={() => setFilter('ai')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                filter === 'ai'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[#A1AAA3] hover:text-white'
              }`}
            >
              <Cpu className="w-3 h-3" />
              AI &amp; Vision
            </button>
            <button
              onClick={() => setFilter('web')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                filter === 'web'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[#A1AAA3] hover:text-white'
              }`}
            >
              <Globe className="w-3 h-3" />
              Live Web &amp; E-Commerce
            </button>
          </div>
        </div>

        {/* Projects Grid: 3 columns on large screens, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

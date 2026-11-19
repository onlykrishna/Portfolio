import React from 'react';
import { Project } from '../../types';
import { ProjectVisual } from './ProjectVisual';
import { ArrowUpRight, ExternalLink, Github, Smartphone, Sparkles, BookOpen } from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div className={`group relative bg-[#141B17] rounded-2xl border overflow-hidden flex flex-col justify-between card-hover-lift ${
      project.flagship
        ? 'border-white/[0.12] hover:border-[#B7F34A]/50 hover:shadow-glow'
        : 'border-white/[0.07] hover:border-white/20 hover:shadow-card'
    }`}>

      {/* Flagship indicator */}
      {project.flagship && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#B7F34A]/10 border border-[#B7F34A]/30 text-[#B7F34A] text-[11px] font-medium backdrop-blur-md">
          <Sparkles className="w-3 h-3" />
          <span>Flagship Case Study</span>
        </div>
      )}

      {/* Visual Schematic */}
      <div className="overflow-hidden bg-[#080B0A] card-visual-zoom">
        <ProjectVisual project={project} />
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col">
        {/* Header: Number & Category */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-[#B7F34A] font-semibold tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] inline-block" />
            PROJECT {project.number}
          </span>
          <span className="text-[11px] text-[#A1AAA3] uppercase tracking-wider font-medium font-mono">
            {project.category}
          </span>
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-[#B7F34A] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-xs text-[#B7F34A]/70 font-mono mt-1">
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-[#A1AAA3] leading-relaxed line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[#0c110e] text-[#A1AAA3] border border-white/[0.06] group-hover:border-white/[0.1] transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-1 text-[11px] font-mono rounded-lg bg-[#0c110e] text-white/40 border border-white/[0.04]">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 sm:px-6 py-4 bg-[#101512]/90 border-t border-white/[0.06] flex items-center justify-between">
        <button
          onClick={() => onSelect(project)}
          className="wave-target inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#B7F34A] transition-colors group/btn cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#B7F34A]" />
          <WaveText text="Read Case Study" />
          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>

        <div className="flex items-center gap-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live`}
              className="p-2 rounded-lg bg-[#141B17] border border-white/[0.08] text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-all"
              title="Live Website"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.links.playStore && (
            <a
              href={project.links.playStore}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on Play Store`}
              className="p-2 rounded-lg bg-[#141B17] border border-white/[0.08] text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-all"
              title="Google Play Store"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="p-2 rounded-lg bg-[#141B17] border border-white/[0.08] text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-all"
              title="GitHub Repository"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

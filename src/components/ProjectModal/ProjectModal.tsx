import React, { useEffect } from 'react';
import { Project } from '../../types';
import { ProjectVisual } from '../ProjectCard/ProjectVisual';
import { 
  X, 
  ExternalLink, 
  Smartphone, 
  Github, 
  CheckCircle2, 
  Layers, 
  Code2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#080B0A]/85 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Backdrop click handler */}
      <div 
        className="fixed inset-0 -z-10" 
        onClick={onClose} 
        aria-hidden="true" 
      />

      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#101512] border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl text-left">
        {/* Sticky Header with Title and Close Button */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-5 sm:p-6 bg-[#101512]/95 backdrop-blur-md border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#B7F34A]/10 border border-[#B7F34A]/30 text-[#B7F34A] font-semibold">
              PROJECT {project.number}
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-xs text-[#A1AAA3] font-mono">
                {project.category}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#B7F34A] text-[#080B0A] text-xs font-semibold hover:bg-[#c6fa5e] transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.links.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141B17] border border-white/15 text-white text-xs font-semibold hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#B7F34A]" />
                <span>Play Store</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#141B17] border border-white/10 text-[#A1AAA3] hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Visual Demonstration Banner */}
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">
            <ProjectVisual project={project} />
          </div>

          {/* Quick Summary / Tagline */}
          <div className="p-4 rounded-xl bg-[#141B17] border border-white/[0.08] flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#B7F34A] shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* 1. Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#141B17]/70 border border-white/[0.06] space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400/90 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                The Problem
              </span>
              <p className="text-xs sm:text-sm text-[#A1AAA3] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141B17]/70 border border-white/[0.06] space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
                The Solution &amp; Approach
              </span>
              <p className="text-xs sm:text-sm text-[#A1AAA3] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* 2. Key Features */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Key System Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feat, i) => (
                <div 
                  key={i} 
                  className="p-3 rounded-xl bg-[#141B17] border border-white/[0.05] text-xs text-[#F5F7F5] flex items-start gap-2.5"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#B7F34A] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. My Personal Engineering Contribution */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080B0A] border border-[#B7F34A]/20 shadow-glow-sm space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              My Personal Engineering Contribution
            </h3>
            <p className="text-xs text-[#A1AAA3] italic">
              Specific architectural layers, models, and systems authored and integrated by Krishna:
            </p>
            <ul className="space-y-2 pt-1">
              {project.myContribution.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F7F5]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Architecture & Workflow */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#B7F34A]" />
              Architecture &amp; Data Pipeline
            </h3>
            <div className="p-4 rounded-xl bg-[#141B17] border border-white/[0.06] text-xs sm:text-sm text-[#A1AAA3] leading-relaxed font-mono">
              {project.architecture}
            </div>
          </div>

          {/* 5. Complete Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-white font-semibold">
              Technologies &amp; Libraries
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-xs font-mono rounded-xl bg-[#141B17] text-[#B7F34A] border border-[#B7F34A]/25"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B7F34A] text-[#080B0A] text-xs font-semibold hover:bg-[#c6fa5e] transition-colors"
                >
                  <span>Launch Live Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.links.playStore && (
                <a
                  href={project.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141B17] border border-white/10 text-white text-xs font-semibold hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-colors"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#B7F34A]" />
                  <span>Google Play</span>
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141B17] border border-white/10 text-white text-xs font-semibold hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-[#A1AAA3] hover:text-white bg-[#141B17] border border-white/10 transition-colors"
            >
              Close Case Study
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

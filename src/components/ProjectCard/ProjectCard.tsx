import React from 'react';
import { Project } from '../../types';
import { ProjectVisual } from './ProjectVisual';
import { ArrowUpRight, ExternalLink, Github, Smartphone, Sparkles, BookOpen } from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';
import { ClipReveal, TiltCard } from '../Motion/MotionPrimitives';
import { MotionLevel } from '../../hooks/useTheme';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  motionLevel?: MotionLevel;
  featuredWide?: boolean;
  highlighted?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  motionLevel = 'full',
  featuredWide = false,
  highlighted = false,
}) => {
  return (
    <TiltCard motionLevel={motionLevel} className="h-full">
      <article
        data-cursor-label="CASE STUDY"
        className={`group relative h-full bg-[var(--bg-card)] rounded-2xl border overflow-hidden flex flex-col justify-between glow-card transition-all duration-300 ${
          highlighted
            ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40 shadow-glow'
            : project.flagship
            ? 'border-[var(--border-accent)] hover:shadow-glow'
            : 'border-[var(--border-subtle)] hover:border-[var(--border-accent)]'
        }`}
      >
        {/* Subtle animated gradient accent border shimmer on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              'linear-gradient(135deg, var(--accent-surface) 0%, transparent 40%, var(--accent-surface) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Visual Schematic with Clip Reveal */}
        <div className="relative overflow-hidden bg-[#070B11] p-2 pb-0">
          <ClipReveal motionLevel={motionLevel}>
            <div className="transition-transform duration-500 group-hover:scale-[1.01]">
              <ProjectVisual project={project} />
            </div>
          </ClipReveal>
        </div>

        {/* Card Content */}
        <div className="relative z-10 p-5 sm:p-6 space-y-4 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[var(--accent-ink)] font-semibold tracking-wider flex items-center gap-1.5 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] inline-block" />
                PROJECT {project.number}
              </span>
              {project.statusBadge ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-mono font-semibold">
                  {project.statusBadge}
                </span>
              ) : (
                project.flagship && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--accent-surface)] border border-[var(--border-accent)] text-[var(--accent-ink)] text-[10px] font-mono font-semibold">
                    <Sparkles className="w-2.5 h-2.5" />
                    Flagship
                  </span>
                )
              )}
            </div>
            <span className="text-[11px] text-[var(--text-secondary)] uppercase tracking-wider font-medium font-mono truncate max-w-full">
              {project.category}
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors duration-300">
              {project.title}
            </h3>
            {project.role && (
              <p className="text-xs text-[var(--accent-ink)] font-mono mt-1 font-medium">
                Role: {project.role}
              </p>
            )}
          </div>

          <div className="space-y-2.5 flex-1">
            <p className="text-base text-[var(--text-secondary)] leading-relaxed line-clamp-2">
              {project.problem}
            </p>
            {project.outcome && (
              <p className="text-xs font-mono text-[var(--text-primary)] bg-[var(--bg-secondary)]/80 border border-[var(--border-subtle)] rounded-xl px-3 py-2 leading-snug">
                <span className="text-[var(--accent-ink)] font-semibold">Outcome: </span>
                {project.outcome}
              </p>
            )}
          </div>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, featuredWide ? 7 : 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] transition-colors"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > (featuredWide ? 7 : 5) && (
              <span className="px-2 py-1 text-[11px] font-mono rounded-lg bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                +{project.technologies.length - (featuredWide ? 7 : 5)}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="relative z-10 px-5 sm:px-6 py-4 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="wave-target inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-ink)] transition-colors group/btn cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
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
                className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-all"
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
                className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-all"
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
                className="p-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-all"
                title="GitHub Repository"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
};

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SPRING_EASE } from '../Motion/MotionPrimitives';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigateProject?: (direction: 'prev' | 'next') => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNavigateProject,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const clientLayer = project.technologies.slice(0, 2);
  const coreLayer = project.technologies.slice(2, 5);
  const infraLayer = project.technologies.slice(5);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto backdrop-blur-xl"
        style={{ backgroundColor: 'var(--modal-backdrop)' }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div
          className="fixed inset-0 -z-10"
          onClick={onClose}
          aria-hidden="true"
        />

        <motion.div
          ref={dialogRef}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.28, ease: SPRING_EASE }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[var(--bg-card)] border border-[var(--border-strong)] rounded-2xl sm:rounded-3xl shadow-2xl text-left"
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-3 p-5 sm:p-6 bg-[var(--bg-card)]/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--accent-surface)] border border-[var(--border-accent)] text-[var(--accent-ink)] font-semibold shrink-0">
                PROJECT {project.number}
              </span>
              {project.statusBadge && (
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold shrink-0">
                  {project.statusBadge}
                </span>
              )}
              <div className="min-w-0">
                <h2
                  id="project-modal-title"
                  className="font-display text-lg sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight truncate"
                >
                  {project.title}
                </h2>
                <p className="text-xs text-[var(--text-secondary)] font-mono truncate">
                  {project.category}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onNavigateProject && (
                <div className="hidden sm:flex items-center gap-1 mr-1">
                  <button
                    type="button"
                    onClick={() => onNavigateProject('prev')}
                    className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
                    aria-label="Previous project"
                    title="Previous project"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateProject('next')}
                    className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
                    aria-label="Next project"
                    title="Next project"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold transition-colors"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-5 sm:p-8 space-y-8">
            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-lg bg-[#070B11]">
              <ProjectVisual project={project} />
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[var(--accent-ink)] shrink-0 mt-0.5" />
              <p className="text-base text-[var(--text-primary)] leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                  Technical Challenge
                </span>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  Engineering Solution
                </span>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Interactive Pipeline Architecture Diagram */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)] font-semibold flex items-center gap-2">
                <Layers className="w-4 h-4 text-[var(--accent-ink)]" />
                System Architecture Pipeline
              </h3>
              <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                  <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-accent)]">
                    <span className="text-[10px] font-mono text-[var(--accent-ink)] uppercase block mb-1">
                      01 · Interface / Edge
                    </span>
                    <p className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                      {clientLayer.join(' · ') || 'Client UI'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                    <span className="text-[10px] font-mono text-[var(--accent-ink)] uppercase block mb-1">
                      02 · Core Logic &amp; AI
                    </span>
                    <p className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                      {coreLayer.join(' · ') || 'API Pipeline'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                    <span className="text-[10px] font-mono text-[var(--accent-ink)] uppercase block mb-1">
                      03 · Data &amp; Infra
                    </span>
                    <p className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                      {infraLayer.join(' · ') || 'Cloud Persistence'}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-mono pt-2 border-t border-[var(--border-subtle)]">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Key System Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feat, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] flex items-start gap-2.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Engineering Contribution */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card-subtle)] border border-[var(--border-accent)] space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                My Personal Engineering Contribution
              </h3>
              <ul className="space-y-2 pt-1">
                {project.myContribution.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer CTAs */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold transition-colors"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                    <span>Google Play</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

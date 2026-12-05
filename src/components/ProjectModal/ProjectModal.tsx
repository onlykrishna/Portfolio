import React, { useEffect, useRef } from 'react';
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
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button on open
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto backdrop-blur-xl"
      style={{ backgroundColor: 'var(--modal-backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop click handler */}
      <div
        className="fixed inset-0 -z-10"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[var(--bg-card)] border border-[var(--border-strong)] rounded-2xl sm:rounded-3xl shadow-2xl text-left filter-enter"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 p-5 sm:p-6 bg-[var(--bg-card)]/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--accent-surface)] border border-[var(--border-accent)] text-[var(--accent-ink)] font-semibold shrink-0">
              PROJECT {project.number}
            </span>
            <div className="min-w-0">
              <h2 id="project-modal-title" className="text-lg sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight truncate">
                {project.title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] font-mono truncate">
                {project.category}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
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
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold hover:text-[var(--accent-ink)] hover:border-[var(--border-accent)] transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5 text-[var(--accent-ink)]" />
                <span>Play Store</span>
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
          {/* Visual Demonstration Banner */}
          <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] shadow-lg bg-[#080B0A]">
            <ProjectVisual project={project} />
          </div>

          {/* Quick Summary / Tagline */}
          <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[var(--accent-ink)] shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* 1. Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                The Problem
              </span>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#65a30d] dark:bg-[#B7F34A]" />
                The Solution &amp; Approach
              </span>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* 2. Key Features */}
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

          {/* 3. Personal Engineering Contribution */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card-subtle)] border border-[var(--border-accent)] space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--accent-ink)] font-semibold flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              My Personal Engineering Contribution
            </h3>
            <p className="text-xs text-[var(--text-secondary)] italic">
              Specific architectural layers, models, and systems authored and integrated by Krishna:
            </p>
            <ul className="space-y-2 pt-1">
              {project.myContribution.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#65a30d] dark:bg-[#B7F34A] mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Architecture & Workflow */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)] font-semibold flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--accent-ink)]" />
              Architecture &amp; Data Pipeline
            </h3>
            <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-mono">
              {project.architecture}
            </div>
          </div>

          {/* 5. Complete Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)] font-semibold">
              Technologies &amp; Libraries
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-xs font-mono rounded-xl bg-[var(--accent-surface)] text-[var(--accent-ink)] border border-[var(--border-accent)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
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
      </div>
    </div>
  );
};

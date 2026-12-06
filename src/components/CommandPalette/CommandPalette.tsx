import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  FolderGit2,
  Download,
  Palette,
  Sun,
  Moon,
  Monitor,
  Terminal,
  Mail,
  Github,
  Linkedin,
  CornerDownLeft,
  X,
} from 'lucide-react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { AccentColor, ThemeMode } from '../../hooks/useTheme';
import { SPRING_EASE } from '../Motion/MotionPrimitives';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onNavigate: (sectionId: string) => void;
  onSetThemeMode: (mode: ThemeMode) => void;
  onSetAccent: (accent: AccentColor) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  keywords: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onNavigate,
  onSetThemeMode,
  onSetAccent,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-home', group: 'Navigation', label: 'Go to Hero / Top', hint: '#home', icon: <Compass className="w-4 h-4" />, keywords: 'home hero top', action: () => onNavigate('home') },
      { id: 'nav-about', group: 'Navigation', label: 'Go to About & Journey', hint: '#about', icon: <Compass className="w-4 h-4" />, keywords: 'about bio education stats', action: () => onNavigate('about') },
      { id: 'nav-universe', group: 'Navigation', label: 'Explore Technology Universe', hint: '#expertise', icon: <Compass className="w-4 h-4" />, keywords: 'skills tech universe flutter react node', action: () => onNavigate('expertise') },
      { id: 'nav-projects', group: 'Navigation', label: 'Explore Featured Projects', hint: '#projects', icon: <FolderGit2 className="w-4 h-4" />, keywords: 'projects work portfolio case study', action: () => onNavigate('projects') },
      { id: 'nav-experience', group: 'Navigation', label: 'View Experience Timeline', hint: '#experience', icon: <Compass className="w-4 h-4" />, keywords: 'experience aeologic grazitti career', action: () => onNavigate('experience') },
      { id: 'nav-terminal', group: 'Navigation', label: 'Open Developer Terminal', hint: '#terminal', icon: <Terminal className="w-4 h-4" />, keywords: 'cli terminal shell commands', action: () => onNavigate('terminal') },
      { id: 'nav-github', group: 'Navigation', label: 'View Live GitHub Activity', hint: '#github', icon: <Github className="w-4 h-4" />, keywords: 'github repos open source', action: () => onNavigate('github') },
      { id: 'nav-contact', group: 'Navigation', label: 'Go to Contact Section', hint: '#contact', icon: <Mail className="w-4 h-4" />, keywords: 'contact email hire message', action: () => onNavigate('contact') },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects & Case Studies',
      label: `${p.title} — ${p.category}`,
      hint: 'Case Study',
      icon: <FolderGit2 className="w-4 h-4" />,
      keywords: `${p.title} ${p.category} ${p.technologies.join(' ')}`,
      action: () => onSelectProject(p),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Verified Resume (PDF)',
        hint: 'PDF',
        icon: <Download className="w-4 h-4" />,
        keywords: 'resume cv pdf download',
        action: () => {
          const link = document.createElement('a');
          link.href = '/Krishna_Maurya_Resume.pdf';
          link.download = 'Krishna_Maurya_Resume.pdf';
          link.click();
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile (@onlykrishna)',
        hint: 'External',
        icon: <Github className="w-4 h-4" />,
        keywords: 'github external profile',
        action: () => window.open('https://github.com/onlykrishna', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: <Linkedin className="w-4 h-4" />,
        keywords: 'linkedin external profile',
        action: () => window.open('https://www.linkedin.com/in/krishna-maurya-77650a22b/', '_blank', 'noopener,noreferrer'),
      },
    ];

    const themeItems: CommandItem[] = [
      { id: 'th-dark', group: 'Theme & Accent', label: 'Theme: Dark Mode', hint: 'Obsidian', icon: <Moon className="w-4 h-4" />, keywords: 'theme dark', action: () => onSetThemeMode('dark') },
      { id: 'th-light', group: 'Theme & Accent', label: 'Theme: Light Mode', hint: 'Daylight', icon: <Sun className="w-4 h-4" />, keywords: 'theme light', action: () => onSetThemeMode('light') },
      { id: 'th-system', group: 'Theme & Accent', label: 'Theme: Follow System', hint: 'Auto', icon: <Monitor className="w-4 h-4" />, keywords: 'theme system auto', action: () => onSetThemeMode('system') },
      { id: 'ac-cyan', group: 'Theme & Accent', label: 'Accent: Electric Cyan', hint: 'Default', icon: <Palette className="w-4 h-4" />, keywords: 'accent color cyan', action: () => onSetAccent('cyan') },
      { id: 'ac-blue', group: 'Theme & Accent', label: 'Accent: Electric Blue', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color blue', action: () => onSetAccent('blue') },
      { id: 'ac-violet', group: 'Theme & Accent', label: 'Accent: Electric Violet', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color violet purple', action: () => onSetAccent('violet') },
      { id: 'ac-mono', group: 'Theme & Accent', label: 'Accent: Minimal Monochrome', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color monochrome minimal', action: () => onSetAccent('mono') },
      { id: 'ac-lime', group: 'Theme & Accent', label: 'Accent: Signature Lime', hint: 'Color', icon: <Palette className="w-4 h-4" />, keywords: 'accent color lime green', action: () => onSetAccent('lime') },
    ];

    return [...navItems, ...projectItems, ...actionItems, ...themeItems];
  }, [onNavigate, onSelectProject, onSetThemeMode, onSetAccent]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        it.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4 backdrop-blur-md"
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div className="fixed inset-0 -z-10" onClick={onClose} aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: SPRING_EASE }}
            className="w-full max-w-2xl rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--accent-ink)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, section, or theme..."
                aria-label="Search commands"
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors ${
                        active
                          ? 'bg-[var(--accent-surface)] text-[var(--text-primary)] border border-[var(--border-accent)]'
                          : 'text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-secondary)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={active ? 'text-[var(--accent-ink)]' : 'text-[var(--text-muted)]'}>
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium truncate">{item.label}</p>
                          <p className="text-[10px] font-mono text-[var(--text-muted)]">{item.group}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[var(--text-muted)] shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="py-10 text-center text-xs font-mono text-[var(--text-muted)]">
                  No commands match "{query}". Try "flutter", "resume", "dark", or "terminal".
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="w-3 h-3" /> Select
                </span>
                <span>↑↓ Navigate</span>
                <span>ESC Close</span>
              </div>
              <span>@onlykrishna</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

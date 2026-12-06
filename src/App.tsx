import React, { useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { projects } from './data/projects';
import { Project } from './types';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Navbar } from './components/Navbar/Navbar';
import { CommandPalette } from './components/CommandPalette/CommandPalette';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Expertise } from './sections/Expertise/Expertise';
import { Projects } from './sections/Projects/Projects';
import { Experience } from './sections/Experience/Experience';
import { Achievements } from './sections/Achievements/Achievements';
import { DeveloperTerminal } from './sections/Terminal/DeveloperTerminal';
import { GitHubSection } from './sections/GitHub/GitHubSection';
import { Contact } from './sections/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { ProjectModal } from './components/ProjectModal/ProjectModal';
import { PortfolioAssistant } from './components/PortfolioAssistant/PortfolioAssistant';

const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'projects',
  'experience',
  'achievements',
  'terminal',
  'github',
  'contact',
];

export const App: React.FC = () => {
  const activeSection = useActiveSection(SECTION_IDS, 110);
  const {
    theme,
    themeMode,
    setThemeMode,
    accent,
    setAccent,
    motionLevel,
    setMotionLevel,
  } = useTheme();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Mouse spotlight CSS coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Support shareable #project/<id> URLs
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '');
        const match = projects.find((p) => p.id === id);
        if (match) setSelectedProject(match);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#project/${project.id}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }
  }, []);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const idx = projects.findIndex((p) => p.id === selectedProject.id);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % projects.length
          : (idx - 1 + projects.length) % projects.length;
      handleSelectProject(projects[nextIdx]);
    },
    [selectedProject, handleSelectProject]
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 88;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      window.scrollTo({
        top: id === 'home' ? 0 : elementRect - bodyRect - offset,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <MotionConfig reducedMotion={motionLevel === 'minimal' ? 'always' : 'user'}>
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-hidden selection:bg-[var(--accent)]/25 selection:text-[var(--accent-ink)] transition-colors duration-300">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[150] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent)] focus:text-[var(--accent-contrast)] focus:font-semibold focus:text-xs"
        >
          Skip to content
        </a>

        {/* Custom Desktop Cursor */}
        <CustomCursor motionLevel={motionLevel} />

        {/* Interactive Cursor Ambient Spotlight */}
        <div className="fixed inset-0 spotlight-overlay z-30 pointer-events-none" aria-hidden="true" />

        {/* Floating Glass Navigation */}
        <Navbar
          activeSection={activeSection}
          theme={theme}
          themeMode={themeMode}
          onSetThemeMode={setThemeMode}
          accent={accent}
          onSetAccent={setAccent}
          motionLevel={motionLevel}
          onSetMotionLevel={setMotionLevel}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
        />

        {/* Command Palette (Ctrl+K / Cmd+K) */}
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onSelectProject={handleSelectProject}
          onNavigate={scrollToSection}
          onSetThemeMode={setThemeMode}
          onSetAccent={setAccent}
        />

        {/* Main Sections */}
        <main className="relative z-10">
          <Hero theme={theme} accent={accent} motionLevel={motionLevel} />
          <About motionLevel={motionLevel} />
          <Expertise motionLevel={motionLevel} onSelectProject={handleSelectProject} />
          <Projects motionLevel={motionLevel} onSelectProject={handleSelectProject} />
          <Experience motionLevel={motionLevel} />
          <Achievements motionLevel={motionLevel} />
          <DeveloperTerminal
            motionLevel={motionLevel}
            onNavigate={scrollToSection}
            onSelectProject={handleSelectProject}
            onSetThemeMode={setThemeMode}
          />
          <GitHubSection motionLevel={motionLevel} />
          <Contact motionLevel={motionLevel} />
        </main>

        <Footer theme={theme} />

        {/* Project Case Study View / Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
          onNavigateProject={handleNavigateProject}
        />

        {/* Optional Grounded AI Portfolio Assistant */}
        <PortfolioAssistant />
      </div>
    </MotionConfig>
  );
};

export default App;

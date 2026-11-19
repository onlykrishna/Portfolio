import React, { useEffect } from 'react';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Expertise } from './sections/Expertise/Expertise';
import { Experience } from './sections/Experience/Experience';
import { Projects } from './sections/Projects/Projects';
import { Achievements } from './sections/Achievements/Achievements';
import { Contact } from './sections/Contact/Contact';
import { Footer } from './components/Footer/Footer';

const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'experience',
  'projects',
  'achievements',
  'contact'
];

export const App: React.FC = () => {
  const activeSection = useActiveSection(SECTION_IDS, 100);

  // Mouse spotlight tracker
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll-reveal: watch .reveal, .reveal-left, .reveal-scale elements
  useEffect(() => {
    const revealEls = document.querySelectorAll<HTMLElement>('.reveal, .reveal-left, .reveal-scale');
    if (!revealEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080B0A] text-[#F5F7F5] relative selection:bg-[#B7F34A]/20 selection:text-[#B7F34A]">
      {/* Interactive cursor ambient spotlight matching Aswin Panengal */}
      <div className="fixed inset-0 spotlight-overlay z-30 pointer-events-none" />

      {/* Sticky Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
};

export default App;

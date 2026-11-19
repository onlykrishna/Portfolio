import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';
import { CrowdScene } from './CrowdScene';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exploreLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#080B0A] text-[#f8f7f4] pt-14 sm:pt-20 pb-0 overflow-hidden border-t border-white/[0.08]">
      {/* ── Top Section: 3-Column Identity & Navigation ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          
          {/* Col 1: Identity & Subtitle (4 cols) */}
          <div className="md:col-span-4 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f8f7f4] tracking-tight">
              Krishna<span className="text-[#B7F34A]">.</span>
            </h2>
            <p className="text-sm text-[#b5b5b5] leading-relaxed font-sans">
              Software Engineer &amp;<br />
              AI / Full-Stack Developer.
            </p>
          </div>

          {/* Col 2: Explore Navigation (5 cols) */}
          <nav aria-label="Footer navigation" className="md:col-span-5 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[#b5b5b5] font-semibold">
              Explore
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="wave-target text-sm text-[#f8f7f4] hover:text-[#B7F34A] transition-colors inline-block"
                >
                  <WaveText text={link.label} />
                </a>
              ))}
            </div>
          </nav>

          {/* Col 3: Get in Touch & Copyright (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-[#b5b5b5] font-semibold">
              Get in touch
            </p>
            <div className="space-y-2">
              <a
                href="mailto:krishnamaurya2204@gmail.com"
                className="wave-target text-sm text-[#f8f7f4] hover:text-[#B7F34A] transition-colors inline-flex items-center gap-1.5"
              >
                <WaveText text="krishnamaurya2204@gmail.com" />
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B7F34A]" />
              </a>

              <span className="text-xs text-[#b5b5b5] block pt-1 font-mono">
                &copy; {currentYear} Krishna Maurya
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* ── Middle Row: "See you around." & "Back to top ↑" ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between pb-6 sm:pb-8">
        <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f8f7f4]">
          See you around<span className="text-[#B7F34A]">.</span>
        </h3>

        <button
          onClick={scrollToTop}
          className="wave-target inline-flex items-center gap-2 text-sm text-[#f8f7f4] hover:text-[#B7F34A] transition-colors group/top cursor-pointer font-sans"
          aria-label="Back to top"
        >
          <WaveText text="Back to top" />
          <ArrowUp className="w-4 h-4 text-[#B7F34A] group-hover/top:-translate-y-1 transition-transform" />
        </button>
      </div>

      {/* ── Signature Full-Width Interactive Crowd Scene (Bengaluru Church Street) ── */}
      <CrowdScene />

      {/* ── Bottom Caption Row ── */}
      <div className="w-full bg-[#080B0A] border-t border-white/[0.08] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <small className="text-[11px] font-mono text-[#A1AAA3] tracking-wide">
            Finally, some traffic on my website.
          </small>
        </div>
      </div>
    </footer>
  );
};
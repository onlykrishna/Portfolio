import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { WaveText } from '../WaveText/WaveText';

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
    <footer className="relative bg-[#080B0A] text-[#A1AAA3] pt-16 sm:pt-20 pb-0 overflow-hidden border-t border-white/[0.06]">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-48 bg-[#B7F34A]/[0.03] rounded-full blur-[100px] pointer-events-none" />

      {/* ── Main Top Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top 3-Column Grid matching Aswin Panengal */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start mb-16">
          
          {/* Col 1: Identity & Subtitle (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Krishna<span className="text-[#B7F34A]">.</span>
            </h3>
            <p className="text-sm font-mono text-[#A1AAA3] leading-relaxed">
              Software Engineer &amp;<br />
              AI / Full-Stack Developer.
            </p>
            <p className="text-xs text-white/40 max-w-xs leading-relaxed pt-1">
              Designing, architecting, and delivering production software products with precision and purpose.
            </p>
          </div>

          {/* Col 2: Explore Navigation in Wrapped Rows (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-white/50 font-semibold block">
              Explore
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="wave-target text-sm text-[#A1AAA3] hover:text-[#B7F34A] transition-colors inline-block"
                >
                  <WaveText text={link.label} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Get in touch & Socials (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-white/50 font-semibold block">
              Get in touch
            </span>
            <div className="space-y-2">
              <a
                href="mailto:krishnamaurya2204@gmail.com"
                className="wave-target text-sm text-[#A1AAA3] hover:text-[#B7F34A] transition-colors inline-flex items-center gap-1.5"
              >
                <WaveText text="krishnamaurya2204@gmail.com" />
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B7F34A]" />
              </a>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://github.com/onlykrishna"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-[#141B17] border border-white/[0.08] text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/krishna-maurya-77650a22b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-[#141B17] border border-white/[0.08] text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:krishnamaurya2204@gmail.com"
                  aria-label="Email"
                  className="p-2 rounded-lg bg-[#141B17] border border-white/[0.08] text-[#A1AAA3] hover:text-[#B7F34A] hover:border-[#B7F34A]/40 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <p className="text-xs font-mono text-white/40 pt-1">
                &copy; {currentYear} Krishna Maurya
              </p>
            </div>
          </div>

        </div>

        {/* ── "See you around." & "Back to top" Row ── */}
        <div className="flex items-center justify-between pt-8 pb-12 border-t border-white/[0.07]">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            See you around<span className="text-[#B7F34A]">.</span>
          </h2>

          <button
            onClick={scrollToTop}
            className="wave-target inline-flex items-center gap-2 text-sm font-mono text-[#A1AAA3] hover:text-[#B7F34A] transition-colors group/top cursor-pointer"
            aria-label="Back to top"
          >
            <WaveText text="Back to top" />
            <ArrowUp className="w-4 h-4 text-[#B7F34A] group-hover/top:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>

      {/* ── Signature Bottom Banner (Aswin Panengal Crowd & Watermark Scene) ── */}
      <div className="w-full bg-[#E5E7EB] text-[#111827] pt-12 pb-6 px-4 relative overflow-hidden select-none">
        {/* Giant Watermark Background Name: KRISHNA. */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[17vw] font-black uppercase text-black/[0.06] tracking-tighter leading-none whitespace-nowrap">
            KRISHNA.
          </span>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
          {/* Stylized Pedestrian Crowd Silhouette / Architectural Line Art */}
          <div className="w-full h-28 sm:h-36 flex items-end justify-center overflow-hidden">
            <svg 
              viewBox="0 0 1200 160" 
              className="w-full h-full object-cover max-w-5xl opacity-80"
              preserveAspectRatio="xMidYMax meet"
            >
              {/* Silhouette Crowd Figures */}
              <g fill="#1F2937">
                {/* Person 1 */}
                <circle cx="80" cy="50" r="14" />
                <path d="M60 80 Q80 70 100 80 L105 160 L55 160 Z" />
                {/* Person 2 */}
                <circle cx="160" cy="40" r="16" />
                <path d="M135 75 Q160 65 185 75 L190 160 L130 160 Z" />
                {/* Person 3 */}
                <circle cx="240" cy="55" r="13" />
                <path d="M220 85 Q240 75 260 85 L265 160 L215 160 Z" />
                {/* Person 4 */}
                <circle cx="330" cy="42" r="15" />
                <path d="M305 78 Q330 68 355 78 L360 160 L300 160 Z" />
                {/* Person 5 */}
                <circle cx="420" cy="52" r="14" />
                <path d="M400 82 Q420 72 440 82 L445 160 L395 160 Z" />
                {/* Person 6 (Krishna Center with Accent) */}
                <circle cx="600" cy="30" r="18" fill="#111827" />
                <circle cx="594" cy="28" r="4" fill="#B7F34A" />
                <circle cx="606" cy="28" r="4" fill="#B7F34A" />
                <path d="M570 70 Q600 58 630 70 L635 160 L565 160 Z" fill="#111827" />
                {/* Person 7 */}
                <circle cx="700" cy="48" r="15" />
                <path d="M675 80 Q700 70 725 80 L730 160 L670 160 Z" />
                {/* Person 8 */}
                <circle cx="790" cy="38" r="16" />
                <path d="M765 74 Q790 64 815 74 L820 160 L760 160 Z" />
                {/* Person 9 */}
                <circle cx="880" cy="52" r="13" />
                <path d="M860 82 Q880 72 900 82 L905 160 L855 160 Z" />
                {/* Person 10 */}
                <circle cx="970" cy="44" r="15" />
                <path d="M945 76 Q970 66 995 76 L1000 160 L940 160 Z" />
                {/* Person 11 */}
                <circle cx="1060" cy="50" r="14" />
                <path d="M1040 80 Q1060 70 1080 80 L1085 160 L1035 160 Z" />
                {/* Person 12 */}
                <circle cx="1140" cy="42" r="15" />
                <path d="M1115 75 Q1140 65 1165 75 L1170 160 L1110 160 Z" />
              </g>
            </svg>
          </div>

          {/* Bottom witty quote matching Aswin */}
          <p className="text-[11px] font-mono text-neutral-600 mt-3 tracking-wide">
            Finally, some traffic on my website.
          </p>
        </div>
      </div>
    </footer>
  );
};

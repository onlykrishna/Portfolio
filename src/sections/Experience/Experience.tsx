import React from 'react';
import { Timeline } from '../../components/Timeline/Timeline';
import { Award } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#080B0A] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 reveal">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
              Career Trajectory
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Professional Experience.
            </h2>
            <p className="text-sm sm:text-base text-[#A1AAA3] max-w-xl">
              Consistent promotion from Intern to Associate Software Engineer at Aeologic Technologies, delivering client and internal production systems.
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#141B17] border border-white/[0.08] text-xs font-mono">
            <div className="w-2.5 h-2.5 rounded-full bg-[#B7F34A] animate-pulse" />
            <div>
              <span className="text-white font-semibold">Current Designation:</span>
              <span className="text-[#B7F34A] block">Associate Software Engineer</span>
            </div>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Timeline Column (8 cols) */}
          <div className="lg:col-span-8">
            <Timeline />
          </div>

          {/* Side Info / Promotion highlights (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-[#101512] border border-white/[0.08] space-y-4 shadow-card">
              <div className="flex items-center gap-3 pb-3 border-b border-white/[0.06]">
                <div className="p-2 rounded-xl bg-[#141B17] text-[#B7F34A] border border-white/10">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Engineering Growth</h3>
                  <p className="text-[11px] font-mono text-[#A1AAA3]">Merit-Based Progression</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-[#A1AAA3] leading-relaxed">
                <p>
                  Transitioned through three successive designations at <strong className="text-white">Aeologic Technologies</strong>:
                </p>
                
                <div className="space-y-2 border-l-2 border-[#B7F34A]/40 pl-3">
                  <div className="text-white font-semibold flex items-center justify-between">
                    <span>1. Associate Software Engineer</span>
                    <span className="text-[#B7F34A] font-mono text-[10px]">Aug 2026 – Present</span>
                  </div>
                  <p className="text-[11px] text-[#A1AAA3]">
                    Leading AI integration, LLM pipelines, and production Flutter architectures.
                  </p>

                  <div className="text-white font-semibold flex items-center justify-between pt-1">
                    <span>2. Software Engineer Trainee</span>
                    <span className="text-white/60 font-mono text-[10px]">Aug 2025 – Jul 2026</span>
                  </div>
                  <p className="text-[11px] text-[#A1AAA3]">
                    Production Flutter apps, BLoC/Cubit, REST APIs, and Firebase backend integration.
                  </p>

                  <div className="text-white font-semibold flex items-center justify-between pt-1">
                    <span>3. Software Engineer Intern</span>
                    <span className="text-white/60 font-mono text-[10px]">Mar 2025 – Aug 2025</span>
                  </div>
                  <p className="text-[11px] text-[#A1AAA3]">
                    Cross-platform Flutter components and mobile API optimization.
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.04]">
                  <div className="text-white font-semibold flex items-center justify-between">
                    <span>Prior: Grazitti Interactive</span>
                    <span className="text-white/60 font-mono text-[10px]">Jan – Mar 2025</span>
                  </div>
                  <p className="text-[11px] text-[#A1AAA3] mt-1">
                    Full Stack Developer Intern — React, Node, Express, MongoDB online assessment engine.
                  </p>
                </div>
              </div>
            </div>

            {/* Engineering Standards Card */}
            <div className="p-6 rounded-2xl bg-[#141B17] border border-white/[0.06] space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#B7F34A] font-semibold">
                Daily Engineering Practices
              </h4>
              <ul className="space-y-2 text-xs text-[#A1AAA3]">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] mt-1.5 shrink-0" />
                  <span>Strict code reviews and Git branch protection workflows</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] mt-1.5 shrink-0" />
                  <span>Modular Clean Architecture separating UI, Domain, and Data layers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] mt-1.5 shrink-0" />
                  <span>Memory leak profiling &amp; 60fps jank-free mobile performance audits</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] mt-1.5 shrink-0" />
                  <span>Strict type safety across TypeScript, Dart, and Python Type Hints</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

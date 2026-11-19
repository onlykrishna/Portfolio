import React, { useState } from 'react';
import { skillCategories } from '../../data/skills';
import { 
  Cpu, 
  Smartphone, 
  Server, 
  Layout, 
  Database, 
  Wrench, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Expertise: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'ai': return <Cpu className="w-5 h-5 text-[#B7F34A]" />;
      case 'mobile': return <Smartphone className="w-5 h-5 text-[#B7F34A]" />;
      case 'backend': return <Server className="w-5 h-5 text-[#B7F34A]" />;
      case 'frontend': return <Layout className="w-5 h-5 text-[#B7F34A]" />;
      case 'databases': return <Database className="w-5 h-5 text-[#B7F34A]" />;
      case 'tools': return <Wrench className="w-5 h-5 text-[#B7F34A]" />;
      default: return <Sparkles className="w-5 h-5 text-[#B7F34A]" />;
    }
  };

  const displayedCategories = activeCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(c => c.id === activeCategory);

  const getGridClasses = () => {
    if (displayedCategories.length === 1) {
      return 'max-w-xl mx-auto w-full';
    }
    if (displayedCategories.length === 2) {
      return 'grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 w-full';
    }
    return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full';
  };

  return (
    <section id="expertise" className="py-20 sm:py-28 bg-[#080B0A] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 reveal">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
              Core Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Technical Expertise.
            </h2>
            <p className="text-sm sm:text-base text-[#A1AAA3] max-w-xl">
              Proven frameworks, languages, and distributed systems applied across real-world production products.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#141B17] rounded-2xl border border-white/[0.08]">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                  : 'text-[#A1AAA3] hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#B7F34A] text-[#080B0A] font-bold shadow-glow-sm'
                    : 'text-[#A1AAA3] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Responsive Categories Grid */}
        <div className={getGridClasses()}>
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-[#141B17] border border-white/[0.08] hover:border-[#B7F34A]/50 transition-colors duration-300 flex flex-col justify-between group shadow-card hover:shadow-[0_0_24px_rgba(183,243,74,0.12)] h-full relative"
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#080B0A] border border-white/10 group-hover:border-[#B7F34A]/40 transition-colors">
                        {getCategoryIcon(category.id)}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white group-hover:text-[#B7F34A] transition-colors">
                          {category.name}
                        </h3>
                        <span className="text-[10px] font-mono text-[#B7F34A]/80 uppercase tracking-wider">
                          {category.subtitle}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#A1AAA3] leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skills list with absolute non-shifting tooltips */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group/skill relative px-2.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-colors cursor-default ${
                          skill.highlight
                            ? 'bg-[#080B0A] text-[#F5F7F5] border border-[#B7F34A]/30 hover:border-[#B7F34A]'
                            : 'bg-[#080B0A]/70 text-[#A1AAA3] border border-white/[0.05] hover:border-white/20'
                        }`}
                      >
                        {skill.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#B7F34A] shrink-0" />
                        )}
                        <span>{skill.name}</span>

                        {/* Floating tooltip that never shifts card layout */}
                        {skill.relatedProject && (
                          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-200 z-30 whitespace-nowrap text-[9px] text-[#B7F34A] bg-[#101512] px-2 py-0.5 rounded-md border border-[#B7F34A]/30 shadow-lg">
                            {skill.relatedProject}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom tag */}
                <div className="pt-5 mt-4 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-[#A1AAA3]">
                  <span>{category.skills.length} core technologies</span>
                  <span className="text-[#B7F34A] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Verified in Code
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

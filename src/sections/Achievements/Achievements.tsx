import React from 'react';
import { achievements } from '../../data/achievements';
import { 
  Award, 
  ExternalLink, 
  Trophy, 
  Smartphone, 
  Cloud, 
  CheckCircle,
  Binary
} from 'lucide-react';

export const Achievements: React.FC = () => {
  const getBadgeIcon = (category: string) => {
    switch (category) {
      case 'Certification':
        return <Cloud className="w-5 h-5 text-[#B7F34A]" />;
      case 'Competition':
        return <Trophy className="w-5 h-5 text-amber-400" />;
      case 'App Store':
        return <Smartphone className="w-5 h-5 text-emerald-400" />;
      case 'Hackathon':
        return <Binary className="w-5 h-5 text-purple-400" />;
      default:
        return <Award className="w-5 h-5 text-[#B7F34A]" />;
    }
  };

  return (
    <section id="achievements" className="py-20 sm:py-28 bg-[#080B0A] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12 sm:mb-16 reveal">
          <span className="font-mono text-xs uppercase tracking-wider text-[#B7F34A] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B7F34A]" />
            Honors &amp; Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Achievements &amp; Certifications.
          </h2>
          <p className="text-sm sm:text-base text-[#A1AAA3] max-w-xl">
            Verified academic excellence, elite competitive ratings, cloud credentials, and published software assets.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#141B17] border border-white/[0.07] hover:border-[#B7F34A]/40 transition-all duration-300 flex flex-col justify-between group shadow-card hover:shadow-glow"
            >
              <div className="space-y-4">
                {/* Top bar */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <div className="p-2.5 rounded-xl bg-[#080B0A] border border-white/10 group-hover:border-[#B7F34A]/30 transition-colors">
                    {getBadgeIcon(item.category)}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#B7F34A]/10 text-[#B7F34A] border border-[#B7F34A]/25 font-semibold">
                    {item.badge}
                  </span>
                </div>

                {/* Title & Issuer */}
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#B7F34A] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#A1AAA3] mt-1.5">
                    <span className="text-white/80">{item.issuer}</span>
                    <span className="text-white/30">•</span>
                    <span className="text-[#B7F34A]">{item.dateOrYear}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[#A1AAA3] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Action / Link */}
              <div className="pt-4 mt-4 border-t border-white/[0.04] flex items-center justify-between text-xs font-mono">
                <span className="text-white/50">{item.category}</span>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#B7F34A] hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1 text-white/40">
                    <CheckCircle className="w-3 h-3 text-[#B7F34A]" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

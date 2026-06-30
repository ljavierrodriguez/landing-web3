import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Zap, Users, Gem } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export const Features: React.FC = () => {
  const { t } = useLanguage();
  const featureList = [
    {
      icon: Shield,
      title: t.features.secTitle,
      description: t.features.secDesc,
      glowColor: 'group-hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]',
    },
    {
      icon: Zap,
      title: t.features.speedTitle,
      description: t.features.speedDesc,
      glowColor: 'group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]',
    },
    {
      icon: Users,
      title: t.features.govTitle,
      description: t.features.govDesc,
      glowColor: 'group-hover:shadow-[0_0_20px_rgba(217,70,239,0.15)]',
    },
    {
      icon: Gem,
      title: t.features.perksTitle,
      description: t.features.perksDesc,
      glowColor: 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]',
    },
    {
      icon: Sparkles,
      title: t.features.aestheticsTitle,
      description: t.features.aestheticsDesc,
      glowColor: 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]',
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background glow orb */}
      <div className="absolute top-[50%] left-[5%] w-[400px] h-[400px] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold text-accent uppercase tracking-widest">{t.features.tag}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            {t.features.headline}
          </h2>
          <p className="text-base text-white/50">
            {t.features.description}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureList.map((feat, index) => {
            const Icon = feat.icon;
            // The last item spans full width on md screen, or center alignment
            const isLast = index === featureList.length - 1;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`glass-panel rounded-2xl p-6 md:p-8 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 ${feat.glowColor} ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-white/70 group-hover:text-white group-hover:bg-white/[0.05] transition-all duration-300 mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

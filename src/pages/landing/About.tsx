import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Zap, KeyRound } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export const About: React.FC = () => {
  const { t } = useLanguage();
  const cards = [
    {
      icon: KeyRound,
      title: t.about.keysTitle,
      description: t.about.keysDesc,
    },
    {
      icon: ShieldCheck,
      title: t.about.protectionTitle,
      description: t.about.protectionDesc,
    },
    {
      icon: Cpu,
      title: t.about.trackingTitle,
      description: t.about.trackingDesc,
    },
    {
      icon: Zap,
      title: t.about.abstractionTitle,
      description: t.about.abstractionDesc,
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Decorative gradient blur */}
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full bg-secondary/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-xs font-semibold text-primary uppercase tracking-widest"
          >
            {t.about.tag}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
          >
            {t.about.headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
            className="text-base text-white/50 leading-relaxed"
          >
            {t.about.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel-glow rounded-3xl p-8 hover:border-primary/40 transition-colors duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:text-accent transition-all duration-300 mb-6">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

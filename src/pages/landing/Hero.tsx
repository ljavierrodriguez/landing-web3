import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { ChevronRight, Shield, Users, Database } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  } as const;


  const stats = [
    { label: t.hero.statSecure, value: '48k+', icon: Users },
    { label: t.hero.statVolume, value: '$240M+', icon: Database },
    { label: t.hero.statUptime, value: '99.99%', icon: Shield },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-bg-dark">
      {/* Background Neon Glow Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-primary/10 glow-orb-1 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[400px] md:w-[700px] h-[400px] md:h-[700px] rounded-full bg-secondary/10 glow-orb-2 pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-bg radial-fade pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Announcement tag */}
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02] text-xs text-white/70 hover:border-white/10 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>{t.hero.announcement}</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto"
          >
            {t.hero.headlinePre}
            <span className="bg-linear-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              {t.hero.headlineGradient}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            {t.hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              variant="primary" 
              size="lg" 
              glow 
              onClick={scrollToRegister}
              className="w-full sm:w-auto"
            >
              {t.hero.ctaPrimary}
            </Button>
            <Button 
              variant="secondary" 
              size="lg" 
              onClick={() => {}} 
              className="w-full sm:w-auto border-white/5"
            >
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>

          {/* Stats Section */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index} 
                  className="glass-panel rounded-2xl p-6 flex items-center gap-4 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-primary group-hover:text-accent transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-white tracking-tight">{stat.value}</div>
                    <div className="text-xs text-white/40 font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

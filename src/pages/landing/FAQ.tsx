import React from 'react';
import { Accordion } from '../../components/ui/Accordion';
import { useLanguage } from '../../hooks/useLanguage';

export const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const faqItems = [
    {
      title: t.faq.q1,
      content: t.faq.a1,
    },
    {
      title: t.faq.q2,
      content: t.faq.a2,
    },
    {
      title: t.faq.q3,
      content: t.faq.a3,
    },
    {
      title: t.faq.q4,
      content: t.faq.a4,
    },
    {
      title: t.faq.q5,
      content: t.faq.a5,
    },
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Glow backgrounds */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-secondary/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">{t.faq.tag}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{t.faq.headline}</h2>
          <p className="text-base text-white/50">
            {t.faq.description}
          </p>
        </div>

        <Accordion items={faqItems} />
      </div>
    </section>
  );
};


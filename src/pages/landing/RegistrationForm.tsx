import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ArrowRight, User, Mail, Globe, Send, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface FormData {
  name: string;
  email: string;
  country: string;
  telegram?: string;
  discord?: string;
}

export const RegistrationForm: React.FC = () => {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const formSchema = React.useMemo(() => zod.object({
    name: zod.string().min(2, { message: t.form.validationName }),
    email: zod.string().email({ message: t.form.validationEmail }),
    country: zod.string().min(2, { message: t.form.validationCountry }),
    telegram: zod.string().optional(),
    discord: zod.string().optional(),
  }), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      country: '',
      telegram: '',
      discord: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    setErrorMessage('');
    console.log('Beta registration form data submitted:', data);
    
    // Simulate API request delay
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // 95% success rate simulation
          if (Math.random() > 0.05) {
            resolve(true);
          } else {
            reject(new Error('Network error. Please try again later.'));
          }
        }, 1500);
      });
      setStatus('success');
      reset();
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please check your credentials.');
    }
  };

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Spain', 'Mexico', 'Argentina', 'Chile', 'Colombia', 'Brazil',
    'Australia', 'Singapore', 'Japan', 'Other'
  ];

  return (
    <section id="register" className="py-24 relative overflow-hidden bg-bg-dark border-t border-white/5">
      {/* Decorative Orbs */}
      <div className="absolute top-[40%] right-[15%] w-[300px] h-[300px] rounded-full bg-accent/5 glow-orb-1 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-primary/5 glow-orb-2 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">{t.form.tag}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{t.form.headline}</h2>
          <p className="text-base text-white/50">
            {t.form.description}
          </p>
        </div>

        <div className="glass-panel-glow rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">{t.form.successTitle}</h3>
                  <p className="text-sm text-white/60 max-w-md mx-auto">
                    {t.form.successDesc}
                  </p>
                </div>
                <Button variant="secondary" onClick={() => setStatus('idle')} className="mt-4">
                  {t.form.successCta}
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-rose-300 text-sm">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">{t.form.errorPrefix}</span> {errorMessage}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider block">{t.form.labelName}</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        placeholder={t.form.placeholderName}
                        {...register('name')}
                        disabled={status === 'loading'}
                        className="w-full h-12 pl-11 pr-4 rounded-xl glass-input placeholder:text-white/20 text-sm"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-xs text-rose-400 font-medium">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider block">{t.form.labelEmail}</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                      <input
                        type="email"
                        placeholder={t.form.placeholderEmail}
                        {...register('email')}
                        disabled={status === 'loading'}
                        className="w-full h-12 pl-11 pr-4 rounded-xl glass-input placeholder:text-white/20 text-sm"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-rose-400 font-medium">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Country */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider block">{t.form.labelCountry}</label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                      <select
                        {...register('country')}
                        disabled={status === 'loading'}
                        className="w-full h-12 pl-11 pr-4 rounded-xl glass-input text-sm appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-bg-dark text-white/50">{t.form.placeholderCountry}</option>
                        {countries.map((c) => (
                          <option key={c} value={c} className="bg-bg-dark text-white">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.country && (
                      <p className="text-xs text-rose-400 font-medium">{errors.country.message}</p>
                    )}
                  </div>

                  {/* Telegram */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider block">
                      {t.form.labelTelegram} <span className="text-white/30">{t.form.optional}</span>
                    </label>
                    <div className="relative">
                      <Send className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        placeholder={t.form.placeholderTelegram}
                        {...register('telegram')}
                        disabled={status === 'loading'}
                        className="w-full h-12 pl-11 pr-4 rounded-xl glass-input placeholder:text-white/20 text-sm"
                      />
                    </div>
                  </div>

                  {/* Discord */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-semibold text-white/70 uppercase tracking-wider block">
                      {t.form.labelDiscord} <span className="text-white/30">{t.form.optional}</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        placeholder={t.form.placeholderDiscord}
                        {...register('discord')}
                        disabled={status === 'loading'}
                        className="w-full h-12 pl-11 pr-4 rounded-xl glass-input placeholder:text-white/20 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    glow
                    disabled={status === 'loading'}
                    className="h-12"
                  >
                    {status === 'loading' ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <span className="flex items-center gap-1">
                        {t.form.btnSubmit} <ArrowRight className="w-4 h-4" />
                      </span>
                    )}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};


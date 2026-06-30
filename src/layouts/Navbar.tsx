import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Menu, X, ShieldAlert, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletLoading, setWalletLoading] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConnectWallet = () => {
    if (walletConnected) {
      setWalletConnected(false);
      return;
    }
    setWalletLoading(true);
    setTimeout(() => {
      setWalletLoading(false);
      setWalletConnected(true);
    }, 1200);
  };

  const navLinks = [
    { label: t.navbar.concept, target: 'about' },
    { label: t.navbar.features, target: 'features' },
    { label: t.navbar.faq, target: 'faq' },
  ];

  const LanguageSelector = () => (
    <div className="flex items-center bg-white/[0.03] border border-white/5 rounded-xl p-[2.5px] h-9">
      <button
        onClick={() => setLanguage('en')}
        className={`px-2.5 h-full rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
          language === 'en'
            ? 'bg-primary text-white shadow-sm'
            : 'text-white/40 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('es')}
        className={`px-2.5 h-full rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
          language === 'es'
            ? 'bg-primary text-white shadow-sm'
            : 'text-white/40 hover:text-white'
        }`}
      >
        ES
      </button>
    </div>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-bg-dark/80 backdrop-blur-md border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-primary to-accent p-[1px]">
            <div className="w-full h-full rounded-xl bg-bg-dark flex items-center justify-center transition-all duration-300 group-hover:bg-bg-dark/50">
              <ShieldAlert className="w-5 h-5 text-primary group-hover:text-accent transition-colors duration-300" />
            </div>
          </div>
          <span className="text-xl font-bold bg-linear-to-r from-white via-white to-white/70 bg-clip-text text-transparent font-sans tracking-tight">
            AETHERIS
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollToSection(link.target)}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSelector />
          <Button
            variant="glass"
            size="sm"
            onClick={handleConnectWallet}
            className="border-white/10 hover:border-primary/40 relative min-w-[150px]"
          >
            {walletLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : walletConnected ? (
              <span className="flex items-center gap-1 text-emerald-400 font-mono text-xs">
                <Check className="w-3.5 h-3.5" /> 0x4f...a89d
              </span>
            ) : (
              t.common.connectWallet
            )}
          </Button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => scrollToSection('register')}
            className="flex items-center gap-1 group"
          >
            {t.common.joinBeta}
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageSelector />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white/80 hover:text-white focus:outline-none p-1 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-bg-dark border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 space-y-6 flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => scrollToSection(link.target)}
                  className="text-left text-lg font-medium text-white/70 hover:text-white py-2"
                >
                  {link.label}
                </button>
              ))}
              <hr className="border-white/5 my-2" />
              <div className="flex flex-col gap-4">
                <Button
                  variant="glass"
                  fullWidth
                  onClick={handleConnectWallet}
                  className="py-3"
                >
                  {walletLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : walletConnected ? (
                    <span className="flex items-center justify-center gap-2 text-emerald-400 font-mono text-sm">
                      <Check className="w-4 h-4" /> 0x4f...a89d {t.common.connected}
                    </span>
                  ) : (
                    t.common.connectWallet
                  )}
                </Button>
                <Button 
                  variant="primary" 
                  fullWidth 
                  onClick={() => scrollToSection('register')}
                  className="py-3"
                >
                  {t.common.joinBeta}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};


import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Heart } from 'lucide-react';
import { NavItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onNavigate: (view: 'home' | 'terms') => void;
  currentView: 'home' | 'terms';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { label: 'Início', href: '#hero' },
    { label: 'Recursos', href: '#features' },
    { label: 'Doar', href: '#donation' },
    { label: 'Termos', href: 'terms' },
  ];

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    if (href === 'terms') {
      e.preventDefault();
      onNavigate('terms');
      setIsOpen(false);
    } else if (currentView === 'terms') {
      e.preventDefault();
      onNavigate('home');
      setIsOpen(false);
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled || currentView === 'terms' ? 'bg-[#0B1C2D]/90 backdrop-blur-xl border-b border-[#2E2E2E] py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" 
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 bg-[#00E5FF] rounded-xl flex items-center justify-center shadow-lg shadow-[#00E5FF]/20 group-hover:scale-110 transition-transform">
              <Music className="text-[#0B1C2D] w-6 h-6" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#F5F7FA] hidden xs:block">
              Playback<span className="text-[#00E5FF]">Multitrack</span>
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  item.label === 'Doar' 
                    ? 'bg-[#00E5FF] hover:bg-[#00FF9C] text-[#050505] ml-4 flex items-center gap-2 shadow-lg shadow-[#00E5FF]/20'
                    : 'text-slate-300 hover:text-[#00E5FF] hover:bg-white/5'
                }`}
              >
                {item.label === 'Doar' && <Heart size={14} fill="currentColor" />}
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-white/5 text-slate-300 hover:text-[#00E5FF] focus:outline-none transition-colors border border-[#2E2E2E]"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#0B1C2D] border-b border-[#2E2E2E] absolute w-full left-0 top-full overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`block px-6 py-4 rounded-2xl text-lg font-bold text-center transition-all ${
                    item.label === 'Doar'
                      ? 'bg-[#00E5FF] text-[#050505] flex items-center gap-3 justify-center shadow-xl shadow-[#00E5FF]/20'
                      : 'text-slate-300 hover:text-[#00E5FF] hover:bg-white/5 border border-transparent hover:border-[#2E2E2E]'
                  }`}
                >
                  {item.label === 'Doar' && <Heart size={20} fill="currentColor" />}
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
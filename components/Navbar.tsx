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
      // Timeout to allow state change before scrolling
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
        scrolled || currentView === 'terms' ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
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
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
              <Music className="text-white w-6 h-6" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white hidden xs:block">
              Playback<span className="text-indigo-400">Studio</span>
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
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white ml-4 flex items-center gap-2 shadow-lg shadow-indigo-600/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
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
              className="p-2.5 rounded-xl bg-white/5 text-slate-300 hover:text-white focus:outline-none transition-colors border border-white/10"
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
            className="md:hidden bg-slate-950 border-b border-white/5 absolute w-full left-0 top-full overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`block px-6 py-4 rounded-2xl text-lg font-bold text-center transition-all ${
                    item.label === 'Doar'
                      ? 'bg-indigo-600 text-white flex items-center gap-3 justify-center shadow-xl shadow-indigo-600/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10'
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
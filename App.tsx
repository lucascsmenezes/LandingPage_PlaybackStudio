import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Donation from './components/Donation';
import Footer from './components/Footer';
import Terms from './components/Terms';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'terms'>('home');

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F7FA] selection:bg-[#00E5FF] selection:text-[#050505] overflow-x-hidden">
      <Navbar onNavigate={setView} currentView={view} />
      
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <Features />
            
            {/* Technical Separator */}
            <div className="py-20 bg-[#050505] flex justify-center items-center overflow-hidden">
              <div className="h-[2px] w-64 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent opacity-20"></div>
            </div>
            
            <Donation />
          </motion.main>
        ) : (
          <motion.div
            key="terms"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Terms onBack={() => setView('home')} />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer onNavigateTerms={() => setView('terms')} />
    </div>
  );
};

export default App;
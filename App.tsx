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
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white overflow-x-hidden">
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
            
            {/* Separator Section */}
            <div className="py-20 bg-slate-950 flex justify-center items-center overflow-hidden">
              <div className="h-px w-64 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-30"></div>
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
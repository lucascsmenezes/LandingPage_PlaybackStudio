import React from 'react';
import { ArrowRight, Play, AudioLines } from 'lucide-react';
import ParallaxWrapper from './ParallaxWrapper';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] md:h-screen flex items-center justify-center overflow-hidden bg-[#0B1C2D] px-6 py-20 md:py-0">
      
      {/* Background Lighting */}
      <ParallaxWrapper offset={150} className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[-5%] w-[600px] h-[600px] bg-[#00E5FF]/20 rounded-full blur-[140px] transform-gpu" />
        <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] bg-[#6C4BFF]/15 rounded-full blur-[140px] transform-gpu" />
      </ParallaxWrapper>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00E5FF08_1px,transparent_1px),linear-gradient(to_bottom,#00E5FF08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <ParallaxWrapper offset={-30} direction="down">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-3 py-2 px-5 rounded-full bg-[#00E5FF]/5 border border-[#00E5FF]/20 text-[#00E5FF] text-xs md:text-sm font-bold mb-10 backdrop-blur-xl">
              <AudioLines size={16} className="animate-pulse" />
              <span>SISTEMA PLAYBACK MULTITRACK V.2025</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-[#F5F7FA] tracking-tighter leading-[0.85] mb-10">
              DOMINE O <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#6C4BFF] to-[#00FF9C]">
                PALCO.
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-2xl text-slate-400 mb-14 leading-relaxed font-light">
              A plataforma definitiva para reprodução, mixagem e controle de stems multitrack em tempo real. Estabilidade de estúdio, onde quer que você toque.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center px-4">
              <button className="w-full sm:w-auto px-12 py-6 bg-[#00E5FF] text-[#050505] rounded-2xl font-black transition-all hover:bg-[#00FF9C] hover:scale-105 active:scale-95 shadow-2xl shadow-[#00E5FF]/20 flex items-center justify-center gap-3">
                TESTAR APLICATIVO
                <ArrowRight className="w-6 h-6" />
              </button>
              <button className="w-full sm:w-auto px-12 py-6 bg-transparent hover:bg-white/5 text-[#F5F7FA] rounded-2xl font-bold transition-all border border-[#2E2E2E] flex items-center justify-center gap-3 backdrop-blur-md">
                <Play className="w-5 h-5 fill-current" />
                VER DEMONSTRAÇÃO
              </button>
            </div>
          </motion.div>
        </ParallaxWrapper>
      </div>

      {/* Modern Audio Waveform Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-[120px] pointer-events-none opacity-20">
         <div className="flex items-end justify-center gap-[2px] h-full px-1">
            {Array.from({length: 80}).map((_, i) => (
               <motion.div 
                 key={i}
                 className="w-1 md:w-2 bg-[#00E5FF] rounded-full"
                 animate={{ height: [`${20 + Math.random() * 80}%`, `${10 + Math.random() * 40}%`, `${40 + Math.random() * 60}%`] }}
                 transition={{ repeat: Infinity, duration: 1 + Math.random(), ease: "easeInOut" }}
               />
            ))}
         </div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import ParallaxWrapper from './ParallaxWrapper';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] md:h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-6 py-20 md:py-0">
      
      {/* Background Decor */}
      <ParallaxWrapper offset={120} className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] transform-gpu" />
        <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] transform-gpu" />
      </ParallaxWrapper>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <ParallaxWrapper offset={-20} direction="down">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-xs md:text-sm font-bold mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
              A Nova Era da Produção Musical
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8">
              Crie sons que <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500">
                Ecoam.
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-12 leading-relaxed px-4">
              O Playback Studio é a DAW definitiva baseada em nuvem. Mixagem profissional, colaboração instantânea e plugins de ponta, tudo em um só lugar.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center px-4">
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-950 rounded-2xl font-black transition-all hover:bg-indigo-50 hover:scale-105 active:scale-95 shadow-2xl shadow-white/10 flex items-center justify-center gap-3">
                Começar agora
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold transition-all border border-white/10 flex items-center justify-center gap-3 backdrop-blur-md">
                <Play className="w-5 h-5 fill-current" />
                Explorar Demo
              </button>
            </div>
          </motion.div>
        </ParallaxWrapper>
      </div>

      {/* Waveform visual at the bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none opacity-40">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px]">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-1.11,1200,0.47V0Z" fill="#4f46e5" opacity=".25"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="#4f46e5" opacity=".5"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#4f46e5"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
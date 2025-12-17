import React, { useState } from 'react';
import { Heart, Zap, Coffee, Music, Rocket } from 'lucide-react';
import ParallaxWrapper from './ParallaxWrapper';
import { DonationOption } from '../types';
import { motion } from 'framer-motion';

const donationOptions: DonationOption[] = [
  { amount: 15, label: "Starter", popular: false },
  { amount: 30, label: "Pro", popular: true },
  { amount: 60, label: "Master", popular: false },
  { amount: 150, label: "Legend", popular: false },
];

const Donation: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(30);
  const [customAmount, setCustomAmount] = useState<string>("");

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(0);
  };

  return (
    <section id="donation" className="py-24 md:py-40 relative overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1C2D]/50 to-transparent pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <ParallaxWrapper offset={-50} className="relative z-10">
          <div className="bg-[#1A1A1A]/80 backdrop-blur-3xl border border-[#2E2E2E] rounded-[3.5rem] p-10 md:p-20 shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden relative">
            
            {/* Corner Light */}
            <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#00FF9C]/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-[#00FF9C]/10 rounded-3xl mb-12 text-[#00FF9C] shadow-inner border border-[#00FF9C]/20">
                <Rocket className="w-12 h-12" />
              </div>
              
              <h2 className="text-4xl md:text-7xl font-black text-[#F5F7FA] mb-8 tracking-tighter">
                Evolua Conosco.
              </h2>
              <p className="text-slate-400 text-xl md:text-2xl mb-16 max-w-2xl mx-auto leading-relaxed font-light">
                O Playback Multitrack é mantido por desenvolvedores apaixonados por música. Sua contribuição mantém nossos servidores ativos e o áudio fluindo.
              </p>

              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 mb-12">
                {donationOptions.map((option) => (
                  <motion.button
                    key={option.amount}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSelectedAmount(option.amount);
                      setCustomAmount("");
                    }}
                    className={`relative p-8 rounded-[2rem] border-2 transition-all duration-400 flex flex-col items-center justify-center gap-3 ${
                      selectedAmount === option.amount
                        ? 'border-[#00FF9C] bg-[#00FF9C]/10 text-[#00FF9C] shadow-[0_0_40px_rgba(0,255,156,0.15)]'
                        : 'border-[#2E2E2E] bg-[#050505] text-slate-500 hover:border-[#00E5FF]/50 hover:text-[#00E5FF]'
                    }`}
                  >
                    {option.popular && (
                      <span className="absolute -top-4 bg-[#00FF9C] text-[11px] text-[#050505] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                        POPULAR
                      </span>
                    )}
                    <span className="text-4xl font-black tracking-tighter">R${option.amount}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.25em] opacity-60">{option.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="mb-14 max-w-md mx-auto">
                <div className="relative group">
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-500 font-black text-xl group-focus-within:text-[#00FF9C] transition-colors">R$</span>
                  <input 
                    type="number"
                    value={customAmount}
                    onChange={handleCustomChange}
                    placeholder="Contribuir com outro valor..."
                    className="w-full bg-[#050505] border-2 border-[#2E2E2E] rounded-[2rem] py-7 pl-16 pr-8 text-[#F5F7FA] text-xl font-bold placeholder-slate-700 focus:outline-none focus:border-[#00FF9C]/40 transition-all shadow-inner"
                  />
                </div>
              </div>

              <button className="group w-full md:w-auto px-20 py-7 bg-[#00E5FF] text-[#050505] hover:bg-[#00FF9C] font-black rounded-[2rem] text-2xl shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-4 mx-auto">
                APOIAR AGORA
                <Zap className="w-8 h-8 fill-current" />
              </button>
              
              <div className="mt-20 flex flex-wrap justify-center gap-y-8 gap-x-16 border-t border-[#2E2E2E] pt-12">
                 <div className="flex items-center gap-4 text-slate-500 font-bold text-sm">
                   <Music size={20} className="text-[#00FF9C]" /> <span>Processamento Bit-Perfect</span>
                 </div>
                 <div className="flex items-center gap-4 text-slate-500 font-bold text-sm">
                   <Zap size={20} className="text-[#00E5FF]" /> <span>Alta Disponibilidade</span>
                 </div>
                 <div className="flex items-center gap-4 text-slate-500 font-bold text-sm">
                   <Rocket size={20} className="text-[#6C4BFF]" /> <span>Inovação Contínua</span>
                 </div>
              </div>
            </div>
          </div>
        </ParallaxWrapper>
      </div>
    </section>
  );
};

export default Donation;
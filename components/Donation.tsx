import React, { useState } from 'react';
import { Heart, Zap, Coffee, Star } from 'lucide-react';
import ParallaxWrapper from './ParallaxWrapper';
import { DonationOption } from '../types';
import { motion } from 'framer-motion';

const donationOptions: DonationOption[] = [
  { amount: 15, label: "Entusiasta", popular: false },
  { amount: 30, label: "Apoiador", popular: true },
  { amount: 60, label: "Produtor", popular: false },
  { amount: 120, label: "Patrono", popular: false },
];

const Donation: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(30);
  const [customAmount, setCustomAmount] = useState<string>("");

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(0);
  };

  const finalAmount = selectedAmount || Number(customAmount) || 0;

  return (
    <section id="donation" className="py-24 md:py-32 relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <ParallaxWrapper offset={-40} className="relative z-10">
          <div className="bg-slate-900/60 backdrop-blur-3xl border border-white/5 rounded-[3rem] p-8 md:p-16 shadow-2xl overflow-hidden relative">
            
            {/* Aesthetic Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600/10 rounded-3xl mb-10 text-indigo-500 shadow-inner">
                <Heart className="w-10 h-10 fill-current" />
              </div>
              
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                Mantenha a música viva.
              </h2>
              <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                Somos independentes e sem anúncios. Sua doação financia diretamente a infraestrutura de processamento de áudio em tempo real.
              </p>

              {/* Amount Selection Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10">
                {donationOptions.map((option) => (
                  <motion.button
                    key={option.amount}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedAmount(option.amount);
                      setCustomAmount("");
                    }}
                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-2 ${
                      selectedAmount === option.amount
                        ? 'border-indigo-500 bg-indigo-600/20 text-white shadow-[0_0_30px_rgba(79,70,229,0.2)]'
                        : 'border-white/5 bg-white/5 text-slate-400 hover:border-white/20 hover:bg-white/10'
                    }`}
                  >
                    {option.popular && (
                      <span className="absolute -top-3 bg-indigo-500 text-[10px] text-white font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                        Mais escolhido
                      </span>
                    )}
                    <span className="text-3xl font-black tracking-tight">R$ {option.amount}</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">{option.label}</span>
                  </motion.button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="mb-12 max-w-sm mx-auto">
                <div className="relative group">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-black text-lg group-focus-within:text-indigo-400 transition-colors">R$</span>
                  <input 
                    type="number"
                    value={customAmount}
                    onChange={handleCustomChange}
                    placeholder="Outro valor..."
                    className="w-full bg-slate-950 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-6 text-white text-lg font-bold placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
                  />
                </div>
              </div>

              {/* Primary Action */}
              <button className="group w-full md:w-auto px-16 py-6 bg-white text-slate-950 hover:bg-indigo-50 font-black rounded-2xl text-xl shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 mx-auto">
                Confirmar Apoio
                <Zap className="w-6 h-6 fill-slate-950 transition-transform group-hover:rotate-12" />
              </button>
              
              <div className="mt-16 flex flex-wrap justify-center gap-y-6 gap-x-12">
                 <div className="flex items-center gap-3 text-slate-500 font-bold text-sm border-r border-white/10 pr-12 last:border-0 last:pr-0">
                   <Coffee size={18} className="text-indigo-400" /> <span>Equipe Caféinada</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-500 font-bold text-sm border-r border-white/10 pr-12 last:border-0 last:pr-0">
                   <Star size={18} className="text-indigo-400" /> <span>Comunidade Ativa</span>
                 </div>
                 <div className="flex items-center gap-3 text-slate-500 font-bold text-sm">
                   <Zap size={18} className="text-indigo-400" /> <span>Servidores NVMe</span>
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
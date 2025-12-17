import React from 'react';
import { Mic, Layers, Cloud, Settings, Sliders, Users } from 'lucide-react';
import { Feature } from '../types';
import { motion } from 'framer-motion';

const featuresList: Feature[] = [
  {
    title: "Gravação Multi-pista",
    description: "Grave vocais e instrumentos ilimitados com precisão cirúrgica e latência zero.",
    icon: Layers
  },
  {
    title: "Efeitos de Estúdio",
    description: "Uma biblioteca vasta de reverbs, delays e compressores analógicos emulados.",
    icon: Sliders
  },
  {
    title: "Colaboração Real",
    description: "Edição simultânea com sua banda. Como um Google Docs para música.",
    icon: Users
  },
  {
    title: "Masterização IA",
    description: "Algoritmos treinados nos melhores estúdios do mundo para finalizar sua track.",
    icon: Mic
  },
  {
    title: "Cloud Master",
    description: "Sincronização instantânea. Comece no PC, finalize no seu tablet no metrô.",
    icon: Cloud
  },
  {
    title: "Ecossistema Aberto",
    description: "Importe plugins e compartilhe presets com uma comunidade global.",
    icon: Settings
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 md:py-32 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Tudo o que você precisa.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Esqueça softwares pesados e cabos emaranhados. A produção musical profissional nunca foi tão acessível.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {featuresList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative bg-slate-900/40 border border-white/5 p-8 md:p-10 rounded-[2.5rem] hover:bg-slate-900/80 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <feature.icon className="w-24 h-24 text-white" />
              </div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:scale-110 transition-all duration-500">
                  <feature.icon className="w-7 h-7 text-indigo-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed group-hover:text-slate-300 transition-colors">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
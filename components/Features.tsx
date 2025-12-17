import React from 'react';
import { Mic, Layers, Cloud, Settings, Sliders, Users, Music2 } from 'lucide-react';
import { Feature } from '../types';
import { motion } from 'framer-motion';

const featuresList: Feature[] = [
  {
    title: "Multitrack Discreto",
    description: "Controle total sobre stems isolados: bateria, baixo, guitarras e cliques de forma independente.",
    icon: Layers
  },
  {
    title: "Mixer Elétrico",
    description: "Interface intuitiva inspirada em consoles de estúdio com medidores de pico em tempo real.",
    icon: Sliders
  },
  {
    title: "Sync Global",
    description: "Sincronize suas playlists e arranjos entre dispositivos instantaneamente via nuvem.",
    icon: Cloud
  },
  {
    title: "Latência Zero",
    description: "Motor de áudio otimizado para performance ao vivo sem atrasos perceptíveis.",
    icon: Music2
  },
  {
    title: "Controle MIDI",
    description: "Mapeie controladores externos para disparar cenas, mudar volumes e controlar o tempo.",
    icon: Settings
  },
  {
    title: "Modo Banda",
    description: "Compartilhe o clique e as guias vocais com toda a equipe através de redes locais.",
    icon: Users
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 md:py-40 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-24">
          <span className="text-[#6C4BFF] font-black tracking-[0.3em] text-sm uppercase mb-4 block">Engine Profissional</span>
          <h2 className="text-4xl md:text-7xl font-black text-[#F5F7FA] mb-8 tracking-tighter">
            Precisão Técnica <br className="hidden md:block"/> No Seu Comando.
          </h2>
          <p className="text-slate-500 max-w-3xl mx-auto text-xl md:text-2xl font-light">
            Desenvolvido por engenheiros de áudio para músicos exigentes. Estabilidade máxima para o seu show não parar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group relative bg-[#1A1A1A] border border-[#2E2E2E] p-10 rounded-[2rem] hover:bg-[#0B1C2D] hover:border-[#00E5FF]/30 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-all text-[#00E5FF]">
                <feature.icon className="w-20 h-20" />
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#00E5FF]/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#00E5FF] transition-all duration-500 shadow-lg group-hover:shadow-[#00E5FF]/40">
                  <feature.icon className="w-8 h-8 text-[#00E5FF] group-hover:text-[#050505] transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-[#F5F7FA] mb-4 group-hover:text-[#00E5FF] transition-colors">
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
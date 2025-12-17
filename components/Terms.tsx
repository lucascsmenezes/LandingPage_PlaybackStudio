import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck, FileText, Scale, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface TermsProps {
  onBack: () => void;
}

const Terms: React.FC<TermsProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <button 
            onClick={onBack}
            className="flex items-center gap-3 text-[#00E5FF] hover:text-[#00FF9C] font-black uppercase tracking-widest text-xs mb-10 transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" />
            Voltar ao Home
          </button>
          
          <div className="inline-flex items-center gap-3 py-2 px-6 rounded-full bg-[#00E5FF]/5 border border-[#00E5FF]/20 text-[#00E5FF] text-xs font-black uppercase tracking-widest mb-8">
            <ShieldCheck size={16} />
            CONFORMIDADE TÉCNICA
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-[#F5F7FA] tracking-tighter mb-6">
            Termos de Uso
          </h1>
          <p className="text-slate-500 text-lg font-medium">
            Última atualização: <span className="text-[#00E5FF]">17/12/2025</span>
          </p>
        </motion.div>

        {/* Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1A1A1A] border border-[#2E2E2E] rounded-[3rem] p-8 md:p-16 shadow-2xl text-slate-400 leading-relaxed overflow-hidden relative"
        >
          {/* Accent light */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent opacity-30" />
          
          <div className="prose prose-invert max-w-none space-y-12">
            <section>
              <div className="bg-[#0B1C2D] p-8 rounded-[2rem] border border-[#00E5FF]/10 italic text-[#F5F7FA] text-lg font-light leading-relaxed">
                Ao acessar, instalar ou utilizar o aplicativo Playback Multitrack (“Aplicativo”), o usuário declara que leu, compreendeu e concorda integralmente com estes Termos de Uso (“Termos”), vinculando-se legalmente às condições aqui estabelecidas.
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-4 text-[#F5F7FA]">
                <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center">
                   <FileText className="text-[#00E5FF]" size={20} />
                </div>
                <h2 className="text-2xl font-black tracking-tight m-0 uppercase">1. OBJETO</h2>
              </div>
              <div className="pl-14 space-y-4">
                <p>1.1. O Aplicativo tem como finalidade disponibilizar playbacks multitrack de áudio, permitindo reprodução, mixagem, controle de canais e demais funcionalidades técnicas relacionadas a ensaio, estudo ou execução musical.</p>
                <p>1.2. O Aplicativo é de uso privado, não configurando plataforma pública de streaming ou rede social.</p>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-4 text-[#F5F7FA]">
                <div className="w-10 h-10 rounded-xl bg-[#6C4BFF]/10 flex items-center justify-center">
                   <ShieldCheck className="text-[#6C4BFF]" size={20} />
                </div>
                <h2 className="text-2xl font-black tracking-tight m-0 uppercase">2. ELEGIBILIDADE</h2>
              </div>
              <div className="pl-14 space-y-4">
                <p>2.1. O uso do Aplicativo é permitido apenas a pessoas maiores de 18 anos ou menores devidamente autorizados por seus responsáveis legais.</p>
                <p>2.2. Ao utilizar o Aplicativo, o usuário declara possuir capacidade civil plena nos termos da legislação brasileira.</p>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-4 text-[#F5F7FA]">
                <div className="w-10 h-10 rounded-xl bg-[#00FF9C]/10 flex items-center justify-center">
                   <Scale className="text-[#00FF9C]" size={20} />
                </div>
                <h2 className="text-2xl font-black tracking-tight m-0 uppercase">4. PROPRIEDADE INTELECTUAL</h2>
              </div>
              <div className="pl-14 space-y-4">
                <p>4.1. Todo o conteúdo disponibilizado no Aplicativo é protegido pela Lei nº 9.610/98 (Lei de Direitos Autorais).</p>
                <div className="bg-[#050505] p-6 rounded-2xl border border-[#2E2E2E]">
                  <p className="font-black text-[#00FF9C] text-sm uppercase tracking-widest mb-4">É expressamente proibido:</p>
                  <ul className="list-disc pl-5 space-y-2 text-slate-500 font-medium">
                    <li>Copiar, distribuir ou vender os playbacks a terceiros;</li>
                    <li>Utilizar o conteúdo para fins comerciais sem autorização;</li>
                    <li>Extrair ou redistribuir faixas isoladas (stems) fora do Aplicativo.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="bg-[#0B1C2D] p-10 rounded-[2.5rem] border border-[#2E2E2E] mt-16 text-center">
              <Mail className="mx-auto mb-6 text-[#00E5FF]" size={40} />
              <h3 className="text-[#F5F7FA] text-2xl font-black mb-4 tracking-tight uppercase">SUPORTE TÉCNICO</h3>
              <p className="mb-8 font-light">Em caso de dúvidas, solicitações ou notificações legais, entre em contato:</p>
              <a href="mailto:playback.support@gmail.com" className="inline-block px-10 py-4 bg-[#00E5FF] text-[#050505] font-black rounded-2xl hover:bg-[#00FF9C] transition-all shadow-lg shadow-[#00E5FF]/20">
                playback.support@gmail.com
              </a>
            </section>

            <div className="pt-16 text-center text-slate-600 text-xs font-bold uppercase tracking-[0.2em]">
              <p>Foro de Ibiuna, São Paulo, Brasil.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
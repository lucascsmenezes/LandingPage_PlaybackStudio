import React, { useEffect } from 'react';
import { ArrowLeft, ShieldCheck, FileText, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

interface TermsProps {
  onBack: () => void;
}

const Terms: React.FC<TermsProps> = ({ onBack }) => {
  // Scroll to top when mounting
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-bold mb-8 transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Voltar para o Início
          </button>
          
          <div className="inline-flex items-center gap-3 py-2 px-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold mb-6">
            <ShieldCheck size={18} />
            Documentação Legal
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Termos de Uso
          </h1>
          <p className="text-slate-400 text-lg">
            Última atualização: <span className="text-indigo-300 font-semibold">17/12/2025</span>
          </p>
        </motion.div>

        {/* Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900/50 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl text-slate-300 leading-relaxed"
        >
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <p className="text-xl font-medium text-white bg-white/5 p-6 rounded-2xl border border-white/10 italic">
                Ao acessar, instalar ou utilizar o aplicativo Playback Multitrack (“Aplicativo”), o usuário declara que leu, compreendeu e concorda integralmente com estes Termos de Uso (“Termos”), vinculando-se legalmente às condições aqui estabelecidas.
              </p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <FileText className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">1. OBJETO</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>1.1. O Aplicativo tem como finalidade disponibilizar playbacks multitrack de áudio, permitindo reprodução, mixagem, controle de canais e demais funcionalidades técnicas relacionadas a ensaio, estudo ou execução musical.</p>
                <p>1.2. O Aplicativo é de uso privado, não configurando plataforma pública de streaming ou rede social.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <ShieldCheck className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">2. ELEGIBILIDADE E ACEITAÇÃO</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>2.1. O uso do Aplicativo é permitido apenas a pessoas maiores de 18 anos ou menores devidamente autorizados por seus responsáveis legais.</p>
                <p>2.2. Ao utilizar o Aplicativo, o usuário declara possuir capacidade civil plena nos termos da legislação brasileira.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <FileText className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">3. CADASTRO E CONTA</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>3.1. Algumas funcionalidades poderão exigir cadastro, sendo o usuário responsável pela veracidade das informações fornecidas.</p>
                <p>3.2. O usuário é o único responsável por manter a confidencialidade de suas credenciais de acesso.</p>
                <p>3.3. O titular do Aplicativo poderá suspender ou encerrar contas que violem estes Termos, sem aviso prévio.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <Scale className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">4. DIREITOS AUTORAIS E PROPRIEDADE INTELECTUAL</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>4.1. Todo o conteúdo disponibilizado no Aplicativo, incluindo, mas não se limitando a áudios, playbacks, arranjos, interfaces, marcas, layouts e códigos, é protegido pela Lei nº 9.610/98 (Lei de Direitos Autorais).</p>
                <p className="font-semibold text-white mt-4">4.2. É expressamente proibido:</p>
                <ul className="list-disc pl-5 space-y-2 text-slate-400">
                  <li>Copiar, distribuir, vender, sublicenciar ou disponibilizar os playbacks a terceiros;</li>
                  <li>Utilizar o conteúdo para fins comerciais sem autorização expressa;</li>
                  <li>Extrair, gravar ou redistribuir faixas isoladas (stems) fora do Aplicativo.</li>
                </ul>
                <p className="mt-4">4.3. O uso do conteúdo é pessoal, intransferível e não exclusivo.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <FileText className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">5. LICENÇA DE USO</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>5.1. O Aplicativo concede ao usuário uma licença limitada, revogável e não exclusiva para uso do software, estritamente conforme estes Termos.</p>
                <p>5.2. Esta licença não transfere qualquer direito de propriedade intelectual.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <ShieldCheck className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">6. RESPONSABILIDADES DO USUÁRIO</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>6.1. O usuário compromete-se a utilizar o Aplicativo de forma lícita, não violar direitos autorais e não tentar burlar sistemas de segurança.</p>
                <p>6.2. Qualquer uso indevido será de responsabilidade exclusiva do usuário.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <Scale className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">7. LIMITAÇÃO DE RESPONSABILIDADE</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>7.1. O Aplicativo é fornecido “no estado em que se encontra”, sem garantias de funcionamento contínuo.</p>
                <p>7.2. O titular do Aplicativo não se responsabiliza por danos indiretos ou incompatibilidade de hardware.</p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <ShieldCheck className="text-indigo-500" />
                <h2 className="text-2xl font-bold m-0">8. PRIVACIDADE E PROTEÇÃO DE DADOS</h2>
              </div>
              <div className="pl-9 space-y-2">
                <p>8.1. O tratamento de dados pessoais segue a Lei Geral de Proteção de Dados – LGPD (Lei nº 13.709/2018).</p>
                <p>8.2. Os dados coletados serão utilizados exclusivamente para a operação e melhoria do Aplicativo.</p>
                <p>8.3. O Aplicativo não comercializa dados pessoais.</p>
              </div>
            </section>

            <section className="bg-indigo-500/5 p-8 rounded-2xl border border-indigo-500/10 mt-12">
              <h3 className="text-white font-bold mb-4">CONTATO</h3>
              <p>Em caso de dúvidas, solicitações ou notificações legais, o usuário poderá entrar em contato pelo e-mail:</p>
              <a href="mailto:playback.support@gmail.com" className="text-indigo-400 font-bold hover:underline">playback.support@gmail.com</a>
            </section>

            <div className="pt-12 text-center text-slate-500 text-sm">
              <p>Fica eleito o foro da comarca de Ibiuna, São Paulo, para resolução de quaisquer conflitos.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
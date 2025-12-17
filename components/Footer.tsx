import React from 'react';
import { Music, Github, Twitter, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigateTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateTerms }) => {
  return (
    <footer className="bg-[#0B1C2D] border-t border-[#2E2E2E] py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          
          <div className="flex flex-col gap-6 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#00E5FF] rounded-xl flex items-center justify-center shadow-lg shadow-[#00E5FF]/20">
                <Music className="text-[#0B1C2D] w-7 h-7" />
              </div>
              <span className="font-black text-2xl text-[#F5F7FA]">Playback<span className="text-[#00E5FF]">Multitrack</span></span>
            </div>
            <p className="max-w-xs text-slate-400 font-light leading-relaxed">
              O controle do palco nas suas mãos. A tecnologia multitrack que transforma performances.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 text-slate-400">
             <div className="flex flex-col gap-4">
                <h4 className="text-[#F5F7FA] font-bold uppercase tracking-widest text-xs">Redes</h4>
                <div className="flex gap-6">
                   <a href="#" className="hover:text-[#00E5FF] transition-colors"><Github size={24} /></a>
                   <a href="#" className="hover:text-[#00E5FF] transition-colors"><Twitter size={24} /></a>
                   <a href="#" className="hover:text-[#00E5FF] transition-colors"><Instagram size={24} /></a>
                   <a href="#" className="hover:text-[#00E5FF] transition-colors"><Youtube size={24} /></a>
                </div>
             </div>
          </div>
        </div>
        
        <div className="mt-20 border-t border-[#2E2E2E] pt-12 flex flex-col lg:flex-row justify-between items-center text-sm text-slate-500 font-medium">
          <p className="mb-6 lg:mb-0">&copy; 2025 Playback Multitrack. Engenharia de Áudio Profissional.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <button onClick={onNavigateTerms} className="hover:text-[#00E5FF] transition-colors uppercase tracking-widest text-[10px] font-black">Termos de Uso</button>
            <a href="#" className="hover:text-[#00E5FF] transition-colors uppercase tracking-widest text-[10px] font-black">Privacidade</a>
            <a href="#" className="hover:text-[#00E5FF] transition-colors uppercase tracking-widest text-[10px] font-black">Cookies</a>
            <a href="#" className="hover:text-[#00E5FF] transition-colors uppercase tracking-widest text-[10px] font-black">Suporte</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
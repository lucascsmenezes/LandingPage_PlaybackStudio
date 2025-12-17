import React from 'react';
import { Music, Github, Twitter, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigateTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateTerms }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="flex items-center gap-2 mb-4 md:mb-0 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Music className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl text-white">Playback<span className="text-indigo-400">Studio</span></span>
          </div>

          <div className="flex space-x-6 text-slate-400">
             <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
             <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
             <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
        
        <div className="mt-8 border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; 2024 Playback Studio. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={onNavigateTerms} className="hover:text-slate-300 transition-colors">Termos de Uso</button>
            <a href="#" className="hover:text-slate-300 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Contato</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState } from 'react';
import { Bot, ChevronRight, Menu, X, Activity, Download } from 'lucide-react';

interface NavbarProps {
  onOpenSpecsModal: () => void;
  onScrollToSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSpecsModal, onScrollToSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-105 group-hover:border-orange-500 transition-all">
            <span className="text-orange-500 font-extrabold">S</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black tracking-tight text-xl text-white">
                SAECA
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/30 rounded-full font-mono uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                OP-ACTIVE 100%
              </span>
            </div>
            <p className="text-[10px] text-orange-500 font-bold font-mono tracking-widest uppercase -mt-0.5">
              Ingeniería Logística
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-400">
          <button 
            onClick={() => handleNavClick('about')} 
            className="hover:text-orange-500 transition-colors cursor-pointer"
          >
            Proyecto
          </button>
          <button 
            onClick={() => handleNavClick('process')} 
            className="hover:text-orange-500 transition-colors cursor-pointer"
          >
            Funcionamiento
          </button>
          <button 
            onClick={() => handleNavClick('components')} 
            className="hover:text-orange-500 transition-colors cursor-pointer"
          >
            Tecnología
          </button>
          <button 
            onClick={() => handleNavClick('advantages')} 
            className="hover:text-orange-500 transition-colors cursor-pointer"
          >
            Beneficios
          </button>
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenSpecsModal}
            className="px-5 py-2.5 text-xs font-bold rounded-full bg-orange-600 hover:bg-orange-500 text-white transition-all shadow-lg shadow-orange-600/30 flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
          >
            <Download className="w-4 h-4 text-white" />
            Ver Ficha Técnica
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <button 
            onClick={() => handleNavClick('about')} 
            className="block w-full text-left py-2 px-3 text-sm rounded-md text-slate-200 hover:bg-slate-800"
          >
            ¿Qué es SAECA?
          </button>
          <button 
            onClick={() => handleNavClick('process')} 
            className="block w-full text-left py-2 px-3 text-sm rounded-md text-slate-200 hover:bg-slate-800"
          >
            Funcionamiento
          </button>
          <button 
            onClick={() => handleNavClick('components')} 
            className="block w-full text-left py-2 px-3 text-sm rounded-md text-slate-200 hover:bg-slate-800"
          >
            Componentes Técnicos
          </button>
          <button 
            onClick={() => handleNavClick('advantages')} 
            className="block w-full text-left py-2 px-3 text-sm rounded-md text-slate-200 hover:bg-slate-800"
          >
            Beneficios
          </button>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenSpecsModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 text-xs font-bold rounded-lg bg-orange-600 text-white flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <Download className="w-4 h-4 text-white" />
              Ver Ficha Técnica Completa
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

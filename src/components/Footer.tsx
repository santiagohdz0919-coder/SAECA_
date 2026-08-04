import React from 'react';
import { TEAM_MEMBERS } from '../data/saecaData';
import { Bot, Mail, MapPin, Phone, Github, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
  onOpenSpecsModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenSpecsModal }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info & Vision */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 via-indigo-600 to-amber-500 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl text-slate-100 tracking-tight">SAECA</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Sistema Automatizado de Empaque, Clasificación y Almacenamiento. Desarrollo de ingeniería mecatrónica enfocado en la aceleración logística de última milla.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Estado del Servidor: OPERATIVO 100%</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              Navegación del Proyecto
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onScrollToSection('hero')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Inicio / Portada
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('about')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  ¿Qué es SAECA?
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('process')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Funcionamiento Paso a Paso
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('components')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Componentes e Infraestructura
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('advantages')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Beneficios del Sistema
                </button>
              </li>
              <li>
                <button onClick={onOpenSpecsModal} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Descargar Ficha Técnica
                </button>
              </li>
            </ul>
          </div>

          {/* Engineering Team Credits */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              Equipo Desarrollador de Ingeniería
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {TEAM_MEMBERS.map((member, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                  <p className="font-bold text-slate-200">{member.name}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-mono gap-4">
          <p>© {new Date().getFullYear()} SAECA - Proyecto de Ingeniería Mecatrónica e Industrial.</p>
          <div className="flex items-center gap-4">
            <span>Última Milla Logística</span>
            <span>|</span>
            <span>Versión 2.4</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

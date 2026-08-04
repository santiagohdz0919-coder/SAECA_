import React from 'react';
import { ArrowRight, Play, ShieldCheck, Zap, Cpu, Settings2, Eye, Ruler, Activity } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (id: string) => void;
  onOpenSpecsModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToSection, onOpenSpecsModal }) => {
  return (
    <section id="hero" className="relative bg-slate-950 text-white overflow-hidden pt-8 pb-20 lg:pt-16 lg:pb-32 border-b border-slate-800">
      {/* Background Grid Pattern & Industrial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Engineering Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 shadow-md">
              <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-orange-500 font-bold uppercase tracking-wider">Proyecto de Ingeniería Mecatrónica</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400 font-sans">v2.4 Logística de Última Milla</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-100">
              <span className="text-orange-500">
                SAECA
              </span>
              <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mt-2">
                Sistema Automatizado de Empaque, Clasificación y Almacenamiento
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed">
              <strong className="font-bold text-orange-400">Innovación mecatrónica en clasificación automatizada.</strong> Controlado por <strong className="text-white font-semibold">ESP32</strong> y driver <strong className="text-white font-semibold">L298N</strong>, el sistema lee con un <strong className="text-white font-semibold">sensor infrarrojo (IR)</strong> y mide con un <strong className="text-white font-semibold">sensor ultrasónico HC-SR04</strong> para accionar <strong className="text-white font-semibold">2 servomotores SG90</strong> y <strong className="text-white font-semibold">4 motores DC</strong>.
            </p>

            {/* Quick Spec Highlights */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-all">
                <p className="text-[11px] font-mono text-slate-400 uppercase font-semibold">Arquitectura</p>
                <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5 mt-0.5">
                  <Zap className="w-3.5 h-3.5 text-orange-500" />
                  4 Bandas
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-all">
                <p className="text-[11px] font-mono text-slate-400 uppercase font-semibold">Medición</p>
                <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5 mt-0.5">
                  <Cpu className="w-3.5 h-3.5 text-orange-500" />
                  Ultrasónica
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-all">
                <p className="text-[11px] font-mono text-slate-400 uppercase font-semibold">Desvío</p>
                <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5 mt-0.5">
                  <Settings2 className="w-3.5 h-3.5 text-orange-500" />
                  Servomotores
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-sm hover:border-slate-700 transition-all">
                <p className="text-[11px] font-mono text-slate-400 uppercase font-semibold">Respuesta</p>
                <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                  &lt; 150 ms
                </p>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onScrollToSection('process')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm tracking-wider shadow-xl shadow-orange-600/30 hover:shadow-orange-500/40 transition-all flex items-center justify-center gap-2 group cursor-pointer uppercase"
              >
                <Play className="w-4 h-4 fill-current text-white" />
                <span>Ver Funcionamiento</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenSpecsModal}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm transition-all hover:border-orange-500/50 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <span>Especificaciones Técnicas</span>
              </button>
            </div>

          </div>

          {/* Right Column: Technical Vector Diagram Schematic */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Frame */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-500 opacity-30 blur-lg transition duration-500" />

              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl">
                
                {/* Visual Header Bar */}
                <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="ml-2 font-bold text-slate-300">DIAGRAMA_SISTEMA_SAECA.SCH</span>
                  </div>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    SISTEMA ACTIVO
                  </span>
                </div>

                {/* Technical Vector Schematic Diagram */}
                <div className="p-6 bg-slate-950 relative space-y-4">
                  
                  {/* Status Overlay Badge */}
                  <div className="flex justify-between items-center text-xs font-mono">
                    <div className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      <span>Flujo continuo 4 Bandas</span>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">
                      Control PWM 50Hz
                    </div>
                  </div>

                  {/* Flow Diagram Canvas SVG */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 relative overflow-hidden">
                    <svg viewBox="0 0 400 220" className="w-full h-auto text-slate-400 font-mono">
                      {/* Grid background */}
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.8" />
                      </pattern>
                      <rect width="400" height="220" fill="url(#grid)" />

                      {/* Conveyor Main Belt Line */}
                      <rect x="20" y="90" width="360" height="40" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                      <line x1="20" y1="110" x2="380" y2="110" stroke="#f59e0b" strokeWidth="2" strokeDasharray="8 6" />

                      {/* Side Conveyor Belt 1 (Chicos) */}
                      <rect x="150" y="20" width="30" height="70" rx="3" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5" />
                      <path d="M 165 90 L 165 25" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 4" />
                      <text x="165" y="15" fill="#60a5fa" fontSize="9" textAnchor="middle" fontWeight="bold">Banda 1 (Chica ≤2cm)</text>

                      {/* Side Conveyor Belt 2 (Medianos) */}
                      <rect x="270" y="20" width="30" height="70" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                      <path d="M 285 90 L 285 25" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />
                      <text x="285" y="15" fill="#34d399" fontSize="9" textAnchor="middle" fontWeight="bold">Banda 2 (Mediana 2-3cm)</text>

                      {/* Sensor 1: Infrared (IR) */}
                      <circle cx="50" cy="80" r="8" fill="#ef4444" opacity="0.2" />
                      <circle cx="50" cy="80" r="4" fill="#ef4444" />
                      <line x1="50" y1="88" x2="50" y2="132" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="2 2" />
                      <text x="50" y="155" fill="#f87171" fontSize="9" textAnchor="middle">Sensor IR</text>

                      {/* Sensor 2: Ultrasonic Bridge */}
                      <rect x="90" y="60" width="30" height="12" rx="2" fill="#3b82f6" />
                      <line x1="105" y1="72" x2="105" y2="110" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="3 3" />
                      <text x="105" y="52" fill="#93c5fd" fontSize="9" textAnchor="middle">HC-SR04 (Altura)</text>

                      {/* Servo 1 Actuator Arm */}
                      <path d="M 140 120 L 160 95" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="140" cy="120" r="5" fill="#f59e0b" />
                      <text x="130" y="155" fill="#fbbf24" fontSize="9" textAnchor="middle">Servo SG90 #1</text>

                      {/* Servo 2 Actuator Arm */}
                      <path d="M 260 120 L 280 95" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="260" cy="120" r="5" fill="#f59e0b" />
                      <text x="250" y="155" fill="#fbbf24" fontSize="9" textAnchor="middle">Servo SG90 #2</text>

                      {/* Package on Main Line */}
                      <rect x="85" y="98" width="24" height="24" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
                      <text x="97" y="114" fill="#78350f" fontSize="9" fontWeight="bold" textAnchor="middle">PKG</text>
                      
                      {/* Straight Exit (Grandes) */}
                      <path d="M 370 100 L 385 110 L 370 120" fill="none" stroke="#a855f7" strokeWidth="2" />
                      <text x="360" y="155" fill="#c084fc" fontSize="9" textAnchor="middle">Grande (3-6.5cm)</text>
                    </svg>
                  </div>

                  {/* Operational Metrics Footnotes */}
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono border-t border-slate-800 pt-3">
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block">Velocidad</span>
                      <span className="text-amber-400 font-bold text-xs">1.2 m/s</span>
                    </div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block">Precisión</span>
                      <span className="text-emerald-400 font-bold text-xs">99.8%</span>
                    </div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-400 block">Categorías</span>
                      <span className="text-blue-400 font-bold text-xs">3 Tamaños</span>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


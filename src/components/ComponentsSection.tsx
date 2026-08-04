import React from 'react';
import { SYSTEM_COMPONENTS } from '../data/saecaData';
import { ComponentSpec } from '../types';
import { Cpu, Eye, Ruler, Workflow, CircuitBoard, ArrowUpRight, ShieldCheck, Settings, Layers, Zap } from 'lucide-react';

interface ComponentsSectionProps {
  onSelectComponent: (comp: ComponentSpec) => void;
}

export const ComponentsSection: React.FC<ComponentsSectionProps> = ({ onSelectComponent }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Workflow':
        return <Workflow className="w-6 h-6 text-amber-400" />;
      case 'Eye':
        return <Eye className="w-6 h-6 text-blue-400" />;
      case 'Ruler':
        return <Ruler className="w-6 h-6 text-indigo-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'CircuitBoard':
        return <CircuitBoard className="w-6 h-6 text-teal-400" />;
      default:
        return <Settings className="w-6 h-6 text-slate-400" />;
    }
  };

  return (
    <section id="components" className="py-20 bg-slate-900 text-slate-100 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            Arquitectura del Hardware
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-100">
            Especificaciones Técnicas (Componentes Clave)
          </h2>
          <p className="text-slate-300 text-base">
            Cada módulo de SAECA ha sido seleccionado rigurosamente para garantizar durabilidad industrial, respuesta inmediata y bajo mantenimiento.
          </p>
        </div>

        {/* Featured Hardware Architecture Banner */}
        <div className="mt-10 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-slate-400 font-bold uppercase">Matriz de Conexiones</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                CAN BUS / PWM
              </span>
            </div>
            
            <div className="space-y-2 text-slate-300">
              <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-teal-400 font-bold flex items-center gap-1.5"><CircuitBoard className="w-3.5 h-3.5" /> ESP32 (Microcontrolador)</span>
                <span className="text-slate-400">GPIO PWM & Digital</span>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-amber-400 font-bold flex items-center gap-1.5"><Settings className="w-3.5 h-3.5" /> Módulo Puente H L298N</span>
                <span className="text-slate-400">Driver Dual 7-12V</span>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-orange-400 font-bold flex items-center gap-1.5"><Workflow className="w-3.5 h-3.5" /> 4 Motores DC</span>
                <span className="text-slate-400">Tracción de Bandas</span>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-emerald-400 font-bold flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5" /> 2 Servomotores SG90</span>
                <span className="text-slate-400">Desvío 0°-180°</span>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-blue-400 font-bold flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> 1 Sensor Infrarrojo (IR)</span>
                <span className="text-slate-400">Detección Presencia</span>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 flex justify-between items-center">
                <span className="text-indigo-400 font-bold flex items-center gap-1.5"><Ruler className="w-3.5 h-3.5" /> 1 Sensor Ultrasónico HC-SR04</span>
                <span className="text-slate-400">Medición Altura (40kHz)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-2 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Estándar de Calidad Grado Industrial</span>
            </div>
            <h3 className="text-xl font-bold text-slate-100">
              Integración Armónica entre Mecánica, Electrónica y Control
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              El chasis principal alberga <strong>4 bandas transportadoras</strong> (2 principales en serie y 2 laterales de evacuación). Los datos capturados por los sensores infrarrojos y ultrasónicos alimentan un algoritmo de interrupciones prioritarias en el microcontrolador.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">Respuesta: &lt; 2ms</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">PWM Servo: 50Hz</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300">Tensión: 12V / 5V DC</span>
            </div>
          </div>
        </div>

        {/* Component Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SYSTEM_COMPONENTS.map((comp) => (
            <div
              key={comp.id}
              onClick={() => onSelectComponent(comp)}
              className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900/80 transition-all cursor-pointer group flex flex-col justify-between shadow-lg"
            >
              <div>
                {/* Header Tag and Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform">
                    {getIcon(comp.iconName)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono font-bold text-amber-400 uppercase">
                    {comp.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                  {comp.name}
                </h3>
                
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {comp.shortDesc}
                </p>

                {/* Key Technical Specs Preview */}
                <div className="mt-5 space-y-2 pt-4 border-t border-slate-800/80 text-xs font-mono">
                  {comp.techSpecs.slice(0, 2).map((spec, idx) => (
                    <div key={idx} className="flex justify-between text-slate-300">
                      <span className="text-slate-400">{spec.label}:</span>
                      <span className="font-semibold text-slate-200">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button at bottom */}
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-amber-400 transition-colors">
                <span>Ver Ficha Completa</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

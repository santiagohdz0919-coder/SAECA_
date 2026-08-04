import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/saecaData';
import { Eye, Ruler, Cpu, ChevronRight, Activity, ArrowRight, ShieldCheck } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const getStepIcon = (num: number) => {
    switch (num) {
      case 1:
        return <Eye className="w-6 h-6" />;
      case 2:
        return <Ruler className="w-6 h-6" />;
      case 3:
        return <Cpu className="w-6 h-6" />;
      default:
        return <Activity className="w-6 h-6" />;
    }
  };

  const currentStepObj = PROCESS_STEPS.find((s) => s.number === activeStep) || PROCESS_STEPS[0];

  return (
    <section id="process" className="py-20 bg-slate-950 text-slate-100 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-semibold uppercase tracking-wider">
            Secuencia Mecatrónica
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-100">
            Funcionamiento Paso a Paso (El Proceso)
          </h2>
          <p className="text-slate-400 text-base">
            Descubre la secuencia lógica en tiempo real que ejecuta el sistema desde que una caja toca el punto de carga hasta su almacenamiento final.
          </p>
        </div>

        {/* Step Tabs Navigation */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROCESS_STEPS.map((step) => {
            const isActive = step.number === activeStep;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(step.number)}
                className={`p-6 rounded-2xl text-left transition-all cursor-pointer relative overflow-hidden border ${
                  isActive
                    ? 'bg-slate-900 border-blue-500 shadow-xl shadow-blue-500/10 ring-1 ring-blue-500/50'
                    : 'bg-slate-900/50 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                {/* Step Number Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                    isActive ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
                  }`}>
                    0{step.number}
                  </span>
                  <div className={`p-2 rounded-lg ${isActive ? 'text-amber-400 bg-amber-400/10' : 'text-slate-500'}`}>
                    {getStepIcon(step.number)}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-100">{step.title}</h3>
                <p className="text-xs text-amber-400 font-mono mt-1">{step.subtitle}</p>

                {isActive && (
                  <div className="mt-4 flex items-center text-xs font-semibold text-blue-400 gap-1">
                    <span>Viendo Detalles Técnicos</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Showcase Panel */}
        <div className="mt-8 rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Step Left Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-md bg-blue-600 text-white font-mono font-bold text-xs">
                  PASO {currentStepObj.number} DE 3
                </span>
                <span className="text-xs font-mono text-slate-400 border-l border-slate-700 pl-3">
                  SECUENCIA AUTOMÁTICA
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-100">
                {currentStepObj.title}: <span className="text-amber-400 font-semibold">{currentStepObj.subtitle}</span>
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {currentStepObj.description}
              </p>

              {/* Technical Specifications of Step */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Componente Principal:</span>
                  <span className="text-blue-300 font-bold">{currentStepObj.componentUsed}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Tipo de Señal/Sensor:</span>
                  <span className="text-amber-400 font-bold">{currentStepObj.sensorType}</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <span className="text-slate-400 shrink-0">Acción del Microcontrolador:</span>
                  <span className="text-emerald-400 font-medium text-right">{currentStepObj.actionDetail}</span>
                </div>
              </div>

              {/* Sub-Branch Detail for Step 3 */}
              {currentStepObj.number === 3 && (
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-slate-950 border border-blue-500/30 text-xs">
                    <p className="font-bold text-blue-400 uppercase font-mono">1. Cajas Chicas</p>
                    <p className="text-slate-300 mt-1">2 cm o menos (≤ 2.0 cm)</p>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">Desvío: Servomotor SG90 #1 ➔ Banda 1</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-amber-500/30 text-xs">
                    <p className="font-bold text-amber-400 uppercase font-mono">2. Cajas Medianas</p>
                    <p className="text-slate-300 mt-1">Más de 2 a 3 cm (2.1 - 3.0 cm)</p>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">Desvío: Servomotor SG90 #2 ➔ Banda 2</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950 border border-emerald-500/30 text-xs">
                    <p className="font-bold text-emerald-400 uppercase font-mono">3. Cajas Grandes</p>
                    <p className="text-slate-300 mt-1">Más de 3 a 6.5 cm (3.1 - 6.5 cm)</p>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">Sin desvío ➔ Línea Principal Directa</p>
                  </div>
                </div>
              )}
            </div>

            {/* Step Right Visual Diagram Box */}
            <div className="lg:col-span-5 bg-slate-950 rounded-xl p-6 border border-slate-800 text-center space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300">
                <p className="text-xs font-mono text-slate-400 mb-2">ESQUEMA DE OPERACIÓN PASO {currentStepObj.number}</p>
                
                {/* Visual Diagram Representation */}
                {currentStepObj.number === 1 && (
                  <div className="p-6 rounded-lg bg-slate-950 border border-amber-500/30 space-y-3">
                    <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                      <Eye className="w-6 h-6 animate-pulse" />
                    </div>
                    <p className="text-sm font-bold text-slate-100">Sensor IR Detecta Interrupción de Haz</p>
                    <p className="text-xs text-slate-400">Encendido instantáneo de la línea principal de transporte.</p>
                  </div>
                )}

                {currentStepObj.number === 2 && (
                  <div className="p-6 rounded-lg bg-slate-950 border border-blue-500/30 space-y-3">
                    <div className="w-12 h-12 mx-auto rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <Ruler className="w-6 h-6 animate-pulse" />
                    </div>
                    <p className="text-sm font-bold text-slate-100">Onda Ultrasónica a 40 kHz</p>
                    <p className="text-xs text-slate-400">Lectura volumétrica precisa de la caja en movimiento en milisegundos.</p>
                  </div>
                )}

                {currentStepObj.number === 3 && (
                  <div className="p-6 rounded-lg bg-slate-950 border border-emerald-500/30 space-y-3">
                    <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Cpu className="w-6 h-6 animate-pulse" />
                    </div>
                    <p className="text-sm font-bold text-slate-100">Activación PWM de Servomotores</p>
                    <p className="text-xs text-slate-400">Empuje suave de la extensión del servomotor correspondiente hacia la banda lateral.</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 font-mono">
                <span>Estado de Línea: OK</span>
                <span className="text-emerald-400 font-bold">Tiempo Lógico: &lt; 15ms</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

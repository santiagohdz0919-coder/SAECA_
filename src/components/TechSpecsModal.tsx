import React from 'react';
import { ComponentSpec } from '../types';
import { X, Cpu, ShieldCheck, Download, Check, FileText } from 'lucide-react';
import { SYSTEM_COMPONENTS } from '../data/saecaData';

interface TechSpecsModalProps {
  selectedComponent: ComponentSpec | null;
  onClose: () => void;
}

export const TechSpecsModal: React.FC<TechSpecsModalProps> = ({ selectedComponent, onClose }) => {
  const [downloading, setDownloading] = React.useState(false);

  const handleDownloadPdfSim = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Ficha Técnica de Ingeniería (SAECA_Datasheet_v2.4.pdf) generada exitosamente.');
    }, 1200);
  };

  const currentComp = selectedComponent || SYSTEM_COMPONENTS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Ficha Técnica de Ingeniería - SAECA
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {selectedComponent ? `Módulo: ${selectedComponent.name}` : 'Documentación Global de Hardware'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-slate-200">
          
          {/* Component Title & Category */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div>
              <span className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono font-bold uppercase">
                {currentComp.category}
              </span>
              <h4 className="text-xl font-bold text-slate-100 mt-2">{currentComp.name}</h4>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-mono">TAG MECATRÓNICO</span>
              <p className="text-sm font-bold text-amber-400 font-mono">{currentComp.tag}</p>
            </div>
          </div>

          {/* Description & System Role */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold text-slate-400 uppercase">Descripción Detallada</h5>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              {currentComp.fullDesc}
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold text-slate-400 uppercase">Rol en el Sistema de Clasificación</h5>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              {currentComp.roleInSystem}
            </p>
          </div>

          {/* Parametric Specifications Table */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold text-slate-400 uppercase">Parámetros Operativos</h5>
            <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-950 text-xs font-mono">
              <div className="divide-y divide-slate-800">
                {currentComp.techSpecs.map((spec, i) => (
                  <div key={i} className="px-4 py-3 flex justify-between items-center hover:bg-slate-900/50">
                    <span className="text-slate-400">{spec.label}</span>
                    <span className="font-bold text-amber-400">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Datasheet Overview Summary */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Resumen de Certificación de Pruebas</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <div>• Protocolo de Comunicación: SPI / PWM / Interrupts</div>
              <div>• Alimentación de Sistema: 12V DC @ 5A</div>
              <div>• Rango de Temperatura: -10°C a +60°C</div>
              <div>• Grado de Protección: IP54 Antipolvo</div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            Cerrar Ventana
          </button>

          <button
            onClick={handleDownloadPdfSim}
            disabled={downloading}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            {downloading ? (
              <span>Generando PDF...</span>
            ) : (
              <>
                <Download className="w-4 h-4 text-amber-400" />
                <span>Descargar Datasheet PDF (Simulado)</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

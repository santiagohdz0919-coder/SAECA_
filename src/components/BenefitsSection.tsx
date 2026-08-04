import React from 'react';
import { ADVANTAGES_LIST } from '../data/saecaData';
import { Zap, CheckCircle2, DollarSign, Layers, Leaf, BarChart3, ShieldCheck } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const getAdvIcon = (name: string) => {
    switch (name) {
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-emerald-400" />;
      case 'DollarSign':
        return <DollarSign className="w-6 h-6 text-blue-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-indigo-400" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-teal-400" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-amber-500" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-slate-400" />;
    }
  };

  return (
    <section id="advantages" className="py-20 bg-slate-900 text-slate-100 relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-semibold uppercase tracking-wider">
            Ventajas Competitivas
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-100">
            Beneficios Clave del Sistema SAECA
          </h2>
          <p className="text-slate-300 text-base">
            Diseñado específicamente para superar las exigencias de logística rápida en hubs urbanos y e-commerce de alto tráfico.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES_LIST.map((adv, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all shadow-lg flex flex-col justify-between group"
            >
              <div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 w-fit mb-4 group-hover:scale-110 transition-transform">
                  {getAdvIcon(adv.icon)}
                </div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {adv.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-[11px] font-mono text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Impacto Operativo Verificado</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

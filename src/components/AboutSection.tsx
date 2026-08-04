import React from 'react';
import { PackageX, Zap, ShieldAlert, CheckCircle2, TrendingUp, Clock, AlertTriangle, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-900 text-slate-100 relative border-b border-slate-800 overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-semibold uppercase tracking-wider">
            Contexto e Innovación
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
            ¿Qué es SAECA y por qué revoluciona la logística?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            El <strong>Sistema Automatizado de Empaque, Clasificación y Almacenamiento (SAECA)</strong> es una plataforma mecatrónica desarrollada para resolver el mayor cuello de botella en los centros de distribución modernos: la clasificación manual acelerada en la logística de última milla.
          </p>
        </div>

        {/* Comparison Grid: Problem vs SAECA Solution */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Problem Card */}
          <div className="p-8 rounded-2xl bg-slate-950 border border-rose-900/30 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-bl-full pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100">El Problema Tradicional</h3>
                <p className="text-xs text-rose-400 font-mono">Cuello de Botella en Última Milla</p>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <PackageX className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span><strong>Etiología Manual Lenta:</strong> La lectura visual humana e inspección a ojo de las dimensiones del paquete reduce drásticamente el flujo por hora.</span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span><strong>Alta Tasa de Errores:</strong> Cansancio del personal conduce a un 3% a 5% de extravíos y desvíos incorrectos de paquetes.</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <span><strong>Consumo Energético Continuo Ineficiente:</strong> Fajas mecánicas tradicionales que corren encendidas 24/7 sin paquetes presentes gastan excesiva energía.</span>
              </li>
            </ul>
          </div>

          {/* Solution Card */}
          <div className="p-8 rounded-2xl bg-slate-950 border border-emerald-500/30 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100">La Solución Automatizada SAECA</h3>
                <p className="text-xs text-emerald-400 font-mono">Eficiencia Mecatrónica Continua</p>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Activación On-Demand por Infrarrojo:</strong> Las bandas transportadoras sólo se activan cuando la caja es detectada por el sensor IR, maximizando la vida útil de los componentes.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Discriminación Volumétrica Ultrasónica:</strong> El sensor de ecos determina la altura exacta del paquete al volar sobre él en milisegundos.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Desvío Preciso con Servos SG90:</strong> Actuadores accionados por servomotores azules SG90 empujan suavemente paquetes Chicos (2 cm o menos) y Medianos (más de 2 a 3 cm) a sus respectivas bandas laterales, manteniendo el recorrido recto para los Grandes (más de 3 a 6.5 cm).</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Operational Statistics Cards */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <p className="text-3xl font-black text-blue-400 font-mono">+ 350%</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Aumento en paquetes/hora</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <p className="text-3xl font-black text-amber-400 font-mono">99.8%</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Precisión de clasificación</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <p className="text-3xl font-black text-emerald-400 font-mono">- 40%</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Ahorro energético (Sensor IR)</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <p className="text-3xl font-black text-indigo-400 font-mono">&lt; 150 ms</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Tiempo de respuesta desvío</p>
          </div>
        </div>

      </div>
    </section>
  );
};

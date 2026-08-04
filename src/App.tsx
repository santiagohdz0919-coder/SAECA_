import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ComponentsSection } from './components/ComponentsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { TechSpecsModal } from './components/TechSpecsModal';
import { Footer } from './components/Footer';
import { ComponentSpec } from './types';

export default function App() {
  const [specsModalOpen, setSpecsModalOpen] = useState<boolean>(false);
  const [selectedComponent, setSelectedComponent] = useState<ComponentSpec | null>(null);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenComponentModal = (comp: ComponentSpec) => {
    setSelectedComponent(comp);
    setSpecsModalOpen(true);
  };

  const handleOpenGeneralSpecsModal = () => {
    setSelectedComponent(null);
    setSpecsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Header / Navigation */}
      <Navbar
        onOpenSpecsModal={handleOpenGeneralSpecsModal}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onScrollToSection={handleScrollToSection}
          onOpenSpecsModal={handleOpenGeneralSpecsModal}
        />

        {/* 2. "¿Qué es SAECA?" Section */}
        <AboutSection />

        {/* 3. Funcionamiento Paso a Paso (El Proceso) */}
        <ProcessSection />

        {/* 4. Especificaciones Técnicas (Componentes) */}
        <ComponentsSection onSelectComponent={handleOpenComponentModal} />

        {/* 5. Beneficios / Ventajas Competitivas */}
        <BenefitsSection />
      </main>

      {/* Footer / Team Credits */}
      <Footer
        onScrollToSection={handleScrollToSection}
        onOpenSpecsModal={handleOpenGeneralSpecsModal}
      />

      {/* Modal for Datasheet & Specs */}
      {specsModalOpen && (
        <TechSpecsModal
          selectedComponent={selectedComponent}
          onClose={() => setSpecsModalOpen(false)}
        />
      )}

    </div>
  );
}

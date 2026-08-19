import React, { useState } from 'react';
import { 
  Building2, 
  FileText, 
  Handshake, 
  ShieldCheck, 
  FileCheck, 
  Scale, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  Check, 
  Sparkles,
  Info
} from 'lucide-react';
import { ServiceItem } from '../types';
import { SERVICES_DATA } from '../data/servicesData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  onSelectService,
  onOpenBooking 
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', name: 'Todos los Trámites' },
    { id: 'societario', name: 'Societario & IGJ' },
    { id: 'contratos', name: 'Contratos & Alianzas' },
    { id: 'marcas', name: 'Marcas INPI' },
    { id: 'reestructuracion', name: 'Crisis & Concursos' }
  ];

  const filteredServices = activeCategory === 'todos' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-6 h-6" />;
      case 'FileText': return <FileText className="w-6 h-6" />;
      case 'Handshake': return <Handshake className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6" />;
      case 'Scale': return <Scale className="w-6 h-6" />;
      default: return <Scale className="w-6 h-6" />;
    }
  };

  return (
    <section id="servicios" className="py-20 bg-slate-900 text-white relative">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/20 text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Especialidades Comerciales & Trámites Frecuentes</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Trámites comerciales que gestionamos por vos
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Asesoramiento integral en cada gestión: desde el encuadre legal y la redacción documental hasta la inscripción definitiva ante organismos oficiales.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid (The 6 core items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onClick={() => onSelectService(service)}
              className="group relative flex flex-col justify-between rounded-3xl bg-slate-800/70 border border-slate-700/80 hover:border-amber-500/50 p-6 sm:p-7 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer backdrop-blur-sm"
            >
              <div>
                {/* Card Top: Icon + Badge */}
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700 group-hover:border-amber-500/50 text-amber-400 group-hover:text-amber-300 flex items-center justify-center shadow-lg transition-all group-hover:scale-110">
                    {getIcon(service.iconName)}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {service.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" />
                      {service.timeframe}
                    </span>
                  </div>
                </div>

                {/* Card Title & Description */}
                <h3 className="font-serif-heading text-xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2.5">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-6">
                  {service.bullets.slice(0, 4).map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Bottom: Action Button */}
              <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-400 group-hover:text-amber-300 inline-flex items-center gap-1.5">
                  Ver detalle y requisitos
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenBooking(service.title);
                  }}
                  className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-slate-700/60 hover:bg-amber-400 hover:text-slate-950 text-slate-200 transition-colors"
                >
                  Consultar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Assurance Note */}
        <div className="mt-14 p-4 sm:p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 text-center max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 flex items-center justify-center gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            Cada trámite incluye reuniones de seguimiento, soporte continuo y presentación digital con firma profesional colegiada.
          </span>
        </div>

      </div>
    </section>
  );
};

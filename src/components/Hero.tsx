import React from 'react';
import { 
  ShieldCheck, 
  Scroll, 
  Award, 
  CheckCircle, 
  ArrowRight, 
  MessageSquare, 
  Calendar, 
  Building2, 
  Scale, 
  Sparkles,
  Briefcase
} from 'lucide-react';
import { LAWYER_INFO } from '../data/servicesData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
  onSelectService: (serviceId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOpenBooking, 
  onOpenWhatsApp,
  onSelectService 
}) => {
  return (
    <section id="hero" className="relative bg-slate-900 text-white pt-12 pb-20 overflow-hidden">
      {/* Background decorative gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950 opacity-90"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Legal Presentation */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-semibold text-amber-300 backdrop-blur-md">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              <span>Estudio Jurídico Especializado · Derecho Comercial & Corporativo</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Dr. Ricardo Medina
              </h1>
              <p className="text-xl sm:text-2xl font-light text-amber-200/90 leading-snug">
                Asesoría legal integral para empresas y estructuración corporativa
              </p>
            </div>

            {/* Subhead / Value Proposition */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              {LAWYER_INFO.subhead}
            </p>

            {/* Matrículas Profesionales Oficiales (High Trust Box) */}
            <div id="matriculas-destacadas" className="p-4 sm:p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70 shadow-lg backdrop-blur-md">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400/90 mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Habilitaciones Profesionales & Colegiación Oficial</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Matrícula CPACF */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/70 border border-slate-700/60">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                    <Scroll className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Matrícula Nacional CABA
                    </span>
                    <span className="text-base font-bold text-white tracking-wide">
                      T° 123 F° 456 · CPACF
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Colegio Público de la Capital Federal
                    </span>
                  </div>
                </div>

                {/* Matrícula CALP */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/70 border border-slate-700/60">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Provincia de Buenos Aires
                    </span>
                    <span className="text-base font-bold text-white tracking-wide">
                      CALP 78.934
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Colegio de Abogados de La Plata
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Benefits Bullet Points */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-slate-300 pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Asesoría preventiva y estratégica</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Trámites ante IGJ, RPC e INPI</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Atención presencial en CABA y virtual</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <button
                id="hero-cta-booking"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Solicitar Asesoramiento</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                id="hero-cta-whatsapp"
                onClick={onOpenWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-emerald-300 bg-emerald-950/80 border border-emerald-700/60 hover:bg-emerald-900/80 hover:text-emerald-200 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Directo</span>
              </button>
            </div>

          </div>

          {/* Right Column: Distinguished Lawyer Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative glow frame */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-amber-500/30 via-slate-700/40 to-blue-500/30 rounded-3xl blur-md opacity-70"></div>

              {/* Main Card */}
              <div className="relative rounded-3xl bg-slate-800/90 border border-slate-700/80 p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-6">
                
                {/* Header of Lawyer Card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-700/70">
                  <div className="flex items-center gap-3">
                    {/* Stylized Avatar Frame */}
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/40 flex items-center justify-center shadow-inner text-amber-400">
                      <Scale className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-serif-heading text-lg font-bold text-white">
                        Dr. Ricardo Medina
                      </h3>
                      <p className="text-xs text-amber-400 font-medium">
                        Titular del Estudio Jurídico
                      </p>
                      <span className="text-[11px] text-slate-400">
                        Especialista en Sociedades y M&A
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
                    En actividad
                  </span>
                </div>

                {/* Lawyer Bio Excerpt */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  Asesor legal de directorios, pymes y grupos inversores. Experiencia en redacción de contratos complejos, estructuración de rondas societarias, protección de activos y defensa en crisis empresarias.
                </p>

                {/* Key Quick Stats inside Card */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/50">
                    <span className="text-2xl font-bold font-serif-heading text-amber-400 block">
                      +18
                    </span>
                    <span className="text-[11px] text-slate-300 font-medium">
                      Años de experiencia comercial
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/50">
                    <span className="text-2xl font-bold font-serif-heading text-white block">
                      +450
                    </span>
                    <span className="text-[11px] text-slate-300 font-medium">
                      Sociedades y trámites IGJ
                    </span>
                  </div>
                </div>

                {/* Popular Services Quick Access */}
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                    Gestiones más solicitadas:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => onSelectService('constitucion')}
                      className="p-2 text-left rounded-lg bg-slate-900/40 hover:bg-slate-700/50 border border-slate-700/50 text-slate-200 hover:text-amber-300 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate">Constitución Soc.</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </button>
                    <button
                      onClick={() => onSelectService('contratos')}
                      className="p-2 text-left rounded-lg bg-slate-900/40 hover:bg-slate-700/50 border border-slate-700/50 text-slate-200 hover:text-amber-300 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate">Contratos & NDA</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </button>
                    <button
                      onClick={() => onSelectService('marcas')}
                      className="p-2 text-left rounded-lg bg-slate-900/40 hover:bg-slate-700/50 border border-slate-700/50 text-slate-200 hover:text-amber-300 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate">Marcas INPI</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </button>
                    <button
                      onClick={() => onSelectService('igj')}
                      className="p-2 text-left rounded-lg bg-slate-900/40 hover:bg-slate-700/50 border border-slate-700/50 text-slate-200 hover:text-amber-300 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate">Trámites IGJ</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Office Info Footer */}
                <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-700/60 flex items-center justify-between">
                  <span>📍 Av. Corrientes 1234, CABA</span>
                  <span>⏰ Lun a Vie 9-18 hs</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

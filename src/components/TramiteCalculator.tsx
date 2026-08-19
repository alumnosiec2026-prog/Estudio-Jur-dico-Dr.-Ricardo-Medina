import React, { useState } from 'react';
import { 
  Calculator, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Send, 
  MessageSquare, 
  Sparkles, 
  ArrowRight,
  ShieldAlert,
  Download,
  Copy,
  Building,
  HelpCircle
} from 'lucide-react';
import { SERVICES_DATA, LAWYER_INFO } from '../data/servicesData';

interface TramiteCalculatorProps {
  onShowToast: (title: string, desc?: string, type?: 'info' | 'success' | 'warning') => void;
  onOpenBookingWithDetails: (details: string) => void;
}

export const TramiteCalculator: React.FC<TramiteCalculatorProps> = ({
  onShowToast,
  onOpenBookingWithDetails
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('constitucion');
  const [companyType, setCompanyType] = useState<'nueva' | 'pyme' | 'corporativa'>('nueva');
  const [urgency, setUrgency] = useState<'normal' | 'urgente'>('normal');
  const [jurisdiction, setJurisdiction] = useState<'caba' | 'pba' | 'nacional'>('caba');

  const activeService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];

  // Calculate estimated timeline & priority recommendations
  const getTimeline = () => {
    if (selectedServiceId === 'constitucion') {
      return urgency === 'urgente' ? '7 a 10 días hábiles (Trámite Urgente IGJ)' : '12 a 18 días hábiles (Trámite Ordinario)';
    }
    if (selectedServiceId === 'contratos') {
      return urgency === 'urgente' ? '24 a 48 hs hábiles' : '3 a 5 días hábiles';
    }
    if (selectedServiceId === 'marcas') {
      return 'Búsqueda de antecedentes en 24 hs · Presentación formal en el día';
    }
    if (selectedServiceId === 'igj') {
      return urgency === 'urgente' ? '4 a 7 días hábiles' : '10 a 15 días hábiles';
    }
    if (selectedServiceId === 'concursos') {
      return 'Intervención inmediata dentro de las 24 hs hábiles';
    }
    return activeService.timeframe;
  };

  const generateWhatsAppMessage = () => {
    const jurisText = jurisdiction === 'caba' ? 'CABA (IGJ)' : jurisdiction === 'pba' ? 'Prov. de Buenos Aires (DPPJ)' : 'Nivel Nacional';
    const urgencyText = urgency === 'urgente' ? 'Urgente' : 'Ordinario';
    const msg = `Hola Dr. Medina, quisiera consultar presupuesto y asesoramiento para el trámite de *${activeService.title}* en *${jurisText}*, modalidad *${urgencyText}*.`;
    return encodeURIComponent(msg);
  };

  const handleCopySummary = () => {
    const text = `Consulta: ${activeService.title}\nJurisdicción: ${jurisdiction.toUpperCase()}\nModalidad: ${urgency}\nPlazo Estimado: ${getTimeline()}\nRequisitos:\n${activeService.requirements.map(r => '- ' + r).join('\n')}`;
    navigator.clipboard.writeText(text);
    onShowToast('Copiado al portapapeles', 'El resumen del trámite fue copiado con éxito.', 'success');
  };

  return (
    <section id="simulador" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-300">
            <Calculator className="w-3.5 h-3.5" />
            <span>Simulador Interactivo de Gestiones</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Planificá tu trámite societario o comercial
          </h2>

          <p className="text-slate-300 text-sm sm:text-base">
            Seleccioná el tipo de gestión, tu jurisdicción y el nivel de urgencia para obtener la hoja de ruta, requisitos y plazos estimados.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Form (Left Col) */}
          <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            
            {/* 1. Service Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                1. Seleccioná el trámite legal
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES_DATA.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`p-3 text-left rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                      selectedServiceId === srv.id
                        ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold shadow-md'
                        : 'bg-slate-800/60 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{srv.title}</span>
                    {selectedServiceId === srv.id && <CheckCircle2 className="w-4 h-4 text-slate-950 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Jurisdiction Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                2. Jurisdicción de radicación
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'caba', label: 'CABA (IGJ)' },
                  { id: 'pba', label: 'Prov. Bs. As. (DPPJ)' },
                  { id: 'nacional', label: 'Nacional (INPI / Fed.)' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setJurisdiction(item.id as any)}
                    className={`py-2.5 px-3 text-center rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                      jurisdiction === item.id
                        ? 'bg-slate-800 text-amber-300 border-amber-400 font-bold'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Urgency Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                3. Plazo y prioridad de resolución
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUrgency('normal')}
                  className={`p-3 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                    urgency === 'normal'
                      ? 'bg-slate-800 text-white border-amber-400 font-semibold'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-bold block text-slate-200">Trámite Ordinario</span>
                  <span className="text-[11px] text-slate-400">Plazos habituales de mesa de entradas</span>
                </button>

                <button
                  type="button"
                  onClick={() => setUrgency('urgente')}
                  className={`p-3 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                    urgency === 'urgente'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400 font-semibold'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-bold block text-amber-300 flex items-center gap-1">
                    Trámite Urgente ⚡
                  </span>
                  <span className="text-[11px] text-slate-300">Con arancel de pronto despacho</span>
                </button>
              </div>
            </div>

          </div>

          {/* Result Card (Right Col) */}
          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                  Hoja de Ruta Personalizada
                </span>
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-white">
                  {activeService.title}
                </h3>
              </div>

              <div className="text-right">
                <span className="text-[11px] text-slate-400 uppercase block font-semibold">
                  Tiempo estimado
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-300 flex items-center gap-1 justify-end">
                  <Clock className="w-4 h-4" />
                  {getTimeline()}
                </span>
              </div>
            </div>

            {/* Checklist of required documents */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5 block flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-400" />
                Documentación requerida para iniciar:
              </span>
              <div className="space-y-2">
                {activeService.requirements.map((req, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Steps overview */}
            <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800 text-xs text-slate-300 space-y-1">
              <span className="font-semibold text-amber-300 block">Etapas del proceso:</span>
              <p>{activeService.steps.join(' → ')}</p>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${LAWYER_INFO.contact.whatsappRaw}?text=${generateWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onShowToast('Redirigiendo a WhatsApp', 'Enviando consulta preformateada al Dr. Medina...', 'info')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm text-emerald-300 bg-emerald-950 border border-emerald-700 hover:bg-emerald-900 transition-colors cursor-pointer shadow-md"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Consultar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl font-semibold text-xs text-slate-300 bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>Copiar Resumen</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-400 text-center">
              🏛️ Todos los trámites son suscriptos con dictamen y firma legal colegiada en CPACF y CALP.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

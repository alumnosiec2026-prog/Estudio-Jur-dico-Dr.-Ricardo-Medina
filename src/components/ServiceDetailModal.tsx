import React from 'react';
import { 
  X, 
  Clock, 
  Building2, 
  FileText, 
  Handshake, 
  ShieldCheck, 
  FileCheck, 
  Scale, 
  CheckCircle2, 
  ListChecks, 
  Package, 
  ArrowRight,
  MessageSquare,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { ServiceItem } from '../types';
import { LAWYER_INFO } from '../data/servicesData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenBooking: (serviceTitle: string) => void;
  onOpenWhatsApp: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onOpenBooking,
  onOpenWhatsApp
}) => {
  if (!service) return null;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-7 h-7" />;
      case 'FileText': return <FileText className="w-7 h-7" />;
      case 'Handshake': return <Handshake className="w-7 h-7" />;
      case 'ShieldCheck': return <ShieldCheck className="w-7 h-7" />;
      case 'FileCheck': return <FileCheck className="w-7 h-7" />;
      case 'Scale': return <Scale className="w-7 h-7" />;
      default: return <Scale className="w-7 h-7" />;
    }
  };

  return (
    <div 
      id="service-detail-modal" 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with background styling */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-b border-slate-800">
          <button
            id="close-service-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0">
              {getIcon(service.iconName)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {service.badge}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Plazo: {service.timeframe}</span>
                </span>
              </div>
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white">
                {service.title}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                {service.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto custom-scrollbar">
          {/* Main Description */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-sm text-slate-200 leading-relaxed">
            {service.fullDetail}
          </div>

          {/* Included Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Alcance del servicio profesional</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-800 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements & Documents */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
              <ListChecks className="w-4 h-4 text-blue-400" />
              <span>Documentación e información requerida</span>
            </h4>
            <div className="space-y-2">
              {service.requirements.map((req, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/20 border border-slate-800/60 text-xs sm:text-sm text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-400 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-step Process */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-purple-400" />
              <span>Pasos del trámite con nuestro estudio</span>
            </h4>
            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-700">
              {service.steps.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-amber-500 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-950">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Final Deliverables */}
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              Entregables finales para tu empresa
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
              {service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-5 sm:p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-400 text-center sm:text-left">
            <p>Atención directa por <span className="text-slate-200 font-semibold">{LAWYER_INFO.name}</span></p>
            <p>CPACF T° 123 F° 456 · CALP 78.934</p>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenWhatsApp(service.title);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-950 border border-emerald-700 hover:bg-emerald-900 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Consultar WhatsApp</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenBooking(service.title);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Consulta</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

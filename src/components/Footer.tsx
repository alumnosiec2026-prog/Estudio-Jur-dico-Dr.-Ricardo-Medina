import React from 'react';
import { Scale, ShieldCheck, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { LAWYER_INFO, SERVICES_DATA } from '../data/servicesData';

interface FooterProps {
  onSelectService: (serviceId: string) => void;
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectService,
  onOpenBooking,
  onOpenWhatsApp
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs leading-relaxed">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Identity & Credentials */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-heading text-lg font-bold text-white">
                  Dr. Ricardo Medina
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  Derecho Comercial & Corporativo
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs">
              Asesoramiento legal integral para empresas, startups y directorios en Argentina y el exterior. Especialistas en derecho societario, contratos estratégicos, fusiones y marcas.
            </p>

            {/* Official Bar Registrations */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-slate-300">
              <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>Matrículas Profesionales Verificadas</span>
              </div>
              <p className="text-slate-300 font-medium">
                • CPACF: Tomo 123 Folio 456 (CABA)
              </p>
              <p className="text-slate-300 font-medium">
                • CALP: Legajo 78.934 (Provincia de Bs. As.)
              </p>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Áreas de Práctica & Trámites
            </h4>
            <ul className="space-y-2">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onSelectService(srv.id)}
                    className="hover:text-amber-400 text-slate-400 transition-colors text-left text-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <span className="text-amber-500">›</span>
                    <span>{srv.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Contacto & Sede
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{LAWYER_INFO.contact.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{LAWYER_INFO.contact.phoneDisplay} / {LAWYER_INFO.contact.phoneSecondary}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${LAWYER_INFO.contact.email}`} className="hover:text-amber-300 transition-colors">
                  {LAWYER_INFO.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{LAWYER_INFO.contact.hours}</span>
              </p>
            </div>
          </div>

          {/* Col 4: Fast Actions */}
          <div className="lg:col-span-2 space-y-3 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider text-xs mb-3">
                Acciones Rápidas
              </h4>
              <div className="space-y-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-2 px-3 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300 transition-colors shadow-sm text-center cursor-pointer"
                >
                  Agendar Consulta
                </button>
                <button
                  onClick={onOpenWhatsApp}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold text-xs hover:bg-emerald-900 transition-colors text-center cursor-pointer"
                >
                  WhatsApp Directo
                </button>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors pt-4"
            >
              <ArrowUp className="w-4 h-4 text-amber-400" />
              <span>Volver arriba</span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Disclaimer & Copyright Bar */}
      <div className="bg-slate-900/90 border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 text-center md:text-left">
          <div>
            <p className="text-slate-300 font-medium">
              © {new Date().getFullYear()} Estudio Medina & Asociados · Abogados Comerciales. Todos los derechos reservados.
            </p>
            <p className="text-slate-500 mt-0.5">
              Mat. CPACF T° 123 F° 456 · CALP 78.934 · Asesoría legal en Argentina y el Mercosur.
            </p>
          </div>

          <div className="text-slate-500">
            Diseño profesional · Derecho Corporativo & Societario
          </div>
        </div>
      </div>
    </footer>
  );
};

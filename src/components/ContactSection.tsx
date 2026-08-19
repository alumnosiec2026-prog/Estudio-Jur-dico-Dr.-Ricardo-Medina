import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  ExternalLink, 
  Copy,
  Building,
  ShieldCheck
} from 'lucide-react';
import { LAWYER_INFO, SERVICES_DATA } from '../data/servicesData';

interface ContactSectionProps {
  onShowToast: (title: string, desc?: string, type?: 'info' | 'success' | 'warning') => void;
  onOpenBooking: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast, onOpenBooking }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'Constitución de Sociedades',
    message: ''
  });

  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      onShowToast('Faltan datos', 'Por favor completá nombre y correo electrónico.', 'warning');
      return;
    }

    const subject = encodeURIComponent(`Consulta Legal Web - ${formData.service} - ${formData.name}`);
    const body = encodeURIComponent(
      `Hola Dr. Ricardo Medina,\n\nMi nombre es ${formData.name} (${formData.company || 'Particular'}).\nMe comunico por el siguiente trámite: ${formData.service}.\nTeléfono: ${formData.phone || 'No especificado'}\n\nMensaje:\n${formData.message || 'Solicito información y presupuesto sobre este servicio.'}\n\nSaludos cordiales.`
    );

    window.location.href = `mailto:${LAWYER_INFO.contact.email}?subject=${subject}&body=${body}`;
    setIsSent(true);
    onShowToast('Cliente de correo iniciado', 'Abriendo tu aplicación de correo para enviar la consulta.', 'info');
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onShowToast('Copiado', `${label} copiado al portapapeles.`, 'success');
  };

  const openWhatsAppDirect = () => {
    const text = encodeURIComponent('Hola Dr. Medina, me gustaría consultar sobre asesoramiento comercial y societario.');
    window.open(`https://wa.me/${LAWYER_INFO.contact.whatsappRaw}?text=${text}`, '_blank');
    onShowToast('Redirigiendo a WhatsApp', 'Abriendo chat con el Dr. Medina...', 'info');
  };

  return (
    <section id="contacto" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-300">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contacto Directo & Atención Inmediata</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            ¿Necesita asesoramiento comercial?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Consúltenos sin compromiso. Respondemos en el día con diagnóstico preliminar y propuesta de trabajo a medida.
          </p>
        </div>

        {/* Grid: Info cards & interactive form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Contact Details & Location */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Contact Items */}
            <div className="space-y-4">
              
              {/* WhatsApp Item */}
              <div 
                onClick={openWhatsAppDirect}
                className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 hover:border-emerald-500 hover:bg-emerald-950/70 transition-all cursor-pointer group shadow-lg flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                      Mensaje Inmediato
                    </span>
                    <span className="font-bold text-white text-base group-hover:text-emerald-300 transition-colors">
                      WhatsApp: {LAWYER_INFO.contact.phoneDisplay}
                    </span>
                    <span className="text-xs text-slate-300 block mt-0.5">
                      Respuesta en el día para consultas de empresas
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
              </div>

              {/* Email Item */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all group flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Correo Oficial del Estudio
                    </span>
                    <a 
                      href={`mailto:${LAWYER_INFO.contact.email}`}
                      className="font-bold text-white text-sm sm:text-base hover:text-amber-300 transition-colors break-all"
                    >
                      {LAWYER_INFO.contact.email}
                    </a>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Envío de pliegos, estatutos y contratos para cotización
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(LAWYER_INFO.contact.email, 'Email')}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                  title="Copiar email"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              {/* Address / Office Item */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Oficinas Comerciales
                    </span>
                    <span className="font-bold text-white text-base">
                      {LAWYER_INFO.contact.address}
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Zona Tribunales / Obelisco · CABA
                    </span>
                  </div>
                </div>
                <a
                  href={LAWYER_INFO.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                  title="Ver en Google Maps"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Hours Item */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Horario de Atención
                  </span>
                  <span className="font-bold text-white text-base">
                    {LAWYER_INFO.contact.hours}
                  </span>
                  <span className="text-xs text-slate-400 block mt-0.5">
                    Tel: {LAWYER_INFO.contact.phoneSecondary}
                  </span>
                </div>
              </div>

            </div>

            {/* Quick booking CTA Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 text-slate-200 text-xs space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>Atención confidencial personalizada</span>
              </div>
              <p>
                ¿Preferís coordinar un horario para reunión presencial o videollamada?
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300 transition-colors shadow-md"
              >
                Agendar Consulta con el Dr. Medina
              </button>
            </div>

          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="border-b border-slate-800 pb-4">
              <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-white">
                Enviar consulta por correo electrónico
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Completá el formulario para remitir tu consulta directamente a la casilla profesional del Dr. Ricardo Medina.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Nombre y Apellido *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Dr. / Lic. / Martín Rodríguez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Empresa / Razón Social
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Inversiones SA / Emprendimiento"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="martin@empresa.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Teléfono / Celular
                  </label>
                  <input
                    type="tel"
                    placeholder="+54 11 ..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Motivo o Tipo de Trámite
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  {SERVICES_DATA.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                  <option value="Otra gestión societaria o comercial">Otra gestión societaria o comercial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Detalle de la consulta
                </label>
                <textarea
                  rows={4}
                  placeholder="Por favor detallá el estado de la sociedad, requerimientos del contrato o dudas legales..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[11px] text-slate-400">
                  🔒 Datos protegidos bajo secreto profesional (Ley 23.187).
                </span>

                <button
                  type="submit"
                  id="submit-contact-email-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Consulta</span>
                </button>
              </div>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

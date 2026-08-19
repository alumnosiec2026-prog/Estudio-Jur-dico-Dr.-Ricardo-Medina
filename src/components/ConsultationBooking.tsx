import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Video, 
  User, 
  Building, 
  Mail, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  X, 
  Download,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { BookingFormData } from '../types';
import { SERVICES_DATA, LAWYER_INFO } from '../data/servicesData';

interface ConsultationBookingProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  onShowToast: (title: string, desc?: string, type?: 'info' | 'success' | 'warning') => void;
}

export const ConsultationBooking: React.FC<ConsultationBookingProps> = ({
  isOpen,
  onClose,
  defaultService,
  onShowToast
}) => {
  if (!isOpen) return null;

  // Generate tomorrow's date as default
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formattedTomorrow = tomorrow.toISOString().split('T')[0];

  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceType: defaultService || SERVICES_DATA[0].title,
    modality: 'presencial',
    date: formattedTomorrow,
    timeSlot: '11:00',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '09:30', '11:00', '14:00', '15:30', '16:30', '17:30'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      onShowToast('Campos requeridos', 'Por favor completá tu nombre, email y teléfono de contacto.', 'warning');
      return;
    }

    setIsSubmitted(true);
    onShowToast('Consulta Agendada', 'Tu solicitud de consulta fue registrada con éxito.', 'success');
  };

  const handleDownloadIcs = () => {
    const title = `Consulta Legal - Dr. Ricardo Medina (${formData.serviceType})`;
    const location = formData.modality === 'presencial' ? LAWYER_INFO.contact.address : 'Videollamada Google Meet';
    const description = `Consulta de asesoría legal sobre ${formData.serviceType} para ${formData.name} (${formData.company || 'Particular'}).`;
    
    const [year, month, day] = formData.date.split('-');
    const [hours, minutes] = formData.timeSlot.split(':');
    
    const startDate = `${year}${month}${day}T${hours.padStart(2, '0')}${minutes.padStart(2, '0')}00`;
    const endHour = (parseInt(hours, 10) + 1).toString().padStart(2, '0');
    const endDate = `${year}${month}${day}T${endHour}${minutes.padStart(2, '0')}00`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Estudio Juridico Dr Ricardo Medina//ES',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      `DTSTART:${startDate}`,
      `DTEND:${endDate}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `consulta-dr-medina-${formData.date}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('Evento descargado', 'Se descargó el archivo .ics para agregar a tu calendario.', 'info');
  };

  const handleSendWhatsAppConfirmation = () => {
    const modalityText = formData.modality === 'presencial' ? 'Presencial (Estudio CABA)' : 'Virtual (Videollamada)';
    const text = `Hola Dr. Ricardo Medina, acabo de solicitar una consulta:\n- *Nombre:* ${formData.name}\n- *Empresa:* ${formData.company || 'N/A'}\n- *Tema:* ${formData.serviceType}\n- *Modalidad:* ${modalityText}\n- *Fecha propuesta:* ${formData.date} a las ${formData.timeSlot} hs.\n- *Teléfono:* ${formData.phone}\nQuedo atento a su confirmación.`;
    window.open(`https://wa.me/${LAWYER_INFO.contact.whatsappRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div 
      id="booking-modal-overlay" 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-800">
          <button
            id="close-booking-modal-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white">
                Agendar Consulta Legal
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Atención directa con el Dr. Ricardo Medina · Av. Corrientes 1234, CABA o Videollamada
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
            
            {/* Modality Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Modalidad de la reunión
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, modality: 'presencial' })}
                  className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    formData.modality === 'presencial'
                      ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold shadow-md'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>Presencial en Estudio (CABA)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, modality: 'virtual' })}
                  className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    formData.modality === 'virtual'
                      ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold shadow-md'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Virtual (Google Meet / Zoom)</span>
                </button>
              </div>
            </div>

            {/* Service & Subject */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Área o Trámite a Consultar
              </label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              >
                {SERVICES_DATA.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title} ({s.badge})
                  </option>
                ))}
                <option value="Otra consulta comercial o societaria">Otra consulta comercial o societaria</option>
              </select>
            </div>

            {/* Date & Time Slot Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Fecha Propuesta
                </label>
                <input
                  type="date"
                  value={formData.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Horario Preferido
                </label>
                <select
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot} hs
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Personal & Company Data */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Nombre y Apellido *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Ej. Juan Pérez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Empresa / Razón Social
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Ej. Distribuidora Sur SRL"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Correo Electrónico *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    placeholder="juan@empresa.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Teléfono / WhatsApp *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    placeholder="+54 9 11 ..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Breve descripción del caso (opcional)
              </label>
              <textarea
                rows={2}
                placeholder="Comentarios adicionales, estado actual del trámite o dudas específicas..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Submit button */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Estricto secreto y confidencialidad profesional</span>
              </div>

              <button
                type="submit"
                id="submit-booking-form-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <span>Confirmar Solicitud</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        ) : (
          /* Confirmation View */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-heading text-2xl font-bold text-white">
                ¡Solicitud de Consulta Registrada!
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Hemos recibido tu solicitud para el <strong className="text-amber-300">{formData.date}</strong> a las <strong className="text-amber-300">{formData.timeSlot} hs</strong> ({formData.modality === 'presencial' ? 'Presencial en Av. Corrientes 1234, CABA' : 'Virtual por Videollamada'}).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left max-w-md mx-auto text-xs space-y-2">
              <p><strong className="text-slate-400">Cliente:</strong> {formData.name} {formData.company ? `(${formData.company})` : ''}</p>
              <p><strong className="text-slate-400">Trámite:</strong> {formData.serviceType}</p>
              <p><strong className="text-slate-400">Email:</strong> {formData.email}</p>
              <p><strong className="text-slate-400">Teléfono:</strong> {formData.phone}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleSendWhatsAppConfirmation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-950 border border-emerald-700 hover:bg-emerald-900 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Notificar por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-200 bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>Guardar en Calendario (.ics)</span>
              </button>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Cerrar ventana
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CredentialsBanner } from './components/CredentialsBanner';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { TramiteCalculator } from './components/TramiteCalculator';
import { ConsultationBooking } from './components/ConsultationBooking';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { ServiceItem, ToastMessage } from './types';
import { SERVICES_DATA, LAWYER_INFO } from './data/servicesData';
import { MessageSquare, PhoneCall, Calendar } from 'lucide-react';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDefaultService, setBookingDefaultService] = useState<string | undefined>(undefined);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, description?: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { id, title, description, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleOpenBooking = (serviceTitle?: string) => {
    setBookingDefaultService(serviceTitle || SERVICES_DATA[0].title);
    setIsBookingOpen(true);
  };

  const handleOpenWhatsApp = (serviceTitle?: string) => {
    let msg = 'Hola Dr. Ricardo Medina, me contacto desde su sitio web para consultar sobre asesoramiento comercial.';
    if (serviceTitle) {
      msg = `Hola Dr. Ricardo Medina, quisiera consultar sobre el trámite de *${serviceTitle}*.`;
    }
    window.open(`https://wa.me/${LAWYER_INFO.contact.whatsappRaw}?text=${encodeURIComponent(msg)}`, '_blank');
    addToast('WhatsApp', 'Abriendo chat directo con el Dr. Medina...', 'info');
  };

  const handleSelectServiceById = (serviceId: string) => {
    const srv = SERVICES_DATA.find((s) => s.id === serviceId);
    if (srv) {
      setSelectedService(srv);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/20 selection:text-amber-300">
      
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Main Navigation Header */}
      <Header
        onOpenBooking={() => handleOpenBooking()}
        onOpenWhatsApp={() => handleOpenWhatsApp()}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* 1. Hero Presentation & Official Credentials */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenWhatsApp={() => handleOpenWhatsApp()}
          onSelectService={handleSelectServiceById}
        />

        {/* 2. Key Metrics & Value Proposition */}
        <CredentialsBanner />

        {/* 3. The 6 Core Commercial Procedures & Services */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onOpenBooking={(serviceTitle) => handleOpenBooking(serviceTitle)}
        />

        {/* 4. Interactive Trámite Simulator & Document Checklist */}
        <TramiteCalculator
          onShowToast={addToast}
          onOpenBookingWithDetails={(details) => handleOpenBooking(details)}
        />

        {/* 5. Frequently Asked Questions */}
        <FaqSection onOpenWhatsApp={() => handleOpenWhatsApp()} />

        {/* 6. Direct Contact & Office Information */}
        <ContactSection
          onShowToast={addToast}
          onOpenBooking={() => handleOpenBooking()}
        />

      </main>

      {/* Footer with legal accreditation & copyright */}
      <Footer
        onSelectService={handleSelectServiceById}
        onOpenBooking={() => handleOpenBooking()}
        onOpenWhatsApp={() => handleOpenWhatsApp()}
      />

      {/* Modal: Deep-dive Service details & Requirements */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenBooking={(serviceTitle) => handleOpenBooking(serviceTitle)}
        onOpenWhatsApp={(serviceTitle) => handleOpenWhatsApp(serviceTitle)}
      />

      {/* Modal: Interactive Appointment Booking */}
      <ConsultationBooking
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultService={bookingDefaultService}
        onShowToast={addToast}
      />

      {/* Floating Quick WhatsApp & Call Button for Mobile/Desktop */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-2">
        <a
          href={`https://wa.me/${LAWYER_INFO.contact.whatsappRaw}?text=${encodeURIComponent('Hola Dr. Medina, me gustaría hacer una consulta legal.')}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => addToast('WhatsApp Directo', 'Iniciando conversación con el Dr. Medina...', 'info')}
          className="p-3.5 sm:px-4 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-2xl shadow-emerald-500/30 flex items-center gap-2 hover:scale-105 transition-all group"
          aria-label="Contactar por WhatsApp al Dr. Medina"
        >
          <MessageSquare className="w-5 h-5 fill-current" />
          <span className="hidden sm:inline text-xs font-bold">Consultar por WhatsApp</span>
        </a>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Scale, 
  Menu, 
  X, 
  Calendar, 
  MessageSquare,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { LAWYER_INFO } from '../data/servicesData';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenWhatsApp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenWhatsApp }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Servicios & Trámites', href: '#servicios' },
    { name: 'Simulador / Cotizador', href: '#simulador' },
    { name: 'Preguntas Frecuentes', href: '#faq' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full bg-slate-900 border-b border-slate-800 shadow-md">
      {/* Top utility bar */}
      <div id="top-bar" className="hidden md:block bg-slate-950/80 border-b border-slate-800/80 text-xs text-slate-300 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{LAWYER_INFO.contact.addressShort}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{LAWYER_INFO.contact.hours}</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Atención activa en CABA y Prov. de Bs. As.</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-slate-300">
            <a 
              href={`tel:${LAWYER_INFO.contact.phoneSecondary.replace(/\s+/g, '')}`}
              className="hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{LAWYER_INFO.contact.phoneSecondary}</span>
            </a>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>CPACF T° 123 F° 456 · CALP 78.934</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Lawyer Name */}
          <a href="#hero" id="brand-logo" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Scale className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="font-serif-heading text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
                <span>Dr. Ricardo Medina</span>
              </div>
              <p className="text-xs text-amber-400 font-medium tracking-wide uppercase">
                Derecho Comercial & Corporativo
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              id="header-whatsapp-btn"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 hover:bg-emerald-900/60 hover:text-emerald-200 transition-all cursor-pointer shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </button>

            <button
              id="header-booking-btn"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition-all shadow-md shadow-amber-500/20 hover:shadow-amber-500/30 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Consulta</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Abrir menú de navegación"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-200 hover:text-amber-400 hover:bg-slate-800/80 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Consulta Legal</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-emerald-300 bg-emerald-950 border border-emerald-700"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Contactar por WhatsApp</span>
            </button>
          </div>

          <div className="pt-2 text-xs text-slate-400 space-y-1">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> {LAWYER_INFO.contact.addressShort}
            </p>
            <p className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-400" /> {LAWYER_INFO.contact.phoneDisplay}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { FAQ_DATA, LAWYER_INFO } from '../data/servicesData';

interface FaqSectionProps {
  onOpenWhatsApp: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenWhatsApp }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/20 text-amber-300">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Guía Práctica y Preguntas Frecuentes</span>
          </div>

          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-white">
            Dudas habituales sobre trámites societarios y comerciales
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Respuestas claras a las principales inquietudes de directores, socios y emprendedores.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3.5">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen 
                    ? 'bg-slate-800/90 border-amber-500/40 shadow-lg' 
                    : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600'
                }`}
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block">
                      {faq.category}
                    </span>
                    <span className="font-serif-heading text-base sm:text-lg font-bold text-white block">
                      {faq.question}
                    </span>
                  </div>

                  <div className={`p-2 rounded-full bg-slate-700/60 text-slate-300 shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-amber-400 text-slate-950' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-700/50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unresolved doubt prompt */}
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif-heading text-lg font-bold text-white">
              ¿Tenés una consulta específica sobre tu empresa?
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Envianos tu inquietud y te respondemos en el día sin compromiso.
            </p>
          </div>

          <button
            onClick={onOpenWhatsApp}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-950 border border-emerald-700 hover:bg-emerald-900 transition-colors shrink-0 shadow-md cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Consultar por WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};

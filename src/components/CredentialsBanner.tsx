import React from 'react';
import { LAWYER_INFO } from '../data/servicesData';
import { Award, Briefcase, Users, FileCheck2 } from 'lucide-react';

export const CredentialsBanner: React.FC = () => {
  const statIcons = [Award, Briefcase, FileCheck2, Users];

  return (
    <section className="bg-slate-950 border-y border-slate-800 py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {LAWYER_INFO.stats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div 
                key={stat.label} 
                className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-serif-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-200 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {stat.helper}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

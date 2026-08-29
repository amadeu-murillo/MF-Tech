import React, { useState } from 'react';
import { Clock, CheckCircle2, ArrowRight, Ban } from 'lucide-react';
import { ServiceCategory, ServiceItem } from '@/types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, onSelectService }) => {
  const [filter, setFilter] = useState<ServiceCategory>('todos');

  const filtered = filter === 'todos' ? services : services.filter((s) => s.category === filter);

  const filterTabs: { id: ServiceCategory; label: string }[] = [
    { id: 'todos', label: 'Todos os Serviços' },
    { id: 'gpu', label: 'Placas de Vídeo (GPU)' },
    { id: 'hardware', label: 'Hardware & Placa-Mãe' },
    { id: 'notebook', label: 'Notebooks' },
    { id: 'software', label: 'Software & Otimização' },
  ];

  return (
    <div className="animate-fadeIn py-10 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Laboratório & Bancada</span>
          <h1 className="mt-2 text-2xl sm:text-4xl md:text-5xl font-black text-white">Catálogo Técnico</h1>
          <p className="mt-3 text-slate-400 text-xs sm:text-base">
            Consulte todas as operações executadas em bancada especializada.
          </p>
        </div>

        {/* Abas com scroll horizontal suave para mobile */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 mb-8 pb-3 border-b border-slate-800/80 -mx-4 px-4 sm:mx-0 sm:px-0">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white active:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((serv) => {
            const Icon = serv.icon;
            const isUnavailable = serv.isUnavailable;

            return (
              <div
                key={serv.id}
                className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  isUnavailable
                    ? 'border-amber-500/30 bg-slate-900/40 opacity-85'
                    : 'border-slate-800 bg-slate-900/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <div
                      className={`p-3 rounded-2xl border ${
                        isUnavailable
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-full border ${
                        isUnavailable
                          ? 'text-amber-400 bg-amber-950/60 border-amber-800/60'
                          : 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60'
                      }`}
                    >
                      {serv.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{serv.title}</h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">{serv.shortDesc}</p>

                  <div className="flex items-center gap-2 mb-5 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300">
                    <Clock
                      className={`h-4 w-4 shrink-0 ${isUnavailable ? 'text-amber-400' : 'text-cyan-400'}`}
                    />
                    <span>
                      Tempo estimado: <strong className="text-white">{serv.turnaroundTime}</strong>
                    </span>
                  </div>

                  <div className="space-y-2 mb-6">
                    {serv.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                            isUnavailable ? 'text-amber-400' : 'text-cyan-400'
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  {isUnavailable ? (
                    <button
                      disabled
                      className="w-full py-3.5 rounded-xl bg-slate-800/40 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-not-allowed opacity-80"
                    >
                      <Ban className="h-4 w-4" />
                      <span>Indisponível no momento</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onSelectService(serv.title)}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 active:opacity-90 text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <span>Solicitar Orçamento Deste Reparo</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
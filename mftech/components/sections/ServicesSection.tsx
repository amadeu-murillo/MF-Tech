import React, { useState } from 'react';
import { Clock, CheckCircle2, ArrowRight } from 'lucide-react';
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
    <div className="animate-fadeIn py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Laboratório & Bancada</span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">Catálogo Técnico de Especialidades</h1>
          <p className="mt-4 text-slate-400 text-base">
            Conheça todas as operações executadas em nosso laboratório, organizadas por categoria e arquitetura.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10 border-b border-slate-800/80 pb-6">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((serv) => {
            const Icon = serv.icon;
            return (
              <div
                key={serv.id}
                className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-3 py-1 rounded-full">
                      {serv.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{serv.title}</h3>
                  <p className="text-xs text-slate-400 mb-5 leading-relaxed">{serv.shortDesc}</p>

                  <div className="flex items-center gap-2 mb-6 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300">
                    <Clock className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>Tempo estimado: <strong className="text-white">{serv.turnaroundTime}</strong></span>
                  </div>

                  <div className="space-y-2 mb-6">
                    {serv.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-800/80">
                  <button
                    onClick={() => onSelectService(serv.title)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-95 text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <span>Solicitar Orçamento Deste Reparo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
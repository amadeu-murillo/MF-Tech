import React, { useState } from 'react';
import { ShieldCheck, Shield, Clock, Layers, HelpCircle, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/mockData';

export const AboutSection: React.FC = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Laudo Digital Transparente',
      desc: 'Fotos em microscópio e filmagens térmicas do componente reparado.',
    },
    {
      icon: Shield,
      title: 'Garantia Formal 90 Dias',
      desc: 'Termo formal cobrindo mão de obra especializada e componentes substituídos.',
    },
    {
      icon: Clock,
      title: 'Prazos Rigorosos',
      desc: 'Diagnóstico em até 24h a 48h úteis com retorno ágil de viabilidade.',
    },
    {
      icon: Layers,
      title: 'Sigilo de Dados',
      desc: 'Protocolo de proteção e preservação de dados e arquivos durante a manutenção.',
    },
  ];

  return (
    <div className="animate-fadeIn py-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Estrutura & Metodologia</span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">Engenharia e Precisão Técnica</h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Laboratório equipado com estações de retrabalho com curvas térmicas controladas, osciloscópios e diagnóstico termográfico infravermelho.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-6 rounded-3xl border border-slate-800 bg-slate-900/60 flex flex-col justify-between">
                <div>
                  <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Accordion FAQ */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Tire Suas Dúvidas</span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-white">Perguntas Frequentes (FAQ)</h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = expandedFaq === idx;
              return (
                <div key={idx} className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden transition-all">
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-cyan-300 transition-colors"
                  >
                    <span className="text-sm sm:text-base flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-cyan-400 shrink-0" />
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 mt-2">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
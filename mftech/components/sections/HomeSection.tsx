import React from 'react';
import { Sparkles, Wrench, ArrowRight, Activity, CheckCircle2, Ban } from 'lucide-react';
import { PageTab, ServiceItem, SymptomPreset } from '@/types';

interface HomeSectionProps {
  services: ServiceItem[];
  symptoms: SymptomPreset[];
  onNavigate: (page: PageTab) => void;
  onSelectSymptom: (symptom: SymptomPreset) => void;
  onSelectService: (serviceTitle: string) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  services,
  symptoms,
  onNavigate,
  onSelectSymptom,
  onSelectService,
}) => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section Mobile-First */}
      <section className="relative overflow-hidden pt-8 pb-14 sm:pt-16 sm:pb-24">
        {/* Glow de fundo */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-[550px] sm:h-[350px] bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-indigo-500/10 blur-[90px] sm:blur-[130px] -z-10 pointer-events-none rounded-full" />

        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center text-center">
            {/* Badge de Destaque */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 mb-6 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              <span className="truncate">Laboratório Especializado em Microeletrônica</span>
            </div>

            {/* Título Principal */}
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight text-white max-w-4xl leading-[1.15] text-balance">
              Diagnóstico avançado e{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                reparo de precisão
              </span>{' '}
              para seu hardware
            </h1>

            {/* Subtítulo Otimizado */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-slate-300 max-w-2xl leading-relaxed text-balance">
              Recuperação de circuitos de alimentação (VRM/DrMOS), eliminação de curtos em Placas de Vídeo, revisão térmica de alta condutividade e manutenção laboratorial de notebooks.
            </p>

            {/* CTAs Primários - Altura tátil otimizada para mobile */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto max-w-md sm:max-w-none">
              <button
                onClick={() => onNavigate('diagnostico')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-cyan-500/25 active:scale-[0.98] transition-all"
              >
                <Wrench className="h-5 w-5" />
                <span>Iniciar Triagem Online</span>
                <ArrowRight className="h-4 w-4 ml-0.5" />
              </button>

              <button
                onClick={() => onNavigate('servicos')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/90 px-7 py-4 text-base font-semibold text-slate-200 active:bg-slate-800 transition-all"
              >
                <span>Ver Serviços & Laudos</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Triagem Imediata por Sintoma */}
      <section className="py-12 sm:py-20 bg-slate-900/40 border-y border-slate-800/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                <Activity className="h-4 w-4" />
                Triagem Imediata
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Qual o sintoma do seu equipamento?
              </h2>
            </div>
            <p className="mt-2 md:mt-0 text-slate-400 text-xs sm:text-sm max-w-md">
              Toque no problema identificado para iniciar o chamado com os dados já preenchidos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {symptoms.map((preset, idx) => {
              const Icon = preset.icon;
              return (
                <button
                  key={idx}
                  onClick={() => onSelectSymptom(preset)}
                  className="group relative p-5 sm:p-6 rounded-2xl border border-slate-800/90 bg-slate-900/70 active:border-cyan-500/60 active:bg-slate-900 sm:hover:border-cyan-500/50 sm:hover:bg-slate-900 transition-all text-left flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                      <div className="p-2.5 sm:p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-105 transition-transform">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                        {preset.tag}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {preset.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-xs text-slate-400 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-400">
                    <span>Criar orçamento deste sintoma</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destaque de Serviços */}
      <section className="py-12 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Capacitação Técnica</span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-white">Especialidades da Bancada</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.slice(0, 3).map((serv) => {
              const Icon = serv.icon;
              const isUnavailable = serv.isUnavailable;

              return (
                <div
                  key={serv.id}
                  className={`rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all ${
                    isUnavailable
                      ? 'border-amber-500/30 bg-slate-900/40 opacity-90'
                      : 'border-slate-800 bg-slate-900/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 sm:mb-6">
                      <div
                        className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border ${
                          isUnavailable
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                            : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                        }`}
                      >
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </div>
                      <span
                        className={`text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full border ${
                          isUnavailable
                            ? 'text-amber-400 bg-amber-950/60 border-amber-800/60'
                            : 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60'
                        }`}
                      >
                        {serv.badge}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{serv.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 mb-5 leading-relaxed">{serv.shortDesc}</p>

                    <div className="space-y-2 mb-6 pt-4 border-t border-slate-800/80">
                      {serv.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              isUnavailable ? 'text-amber-400' : 'text-cyan-400'
                            }`}
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-800/80">
                    {isUnavailable ? (
                      <button
                        disabled
                        className="w-full py-3.5 rounded-xl bg-slate-800/50 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-not-allowed opacity-80"
                      >
                        <Ban className="h-4 w-4" />
                        <span>Indisponível no momento</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onSelectService(serv.title)}
                        className="w-full py-3.5 rounded-xl bg-slate-800 hover:bg-cyan-600 hover:text-white text-slate-200 text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <span>Solicitar Avaliação Deste Serviço</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
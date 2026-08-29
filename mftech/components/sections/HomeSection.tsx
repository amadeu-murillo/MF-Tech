import React from 'react';
import { Sparkles, Wrench, ArrowRight, Activity, CheckCircle2 } from 'lucide-react';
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
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/15 to-indigo-500/10 blur-[130px] -z-10 pointer-events-none rounded-full" />
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-300 mb-8 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span>Laboratório Especializado em Microeletrônica & GPUs</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white max-w-4xl leading-[1.1]">
              Diagnóstico avançado e{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                reparo de precisão
              </span>{' '}
              para seu hardware
            </h1>

            <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
              Especialistas em recuperação de Placas de Vídeo (GPU / Reballing / Curtos), manutenção preventiva térmica e reparo avançado de notebooks.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => onNavigate('diagnostico')}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
              >
                <Wrench className="h-5 w-5" />
                <span>Iniciar Triagem de Reparo</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onNavigate('servicos')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-8 py-4 text-base font-semibold text-slate-200 hover:bg-slate-800 transition-all"
              >
                <span>Ver Especialidades</span>
              </button>
            </div>

            {/* Badges de Confiança */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl">
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 text-left">
                <p className="text-2xl sm:text-3xl font-black text-white">+1.900</p>
                <p className="text-xs text-slate-400 mt-1">Equipamentos recuperados</p>
              </div>
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 text-left">
                <p className="text-2xl sm:text-3xl font-black text-cyan-400">90 Dias</p>
                <p className="text-xs text-slate-400 mt-1">Garantia formal nos reparos</p>
              </div>
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 text-left">
                <p className="text-2xl sm:text-3xl font-black text-white">24 Horas</p>
                <p className="text-xs text-slate-400 mt-1">Prazo médio para laudo</p>
              </div>
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 text-left">
                <p className="text-2xl sm:text-3xl font-black text-emerald-400">4.9 / 5.0</p>
                <p className="text-xs text-slate-400 mt-1">Avaliação dos clientes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Triagem por Sintoma */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-800/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                <Activity className="h-4 w-4" />
                Triagem Imediata
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Qual problema seu equipamento apresenta?
              </h2>
            </div>
            <p className="mt-3 md:mt-0 text-slate-400 text-sm max-w-md">
              Selecione o sintoma para preencher o formulário de diagnóstico automaticamente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {symptoms.map((preset, idx) => {
              const Icon = preset.icon;
              return (
                <button
                  key={idx}
                  onClick={() => onSelectSymptom(preset)}
                  className="group relative p-6 rounded-2xl border border-slate-800/90 bg-slate-900/70 hover:border-cyan-500/50 hover:bg-slate-900 transition-all text-left flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                        {preset.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {preset.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-400">
                    <span>Criar Orçamento para este sintoma</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destaque de Serviços */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Capacitação Técnica</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Soluções Laboratoriais</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.slice(0, 3).map((serv) => {
              const Icon = serv.icon;
              return (
                <div
                  key={serv.id}
                  className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-xs font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-3 py-1 rounded-full">
                        {serv.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{serv.title}</h3>
                    <p className="text-sm text-slate-400 mb-6 leading-relaxed">{serv.shortDesc}</p>
                    <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-800/80">
                      {serv.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-800/80">
                    <button
                      onClick={() => onSelectService(serv.title)}
                      className="w-full py-3 rounded-xl bg-slate-800 hover:bg-cyan-600 hover:text-white text-slate-200 text-sm font-semibold transition-all flex items-center justify-center gap-2"
                    >
                      <span>Solicitar Avaliação Deste Serviço</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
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
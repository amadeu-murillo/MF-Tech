import React from 'react';
import { ShieldCheck, Cpu, HardDrive, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden py-20 sm:py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-400 mb-6">
            <ShieldCheck className="h-4 w-4" />
            Assistência Técnica Especializada
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl">
            Diagnóstico preciso e performance máxima para seu equipamento
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl">
            Soluções completas em manutenção preventiva e corretiva, reparo de hardware e instalação de softwares para computadores e notebooks.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5500000000000?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20meu%20computador"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-500 transition-all"
            >
              Falar com um Técnico
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/50 px-6 py-3.5 text-base font-semibold text-slate-300 hover:bg-slate-800 transition-all"
            >
              Ver Nossos Serviços
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 text-left w-full max-w-3xl border-t border-slate-800/80 pt-8">
            <div className="flex items-center gap-3">
              <Cpu className="h-6 w-6 text-blue-400" />
              <div>
                <p className="text-sm font-semibold text-white">Bancada Completa</p>
                <p className="text-xs text-slate-400">Testes de estresse e componentes</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <HardDrive className="h-6 w-6 text-blue-400" />
              <div>
                <p className="text-sm font-semibold text-white">Upgrades Ágeis</p>
                <p className="text-xs text-slate-400">Instalação de SSD e memórias</p>
              </div>
            </div>
            <div className="flex items-center gap-3 col-span-2 md:col-span-1">
              <ShieldCheck className="h-6 w-6 text-blue-400" />
              <div>
                <p className="text-sm font-semibold text-white">Garantia no Serviço</p>
                <p className="text-xs text-slate-400">Transparência em cada etapa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
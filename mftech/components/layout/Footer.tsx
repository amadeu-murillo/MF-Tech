import React from 'react';
import { Cpu } from 'lucide-react';
import { PageTab } from '@/types';

interface FooterProps {
  onNavigate: (page: PageTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-12 text-slate-400 text-xs">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
                  <Cpu className="h-4 w-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-lg font-black text-white">MF TECH</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Assistência técnica especializada em microeletrônica, recuperação de GPUs e manutenção preventiva de hardware.
            </p>
          </div>

          <div>
            <p className="font-bold text-slate-200 uppercase tracking-wider mb-3">Navegação Rápida</p>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-cyan-400 transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('servicos')} className="hover:text-cyan-400 transition-colors">
                  Catálogo de Serviços
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('diagnostico')} className="hover:text-cyan-400 transition-colors">
                  Triagem & Orçamento
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('rastreio')} className="hover:text-cyan-400 transition-colors">
                  Rastrear Ordem de Serviço
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-slate-200 uppercase tracking-wider mb-3">Especialidades</p>
            <ul className="space-y-2">
              <li className="text-slate-400">Reballing BGA em Placas de Vídeo</li>
              <li className="text-slate-400">Recuperação de Linhas de VRM / DrMOS</li>
              <li className="text-slate-400">Revisão Térmica com Thermal Pads de Alta Condutividade</li>
              <li className="text-slate-400">Microeletrônica de Notebooks Gamer</li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-slate-200 uppercase tracking-wider mb-3">Atendimento Laboratorial</p>
            <p className="text-slate-400 leading-relaxed mb-3">
              Envios para todo o território nacional e atendimento presencial em bancada especializada.
            </p>
            <span className="inline-flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Bancada Ativa
            </span>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <p>© {new Date().getFullYear()} MF Tech Assistência & Hardware. Todos os direitos reservados.</p>
          <p>Laboratório de microeletrônica avançada</p>
        </div>
      </div>
    </footer>
  );
};
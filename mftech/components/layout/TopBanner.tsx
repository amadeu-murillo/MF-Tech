import React from 'react';
import { Search } from 'lucide-react';
import { PageTab } from '@/types';

interface TopBannerProps {
  onNavigate: (page: PageTab) => void;
  onQuickTrack: (code: string) => void;
}

export const TopBanner: React.FC<TopBannerProps> = ({ onNavigate, onQuickTrack }) => {
  return (
    <div className="bg-slate-900/90 border-b border-slate-800 text-xs py-2 px-4 text-slate-400">
      <div className="container mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-slate-300 font-medium">Bancada Aberta & Operando:</span>
          <span className="hidden sm:inline text-slate-400">Recebendo equipamentos para laudo de 24h</span>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <button
            onClick={() => {
              onQuickTrack('MF-849201');
              onNavigate('rastreio');
            }}
            className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-slate-300"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span>Consultar O.S. (Ex: MF-849201)</span>
          </button>
          <span className="text-slate-700 hidden md:inline">|</span>
          <span className="hidden md:inline text-slate-400">Seg - Sex: 08h30 às 18h30</span>
        </div>
      </div>
    </div>
  );
};
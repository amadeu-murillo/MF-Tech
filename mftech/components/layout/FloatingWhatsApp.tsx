import React from 'react';
import { MessageSquare } from 'lucide-react';

interface FloatingWhatsAppProps {
  url: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ url }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Atendimento no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3.5 text-white shadow-2xl shadow-emerald-950/60 hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all group border border-emerald-400/30"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
      </span>
      <MessageSquare className="h-5 w-5 fill-current" />
      <span className="text-xs font-bold pr-1 hidden sm:inline">Suporte da Bancada</span>
    </a>
  );
};
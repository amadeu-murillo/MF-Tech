import React, { useState } from 'react';
import { Search, AlertTriangle, FileText, Activity, MessageSquare } from 'lucide-react';
import { OrderStatus } from '@/types';
import { Stepper } from '@/components/ui/Stepper';

interface TrackingSectionProps {
  ordersDatabase: Record<string, OrderStatus>;
  initialOrder: OrderStatus | null;
  whatsappUrlBuilder: (msg: string) => string;
}

export const TrackingSection: React.FC<TrackingSectionProps> = ({
  ordersDatabase,
  initialOrder,
  whatsappUrlBuilder,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderStatus | null>(initialOrder);
  const [hasError, setHasError] = useState(false);

  const handleSearch = (code?: string) => {
    const target = (code || searchInput).trim().toUpperCase();
    if (!target) return;

    if (ordersDatabase[target]) {
      setSelectedOrder(ordersDatabase[target]);
      setHasError(false);
    } else {
      setSelectedOrder(null);
      setHasError(true);
    }
  };

  return (
    <div className="animate-fadeIn py-16">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Transparência em Tempo Real</span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">Rastreamento de Bancada</h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Consulte a posição atual, notas dos técnicos laboratoriais e laudo do seu chamado.
          </p>
        </div>

        {/* Formulário de Busca */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 mb-10 shadow-xl backdrop-blur-md">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Digite a O.S. (Ex: MF-849201 ou MF-331904)"
                className="w-full rounded-2xl border border-slate-800 bg-slate-950 pl-12 pr-4 py-4 text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none uppercase font-mono tracking-wider transition-all"
              />
            </div>
            <button
              type="submit"
              className="py-4 px-8 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <Search className="h-4 w-4" />
              <span>Consultar</span>
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>Códigos de demonstração:</span>
            <button
              type="button"
              onClick={() => {
                setSearchInput('MF-849201');
                handleSearch('MF-849201');
              }}
              className="px-2.5 py-1 rounded-md bg-slate-800 text-cyan-300 font-mono hover:bg-slate-700 transition-colors"
            >
              MF-849201 (GPU RTX 3080)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchInput('MF-331904');
                handleSearch('MF-331904');
              }}
              className="px-2.5 py-1 rounded-md bg-slate-800 text-cyan-300 font-mono hover:bg-slate-700 transition-colors"
            >
              MF-331904 (Alienware)
            </button>
          </div>
        </div>

        {hasError && (
          <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-6 text-center text-red-300 mb-8 animate-fadeIn">
            <AlertTriangle className="h-8 w-8 text-red-400 mx-auto mb-2" />
            <p className="font-bold text-base">Ordem de Serviço Não Localizada</p>
            <p className="text-xs text-red-400/80 mt-1">Verifique o código e tente novamente.</p>
          </div>
        )}

        {selectedOrder && !hasError && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-10 shadow-2xl backdrop-blur-md animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6 mb-8">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Protocolo</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold border border-cyan-500/20">
                    {selectedOrder.id}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-white mt-1">{selectedOrder.device}</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cliente: <strong className="text-slate-200">{selectedOrder.clientName}</strong>
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/30">
                  {selectedOrder.statusLabel}
                </span>
                <p className="text-[11px] text-slate-400 mt-1.5">Entrada: {selectedOrder.entryDate}</p>
              </div>
            </div>

            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">Progresso da Bancada</p>
              <Stepper currentStep={selectedOrder.currentStep} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-cyan-400" />
                  Sintoma Relatado
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedOrder.reportedProblem}</p>
              </div>

              <div className="p-5 rounded-2xl bg-cyan-950/10 border border-cyan-500/20">
                <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-cyan-400" />
                  Parecer Técnico
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedOrder.technicianNotes}</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Previsão de conclusão: <strong className="text-white">{selectedOrder.estimatedCompletion}</strong>
              </p>

              <a
                href={whatsappUrlBuilder(
                  `Olá! Gostaria de informações sobre o status da O.S. ${selectedOrder.id} (${selectedOrder.device}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 px-5 py-3 text-xs font-semibold text-cyan-300 border border-slate-700 transition-all"
              >
                <MessageSquare className="h-4 w-4 text-emerald-400" />
                <span>Falar com Técnico Responsável</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
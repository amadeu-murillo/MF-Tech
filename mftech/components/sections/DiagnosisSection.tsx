import React, { useState } from 'react';
import {
  Flame,
  Laptop,
  Monitor,
  Cpu,
  Zap,
  ChevronDown,
  CheckCircle2,
  Check,
  Copy,
  MessageSquare,
  Search,
} from 'lucide-react';
import { DiagnosisFormData, PageTab } from '@/types';

interface DiagnosisSectionProps {
  formData: DiagnosisFormData;
  setFormData: React.Dispatch<React.SetStateAction<DiagnosisFormData>>;
  onSubmit: (data: DiagnosisFormData) => string;
  onNavigate: (page: PageTab) => void;
  onQuickTrack: (code: string) => void;
  whatsappUrlBuilder: (msg: string) => string;
}

export const DiagnosisSection: React.FC<DiagnosisSectionProps> = ({
  formData,
  setFormData,
  onSubmit,
  onNavigate,
  onQuickTrack,
  whatsappUrlBuilder,
}) => {
  const [protocolGenerated, setProtocolGenerated] = useState<string | null>(null);
  const [copiedProtocol, setCopiedProtocol] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.whatsapp.trim()) {
      alert('Por favor, preencha seu nome e WhatsApp.');
      return;
    }
    const code = onSubmit(formData);
    setProtocolGenerated(code);
  };

  const handleCopy = (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedProtocol(true);
      setTimeout(() => setCopiedProtocol(false), 2000);
    }
  };

  const resetForm = () => {
    setProtocolGenerated(null);
    setFormData({
      name: '',
      whatsapp: '',
      deviceType: 'Placa de Vídeo (GPU)',
      serviceCategory: 'Reparo de Hardware & Placa-Mãe',
      description: '',
    });
  };

  return (
    <div className="animate-fadeIn py-10 sm:py-16">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Triagem Online</span>
          <h1 className="mt-2 text-2xl sm:text-4xl md:text-5xl font-black text-white">Entrada em Bancada</h1>
          <p className="mt-2 text-slate-400 text-xs sm:text-base">
            Cadastre seu equipamento para gerar o protocolo de atendimento e obter orientações de envio.
          </p>
        </div>

        {/* 4 Etapas Informativas Mobile Friendly */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-12">
          {[
            { step: '1', title: 'Triagem Online', desc: 'Emissão da O.S.' },
            { step: '2', title: 'Recebimento', desc: 'Conferência física' },
            { step: '3', title: 'Laudo em 24h', desc: 'Inspeção na bancada' },
            { step: '4', title: 'Reparo & Teste', desc: 'Estresse térmico' },
          ].map((item, idx) => (
            <div key={idx} className="p-3.5 sm:p-4 rounded-2xl border border-slate-800 bg-slate-900/60">
              <span className="text-xl sm:text-2xl font-black text-cyan-400/40 mb-0.5 block">0{item.step}</span>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">{item.title}</h4>
              <p className="text-[10px] sm:text-[11px] text-slate-400 leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>

        {protocolGenerated ? (
          <div className="rounded-3xl border border-cyan-500/40 bg-slate-900/95 p-6 sm:p-12 text-center shadow-2xl backdrop-blur-md animate-fadeIn">
            <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 mx-auto mb-5">
              <CheckCircle2 className="h-7 w-7 sm:h-8 sm:w-8" />
            </div>

            <h2 className="text-xl sm:text-3xl font-extrabold text-white mb-2">Triagem Registrada!</h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-6">
              Protocolo gerado. Guarde este código para acompanhar o status e falar com o técnico.
            </p>

            <div className="bg-slate-950 p-5 sm:p-6 rounded-2xl border border-slate-800 max-w-md mx-auto mb-6">
              <p className="text-[10px] sm:text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">
                Número do Protocolo
              </p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl sm:text-4xl font-black tracking-widest text-cyan-400">
                  {protocolGenerated}
                </span>
                <button
                  onClick={() => handleCopy(protocolGenerated)}
                  className="p-2.5 rounded-xl bg-slate-800 active:bg-slate-700 text-slate-300 transition-colors"
                  title="Copiar Protocolo"
                >
                  {copiedProtocol ? <Check className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400" /> : <Copy className="h-4 w-4 sm:h-5 sm:w-5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 max-w-md mx-auto">
              <a
                href={whatsappUrlBuilder(
                  `Olá! Registrei a triagem ${protocolGenerated} para o equipamento "${formData.deviceType}". Gostaria de orientações para envio/entrega.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-600/25 active:bg-emerald-500 transition-all text-sm"
              >
                <MessageSquare className="h-5 w-5" />
                Enviar Dados no WhatsApp
              </a>

              <button
                onClick={() => {
                  onQuickTrack(protocolGenerated);
                  onNavigate('rastreio');
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 font-semibold text-slate-200 active:bg-slate-700 transition-all text-sm"
              >
                <Search className="h-4 w-4" />
                Rastrear O.S. Agora
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 text-xs text-slate-500">
              <button onClick={resetForm} className="text-cyan-400 hover:underline">
                Cadastrar outro equipamento
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 sm:p-10 shadow-2xl backdrop-blur-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Rodrigo Silva"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-base sm:text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  WhatsApp com DDD *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  placeholder="Ex: (43) 99999-9999"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-base sm:text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Seleção do Equipamento em Grid 2x2 no mobile */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                Tipo de Equipamento *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { label: 'Placa de Vídeo (GPU)', icon: Flame },
                  { label: 'Notebook / Laptop', icon: Laptop },
                  { label: 'Desktop / PC Completo', icon: Monitor },
                  { label: 'All-in-One / Outro', icon: Cpu },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = formData.deviceType === item.label;
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setFormData({ ...formData, deviceType: item.label })}
                      className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-cyan-500 bg-cyan-500/10 text-white ring-1 ring-cyan-500/40'
                          : 'border-slate-800 bg-slate-950/70 text-slate-400 active:border-slate-700'
                      }`}
                    >
                      <Icon className={`h-5 w-5 mb-2 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <span className="text-xs font-bold leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Categoria do Reparo (Reballing removido das opções ativas) */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Categoria Principal do Reparo
              </label>
              <div className="relative">
                <select
                  value={formData.serviceCategory}
                  onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                  className="w-full appearance-none rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-base sm:text-sm text-white focus:border-cyan-500 focus:outline-none transition-all pr-10"
                >
                  <option value="Desoxidação & Eliminação de Curtos em GPU">Desoxidação & Eliminação de Curtos em GPU</option>
                  <option value="Reparo de Hardware & Placa-Mãe">Reparo de Placa-Mãe Desktop (BIOS / Curtos / Soquete)</option>
                  <option value="Manutenção Térmica Preventiva">Revisão Térmica Preventiva (Thermal Pads & Pasta Térmica)</option>
                  <option value="Reparo de Notebook">Reparo de Notebook (Placa-mãe / Tela / Dobradiças)</option>
                  <option value="Software & Instalação Limpa">Otimização de Software, BIOS Mod e Drivers</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Descrição */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Descrição do Defeito / Histórico
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva o que acontece com o equipamento..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-base sm:text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-base shadow-xl shadow-cyan-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Zap className="h-5 w-5" />
              <span>Gerar Protocolo de Entrada</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
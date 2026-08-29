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
      alert('Por favor, preencha seu nome e telefone.');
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
      serviceCategory: 'Reparo de Placa de Vídeo / GPU',
      description: '',
    });
  };

  return (
    <div className="animate-fadeIn py-16">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Triagem Online</span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">Entrada em Bancada & Orçamento</h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Cadastre o equipamento para gerar seu protocolo oficial e dar andamento ao envio ou entrega técnica.
          </p>
        </div>

        {/* 4 Etapas Informativas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { step: '1', title: 'Triagem Online', desc: 'Emissão da O.S.' },
            { step: '2', title: 'Recebimento', desc: 'Conferência física' },
            { step: '3', title: 'Laudo 24h', desc: 'Inspeção microscópica' },
            { step: '4', title: 'Reparo & Testes', desc: 'Estresse e garantia' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60">
              <span className="text-2xl font-black text-cyan-400/40 mb-1 block">0{item.step}</span>
              <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
              <p className="text-[11px] text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {protocolGenerated ? (
          <div className="rounded-3xl border border-cyan-500/40 bg-slate-900/90 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-md animate-fadeIn">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Triagem Registrada com Sucesso!</h2>
            <p className="text-slate-400 text-sm max-w-md mx-auto mb-8">
              Protocolo gerado no laboratório. Use o código para acompanhar o status na bancada.
            </p>

            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-md mx-auto mb-8">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Protocolo Oficial</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl sm:text-4xl font-black tracking-widest text-cyan-400">
                  {protocolGenerated}
                </span>
                <button
                  onClick={() => handleCopy(protocolGenerated)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Copiar Protocolo"
                >
                  {copiedProtocol ? <Check className="h-5 w-5 text-emerald-400" /> : <Copy className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
              <a
                href={whatsappUrlBuilder(
                  `Olá! Gere o protocolo ${protocolGenerated} para o equipamento "${formData.deviceType}". Gostaria de prosseguir com o envio.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-500 transition-all text-sm"
              >
                <MessageSquare className="h-5 w-5" />
                Enviar Dados no WhatsApp
              </a>

              <button
                onClick={() => {
                  onQuickTrack(protocolGenerated);
                  onNavigate('rastreio');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 font-semibold text-slate-200 hover:bg-slate-700 transition-all text-sm"
              >
                <Search className="h-4 w-4" />
                Rastrear Agora
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500">
              <button onClick={resetForm} className="text-cyan-400 hover:underline">
                Cadastrar outro equipamento
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 sm:p-12 shadow-2xl backdrop-blur-md"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Gabriel Alves"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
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
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>
            </div>

            {/* Seleção do Equipamento */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                Tipo de Equipamento *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                      className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-cyan-500 bg-cyan-500/10 text-white shadow-md shadow-cyan-500/10'
                          : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <Icon className={`h-6 w-6 mb-2 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <span className="text-xs font-bold leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Categoria */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Categoria Principal do Reparo
              </label>
              <div className="relative">
                <select
                  value={formData.serviceCategory}
                  onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                  className="w-full appearance-none rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-sm text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
                >
                  <option value="Reparo de Placa de Vídeo / GPU">Reparo de Placa de Vídeo / GPU (Reballing / VRM / VRAM)</option>
                  <option value="Reparo de Hardware & Placa-Mãe">Reparo de Placa-Mãe Desktop (BIOS / Curtos / Soquete)</option>
                  <option value="Manutenção Térmica Preventiva">Revisão Térmica Preventiva (Thermal Pads & Pasta Térmica)</option>
                  <option value="Reparo de Notebook">Reparo de Notebook (Placa-mãe / Tela / Dobradiças)</option>
                  <option value="Software & Instalação Limpa">Otimização de Software, BIOS Mod e Drivers</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Descrição */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Descrição do Defeito / Histórico
              </label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva o que ocorre: ex. 'Artefatos na tela durante uso de carga 3D', 'Não aciona sinal de vídeo'..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:opacity-95 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="h-5 w-5" />
              <span>Gerar Protocolo de Entrada Laboratorial</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
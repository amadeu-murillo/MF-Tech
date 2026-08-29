import React from 'react';
import { MessageSquare, Mail, Clock, ExternalLink, Zap } from 'lucide-react';
import { PageTab } from '@/types';

interface ContactSectionProps {
  onNavigate: (page: PageTab) => void;
  whatsappUrl: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate, whatsappUrl }) => {
  return (
    <div className="animate-fadeIn py-16">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Canais Oficiais</span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">Fale com Nossos Especialistas</h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Atendimento direto para envio de equipamentos, dúvidas técnicas sobre laudos ou agendamento de bancada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 rounded-3xl border border-emerald-500/30 bg-emerald-950/10 hover:bg-emerald-950/20 transition-all text-center flex flex-col items-center justify-between group shadow-lg"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 mb-5 group-hover:scale-110 transition-transform">
              <MessageSquare className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">WhatsApp da Bancada</h3>
              <p className="text-xs text-emerald-400 font-semibold mb-2">Canal Direto</p>
              <p className="text-xs text-slate-400">Envie vídeos dos sintomas ou tire dúvidas</p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <span>Iniciar Conversa</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </div>
          </a>

          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/60 text-center flex flex-col items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-5">
              <Mail className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">E-mail de Laudos</h3>
              <p className="text-xs text-cyan-400 font-semibold mb-2">contato@mftech.com.br</p>
              <p className="text-xs text-slate-400">Envio de notas fiscais e laudos detalhados</p>
            </div>
            <div className="mt-6 text-xs text-slate-500">Resposta em até 2 horas úteis</div>
          </div>

          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/60 text-center flex flex-col items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-5">
              <Clock className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Horário Laboratorial</h3>
              <p className="text-xs text-indigo-400 font-semibold mb-2">Segunda a Sexta-feira</p>
              <p className="text-xs text-slate-400">08h30 às 18h30 (Sábado sob agendamento)</p>
            </div>
            <div className="mt-6 text-xs text-slate-500">Bancada climatizada com ESD</div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-gradient-to-tr from-slate-900 via-slate-900/90 to-cyan-950/30 p-8 sm:p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Pronto para recuperar seu equipamento?</h3>
          <p className="text-slate-400 text-sm max-w-lg mx-auto mb-8">
            Evite intervenções amadoras que danificam trilhas e placas-mãe irreversivelmente.
          </p>
          <button
            onClick={() => onNavigate('diagnostico')}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
          >
            <Zap className="h-4 w-4" />
            <span>Cadastrar Equipamento na Triagem</span>
          </button>
        </div>
      </div>
    </div>
  );
};
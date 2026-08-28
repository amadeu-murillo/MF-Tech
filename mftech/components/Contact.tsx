import React from 'react';
import { MessageSquare, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="py-20 bg-slate-900/40 border-t border-slate-800/80">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 sm:p-12 text-center shadow-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Precisa de reparo ou diagnóstico no seu computador?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Entre em contato diretamente com nossa equipe técnica para tirar dúvidas ou solicitar uma avaliação.
          </p>

          <div className="flex justify-center mb-10">
            <a
              href="https://wa.me/5500000000000?text=Olá,%20preciso%20de%20assistência%20técnica%20para%20meu%20equipamento"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-all text-base"
            >
              <MessageSquare className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex flex-col items-center gap-1">
              <Clock className="h-4 w-4 text-blue-400 mb-1" />
              <span className="font-medium text-slate-300">Horário de Atendimento</span>
              <span>Segunda a Sexta: 08h às 18h</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Mail className="h-4 w-4 text-blue-400 mb-1" />
              <span className="font-medium text-slate-300">E-mail</span>
              <span>contato@mftech.com.br</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MapPin className="h-4 w-4 text-blue-400 mb-1" />
              <span className="font-medium text-slate-300">Atendimento</span>
              <span>Bancada local & Suporte remoto</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
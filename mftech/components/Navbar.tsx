import React from 'react';
import { Wrench, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-500/20">
            <Wrench className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            MF <span className="text-blue-500">Tech</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#inicio" className="hover:text-blue-400 transition-colors">Início</a>
          <a href="#servicos" className="hover:text-blue-400 transition-colors">Serviços</a>
          <a href="#diferenciais" className="hover:text-blue-400 transition-colors">Diferenciais</a>
          <a href="#contato" className="hover:text-blue-400 transition-colors">Contato</a>
        </nav>

        <a
          href="#contato"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all"
        >
          <Phone className="h-4 w-4" />
          <span>Solicitar Orçamento</span>
        </a>
      </div>
    </header>
  );
}
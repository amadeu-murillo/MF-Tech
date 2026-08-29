import React, { useState } from 'react';
import { Cpu, Zap, Menu, X, ArrowRight, MessageSquare } from 'lucide-react';
import { PageTab } from '@/types';

interface NavbarProps {
  currentPage: PageTab;
  onNavigate: (page: PageTab) => void;
  whatsappUrl: string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, whatsappUrl }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: PageTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  const navLinks: { id: PageTab; label: string }[] = [
    { id: 'home', label: 'Início' },
    { id: 'servicos', label: 'Serviços & Reparos' },
    { id: 'diagnostico', label: 'Orçamento & Triagem' },
    { id: 'rastreio', label: 'Rastrear O.S.' },
    { id: 'sobre', label: 'Laboratório & FAQ' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
      <div className="container mx-auto max-w-7xl flex h-20 items-center justify-between px-4 sm:px-6">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-slate-950">
              <Cpu className="h-6 w-6 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-white">MF TECH</span>
              <span className="rounded bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-bold text-cyan-400 border border-cyan-500/30">
                LAB
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Assistência & Hardware Avançado
            </p>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`px-4 py-1.5 rounded-full transition-all ${
                currentPage === link.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md shadow-blue-500/20'
                  : 'hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleNav('diagnostico')}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:opacity-95 transition-all active:scale-95"
          >
            <Zap className="h-4 w-4" />
            <span>Entrada em Bancada</span>
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white"
          aria-label="Alternar Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950/98 px-4 py-5 backdrop-blur-2xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`flex items-center justify-between p-3 rounded-xl text-left text-sm font-medium ${
                  currentPage === link.id ? 'bg-cyan-500/10 text-cyan-400 font-semibold' : 'text-slate-300'
                }`}
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-800/80">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow-lg shadow-emerald-600/20"
              >
                <MessageSquare className="h-4 w-4" />
                Falar no WhatsApp da Bancada
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
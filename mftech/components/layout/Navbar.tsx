'use client';

import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const whatsappNumber = "5511999999999"; 
  const whatsappMessage = encodeURIComponent("Olá! Estou no site e gostaria de tirar uma dúvida.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Efeito para detectar o scroll e mudar o fundo do header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm py-2' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
              MF <span className="text-blue-600">Tech</span>
            </span>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:flex space-x-10 items-center">
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Início
            </a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Especialidades
            </a>
            <a href="#" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Logística
            </a>
            
            {/* CTA Desktop - Harmonizado com os botões das outras seções */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <span className="mr-2">💬</span> Fale Conosco
            </a>
          </nav>

          {/* Botão Menu Mobile */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-blue-600 focus:outline-none p-2 bg-slate-100/50 rounded-full transition-colors"
              aria-label="Abrir menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      <div 
        className={`md:hidden absolute w-full bg-white border-b border-slate-100 shadow-xl transition-all duration-300 origin-top overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-6 space-y-3 bg-slate-50">
          <a href="#" className="block px-4 py-3 text-base font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            Início
          </a>
          <a href="#" className="block px-4 py-3 text-base font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            Especialidades
          </a>
          <a href="#" className="block px-4 py-3 text-base font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            Logística
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center w-full px-5 py-4 text-base font-bold rounded-xl text-white bg-green-500 hover:bg-green-600 transition-colors shadow-md"
          >
            <span className="mr-2 text-xl">📱</span> Chamar no WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
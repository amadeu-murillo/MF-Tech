import React from 'react';

export default function HomeSection() {
  const whatsappNumber = "5511999999999"; 
  const whatsappMessage = encodeURIComponent("Olá! Acessei o site e preciso de ajuda com meu equipamento.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="bg-white border-b border-gray-200 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-center text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Especialistas em Tecnologia <br className="hidden md:block" />
          <span className="text-blue-600">para você e sua empresa</span>
        </h1>
        <p className="mt-4 text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
          Diagnóstico e manutenção de computadores, notebooks, placas de vídeo e infraestrutura de TI. 
          Fale diretamente com nosso técnico e resolva seu problema sem burocracia.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1"
        >
          <span className="mr-2 text-2xl">💬</span> Falar com o Técnico Agora
        </a>
      </div>
    </section>
  );
}
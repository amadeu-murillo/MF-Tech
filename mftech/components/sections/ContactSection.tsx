import React from 'react';

export default function ContactSection() {
  const whatsappNumber = "5511999999999"; 
  const whatsappMessage = encodeURIComponent("Olá! Estou no site e preciso de atendimento técnico.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 p-10 sm:p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-6">
          Esqueça a demora e a burocracia
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          Não perca tempo abrindo chamados automatizados ou esperando dias por um laudo. Aqui você fala de humano para humano e resolve tudo direto pelo WhatsApp.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-4 text-xl font-bold rounded-full text-white bg-green-500 hover:bg-green-600 transition-all shadow-lg hover:shadow-green-500/30 hover:-translate-y-1 w-full sm:w-auto"
        >
          <span className="mr-3 text-2xl">📱</span> Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
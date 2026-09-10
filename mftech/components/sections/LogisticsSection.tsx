import React from 'react';

export default function LogisticsSection() {
  const whatsappNumber = "5511999999999"; 
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de saber mais sobre a retirada a domicílio/envio por correios.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="bg-slate-900 py-20 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl mb-6 leading-tight">
            Logística Facilitada: <br/><span className="text-blue-400">Nós cuidamos do transporte</span>
          </h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            Esqueça o transtorno de se deslocar. Nós simplificamos a forma como você envia e recebe seu equipamento com total segurança.
          </p>
          <ul className="space-y-6">
            <li className="flex items-start bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <span className="text-green-400 mr-4 text-2xl flex-shrink-0">🛵</span>
              <div>
                <strong className="block text-white text-lg mb-1">Busca a Domicílio</strong>
                <span className="text-slate-300">Retiramos e entregamos o equipamento na sua casa ou empresa (consulte as regiões atendidas).</span>
              </div>
            </li>
            <li className="flex items-start bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <span className="text-blue-400 mr-4 text-2xl flex-shrink-0">📦</span>
              <div>
                <strong className="block text-white text-lg mb-1">Envio pelos Correios</strong>
                <span className="text-slate-300">Aceitamos equipamentos de qualquer lugar do Brasil. Recebimento seguro e diagnóstico rápido.</span>
              </div>
            </li>
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 text-center shadow-2xl border border-blue-500/30 lg:ml-10">
          <div className="text-6xl mb-6 animate-bounce">🚚</div>
          <h3 className="text-2xl font-bold mb-4">Solicite uma Coleta</h3>
          <p className="text-blue-100 mb-8">
            Entre em contato agora, informe seu endereço ou CEP, e nós organizamos tudo para você.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full sm:w-auto px-8 py-4 font-bold rounded-xl text-blue-900 bg-white hover:bg-slate-100 transition-colors shadow-lg"
          >
            Agendar Retirada
          </a>
        </div>
      </div>
    </section>
  );
}
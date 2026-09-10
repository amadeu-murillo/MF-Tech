import React from 'react';

export default function ServicesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Nossas Especialidades
        </h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform">
            💻
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Computadores & Notebooks</h3>
          <p className="text-slate-600 leading-relaxed">
            Manutenção preventiva e corretiva, formatação, upgrades de SSD/RAM, troca de telas e reparos avançados em placas-mãe.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform">
            🎮
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Placas de Vídeo (GPU)</h3>
          <p className="text-slate-600 leading-relaxed">
            Diagnóstico preciso, troca de pasta térmica, thermal pads, reballing e reparo especializado de circuitos em placas de vídeo.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
          <div className="w-16 h-16 bg-slate-800 text-white rounded-2xl flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform">
            🏢
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Infraestrutura Corporativa</h3>
          <p className="text-slate-600 leading-relaxed">
            Gestão de TI completa para empresas: estruturação de redes, servidores, rotinas de backup e suporte técnico contínuo.
          </p>
        </div>
      </div>
    </section>
  );
}
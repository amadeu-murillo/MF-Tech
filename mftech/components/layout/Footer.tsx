import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "5511999999999"; 
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá!%20Vim%20pelo%20site.`;

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Principal do Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Coluna 1: Sobre a Marca */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-white tracking-tight">
              MF <span className="text-blue-500">Tech</span>
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Soluções completas em tecnologia. Diagnóstico preciso e manutenção especializada para computadores, placas de vídeo e infraestrutura empresarial.
            </p>
          </div>

          {/* Coluna 2: Serviços (Links de SEO) */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Nossos Serviços</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Manutenção de Notebooks</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Reparo de Placas de Vídeo (GPU)</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Montagem de PC Gamer</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Infraestrutura e Redes</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Contratos para Empresas</li>
            </ul>
          </div>

          {/* Coluna 3: Atendimento e Logística */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Atendimento</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">📍</span> 
                <span>Coleta a domicílio na região (Consulte)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">📦</span> 
                <span>Recebemos via Correios de todo o Brasil</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">🕒</span> 
                <span>Seg a Sex: 09h às 18h | Sáb: 09h às 13h</span>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Contato Direto */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Fale Conosco</h4>
            <div className="space-y-4">
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 p-3 rounded-lg transition-colors"
              >
                <span className="text-green-500 text-xl">📱</span>
                <div>
                  <p className="text-xs text-slate-400">WhatsApp Direto</p>
                  <p className="text-sm font-bold text-white">(11) 99999-9999</p>
                </div>
              </a>
              
              <a 
                href="mailto:contato@mftech.com.br"
                className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 p-3 rounded-lg transition-colors"
              >
                <span className="text-blue-400 text-xl">✉️</span>
                <div>
                  <p className="text-xs text-slate-400">E-mail Comercial</p>
                  <p className="text-sm font-bold text-white">contato@mftech.com.br</p>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Linha Divisória */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 text-center md:text-left">
            © {currentYear} MF Tech. Todos os direitos reservados. <br className="md:hidden" />
            CNPJ: 00.000.000/0001-00 {/* Opcional: Adicionar CNPJ gera muita credibilidade */}
          </p>
          <div className="text-xs text-slate-500">
            Desenvolvido com 💙 para alta performance.
          </div>
        </div>

      </div>
    </footer>
  );
}
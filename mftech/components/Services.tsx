import React from 'react';
import { Cpu, Wrench, Download, CheckCircle2 } from 'lucide-react';

const services = [
  {
    icon: Cpu,
    title: 'Diagnósticos Avançados de Hardware',
    description: 'Análise minuciosa de componentes eletrônicos para identificar com precisão falhas de funcionamento, superaquecimento ou instabilidades.',
    features: [
      'Testes de placa-mãe, processador e GPU',
      'Verificação de saúde de HDs, SSDs e NVMe',
      'Testes de estabilidade e integridade de memória RAM',
      'Medição e análise de linhas de tensão de fontes de alimentação',
    ],
  },
  {
    icon: Wrench,
    title: 'Manutenção Preventiva e Corretiva',
    description: 'Restauração da vida útil do equipamento com técnicas profissionais de reparo, limpeza técnica e substituição de componentes.',
    features: [
      'Limpeza interna completa e desoxidação',
      'Troca de pasta térmica de alta condutividade',
      'Substituição de telas, teclados e baterias de notebooks',
      'Upgrades de performance (memória RAM e SSDs)',
    ],
  },
  {
    icon: Download,
    title: 'Instalação e Configuração de Software',
    description: 'Ambiente operacional limpo, seguro e pronto para uso pessoal, corporativo ou gamer com máxima produtividade.',
    features: [
      'Formatação e instalação limpa de Windows e Linux',
      'Atualização de BIOS, firmwares e drivers proprietários',
      'Instalação de suítes de escritório e ferramentas de trabalho',
      'Remoção de malwares, vírus e otimização de inicialização',
    ],
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-20 bg-slate-900/40 border-y border-slate-800/80">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Especialidades</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Soluções Técnicas Sob Medida
          </p>
          <p className="mt-4 text-slate-400">
            Oferecemos suporte completo para manter seus dispositivos operando com máxima eficiência e confiabilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-sm hover:border-slate-700 transition-all"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 mb-6 border border-blue-500/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">{service.description}</p>
                </div>

                <ul className="space-y-2.5 border-t border-slate-800/80 pt-6">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
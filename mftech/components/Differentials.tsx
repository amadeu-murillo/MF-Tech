import React from 'react';
import { Clock, Shield, SearchCheck, Laptop2 } from 'lucide-react';

const differentials = [
  {
    icon: SearchCheck,
    title: 'Laudo Técnico Detalhado',
    description: 'Explicamos com clareza a causa do problema antes de qualquer execução de serviço.',
  },
  {
    icon: Clock,
    title: 'Agilidade no Atendimento',
    description: 'Diagnósticos rápidos para que você não fique sem seu equipamento de trabalho ou estudo.',
  },
  {
    icon: Shield,
    title: 'Garantia de Serviço',
    description: 'Todos os reparos e componentes instalados contam com garantia assegurada.',
  },
  {
    icon: Laptop2,
    title: 'Preservação de Dados',
    description: 'Cuidado rigoroso com a integridade dos seus arquivos pessoais e profissionais.',
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Por que escolher a MF Tech</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Compromisso com Qualidade e Transparência
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="rounded-xl border border-slate-800/80 bg-slate-900/30 p-6">
                <Icon className="h-8 w-8 text-blue-400 mb-4" />
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
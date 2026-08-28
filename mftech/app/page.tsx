import React from 'react';
import {
  Wrench,
  Phone,
  ShieldCheck,
  Cpu,
  HardDrive,
  ArrowRight,
  Download,
  CheckCircle2,
  Clock,
  Shield,
  SearchCheck,
  Laptop2,
  MessageSquare,
  Mail,
  MapPin,
} from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: Cpu,
      title: 'Diagnósticos Avançados de Hardware',
      description: 'Análise minuciosa de componentes eletrônicos para identificar com precisão falhas de funcionamento, superaquecimento ou instabilidades.',
      features: [
        'Testes de placa-mãe, processador e GPU',
        'Verificação de integridade de HDs e SSDs/NVMe',
        'Testes de estabilidade de memória RAM',
        'Medição de tensões em fontes de alimentação',
      ],
    },
    {
      icon: Wrench,
      title: 'Manutenção Preventiva e Corretiva',
      description: 'Restauração da vida útil do equipamento com técnicas profissionais de reparo, limpeza técnica e substituição de peças.',
      features: [
        'Limpeza interna completa e desoxidação',
        'Troca de pasta térmica de alta condutividade',
        'Substituição de telas, teclados e baterias',
        'Upgrades de memória RAM e SSDs',
      ],
    },
    {
      icon: Download,
      title: 'Instalação e Configuração de Software',
      description: 'Ambiente operacional limpo, seguro e otimizado para uso pessoal, corporativo ou gamer com máxima produtividade.',
      features: [
        'Formatação e instalação limpa de Windows e Linux',
        'Atualização de BIOS, firmwares e drivers',
        'Instalação de programas e ferramentas de trabalho',
        'Remoção de vírus, malwares e otimização de inicialização',
      ],
    },
  ];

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

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col font-sans">
      {/* Navbar */}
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

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden py-20 sm:py-28">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-400 mb-6">
              <ShieldCheck className="h-4 w-4" />
              Assistência Técnica Especializada
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl">
              Diagnóstico preciso e performance máxima para seu equipamento
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl">
              Soluções completas em manutenção preventiva e corretiva, diagnóstico de hardware e instalação de softwares para computadores e notebooks.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-500 transition-all"
              >
                Falar com um Técnico
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/50 px-6 py-3.5 text-base font-semibold text-slate-300 hover:bg-slate-800 transition-all"
              >
                Ver Nossos Serviços
              </a>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 text-left w-full max-w-3xl border-t border-slate-800/80 pt-8">
              <div className="flex items-center gap-3">
                <Cpu className="h-6 w-6 text-blue-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Bancada Completa</p>
                  <p className="text-xs text-slate-400">Testes de componentes</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <HardDrive className="h-6 w-6 text-blue-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Upgrades Ágeis</p>
                  <p className="text-xs text-slate-400">Instalação de SSD e RAM</p>
                </div>
              </div>
              <div className="flex items-center gap-3 col-span-2 md:col-span-1">
                <ShieldCheck className="h-6 w-6 text-blue-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Garantia no Serviço</p>
                  <p className="text-xs text-slate-400">Transparência técnica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 bg-slate-900/40 border-y border-slate-800/80">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Especialidades</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Soluções Técnicas Sob Medida
            </p>
            <p className="mt-4 text-slate-400">
              Oferecemos suporte completo para manter seus dispositivos operando com máxima eficiência.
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

      {/* Diferenciais */}
      <section id="diferenciais" className="py-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-400">Por que escolher a MF Tech</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Qualidade e Transparência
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

      {/* Contato */}
      <section id="contato" className="py-20 bg-slate-900/40 border-t border-slate-800/80">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 sm:p-12 text-center shadow-xl">
            <h2 className="text-3xl font-bold text-white mb-4">
              Precisa de reparo ou diagnóstico no seu equipamento?
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm sm:text-base">
              Entre em contato diretamente com nossa equipe técnica para tirar dúvidas ou solicitar uma avaliação.
            </p>

            <div className="flex justify-center mb-10">
              <a
                href="https://wa.me/5500000000000?text=Olá,%20preciso%20de%20assistência%20técnica%20para%20meu%20equipamento"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-all text-base"
              >
                <MessageSquare className="h-5 w-5" />
                Chamar no WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-800 text-xs text-slate-400">
              <div className="flex flex-col items-center gap-1">
                <Clock className="h-4 w-4 text-blue-400 mb-1" />
                <span className="font-medium text-slate-300">Horário</span>
                <span>Segunda a Sexta: 08h às 18h</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Mail className="h-4 w-4 text-blue-400 mb-1" />
                <span className="font-medium text-slate-300">E-mail</span>
                <span>contato@mftech.com.br</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <MapPin className="h-4 w-4 text-blue-400 mb-1" />
                <span className="font-medium text-slate-300">Atendimento</span>
                <span>Bancada local & Suporte remoto</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} MF Tech Assistência Técnica. Todos os direitos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
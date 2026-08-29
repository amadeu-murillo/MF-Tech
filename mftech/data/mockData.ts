import { Flame, Zap, Cpu, ThermometerSnowflake, Laptop, Activity, AlertTriangle, RotateCcw } from 'lucide-react';
import { ServiceItem, SymptomPreset, OrderStatus } from '@/types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'gpu-reballing',
    category: 'gpu',
    title: 'Reparo Avançado de GPU & Reballing BGA',
    badge: 'Especialidade Lab',
    shortDesc: 'Recuperação de placas de vídeo de alta performance com falhas de VRAM, GPU morta ou artefatos.',
    turnaroundTime: 'Laudo em 24h a 48h',
    features: [
      'Estação de retrabalho BGA com perfil térmico digital',
      'Troca e reballing de chips de memória VRAM GDDR6/6X',
      'Reparo de linhas de alimentação (VRM, DrMOS, PWMs)',
      'Substituição de conectores 12VHPWR e PCIe',
    ],
    icon: Flame,
  },
  {
    id: 'gpu-curto',
    category: 'gpu',
    title: 'Desoxidação & Eliminação de Curtos em GPU',
    badge: 'Microeletrônica',
    shortDesc: 'Diagnóstico térmico por infravermelho para localização de componentes em curto e fuga de corrente.',
    turnaroundTime: 'Laudo em 24h',
    features: [
      'Câmera termográfica de precisão micrométrica',
      'Injeção de tensão controlada em bancada isolada',
      'Banho ultrassônico com solvente dielétrico específico',
      'Recuperação de trilhas e pads rompidos sob microscópio',
    ],
    icon: Zap,
  },
  {
    id: 'mobo-repair',
    category: 'hardware',
    title: 'Reparo de Placa-Mãe Desktop (High-End & Server)',
    badge: 'Hardware Pro',
    shortDesc: 'Análise de circuitos integrados, regravação de BIOS corrompida e restauração de soquetes.',
    turnaroundTime: 'Laudo em 24h a 48h',
    features: [
      'Gravação física de BIOS via gravador SPI profissional',
      'Substituição de Super I/O e CIs danificados',
      'Desempeno e restauração de pinos em soquetes CPU',
      'Teste com osciloscópio digital em linhas de clock',
    ],
    icon: Cpu,
  },
  {
    id: 'thermal-pad-liquid',
    category: 'hardware',
    title: 'Revisão Térmica Extrema & Thermal Pads Premium',
    badge: 'Performance & Ruído',
    shortDesc: 'Redução drástica de temperaturas com pastas de alta condutividade e thermal pads importados.',
    turnaroundTime: 'Mesmo Dia / 24h',
    features: [
      'Aplicação de thermal pads de alta densidade (12.8 a 15 W/mK)',
      'Pastas térmicas de alto desempenho',
      'Limpeza de aletas com desengraxante não-condutivo',
      'Manutenção preventiva e lubrificação de ventoinhas',
    ],
    icon: ThermometerSnowflake,
  },
  {
    id: 'notebook-repair',
    category: 'notebook',
    title: 'Manutenção Laboratorial de Notebooks Gamer',
    badge: 'Notebooks',
    shortDesc: 'Reparo em placas-mãe de notebooks que não ligam, recuperação estrutural e troca de telas.',
    turnaroundTime: 'Laudo em 24h',
    features: [
      'Reparo de circuito de carga (Charger IC) e alimentação DC-In',
      'Reconstrução de âncoras de dobradiças em resina estrutural',
      'Substituição de teclados soldados',
      'Upgrades de memória e armazenamento SSD NVMe',
    ],
    icon: Laptop,
  },
  {
    id: 'software-firmware',
    category: 'software',
    title: 'Otimização de Latência, Instalação Limpa & BIOS Mod',
    badge: 'Sistema & Firmware',
    shortDesc: 'Configurações avançadas de sistema com tuning de latência DPC e estabilização de perfis.',
    turnaroundTime: 'Mesmo Dia',
    features: [
      'Instalação com otimização e drivers homologados',
      'Configuração de undervolt e curvas de fan',
      'Atualização segura de microcódigos de BIOS',
      'Eliminação de instabilidades em perfis de memória',
    ],
    icon: Activity,
  },
];

export const SYMPTOM_PRESETS: SymptomPreset[] = [
  {
    title: 'GPU não dá vídeo / Tela Preta',
    category: 'Placas de Vídeo (GPU)',
    device: 'Placa de Vídeo (GPU)',
    description: 'A placa liga as ventoinhas em rotação máxima mas não exibe imagem na tela.',
    icon: AlertTriangle,
    tag: 'Sintoma Crítico',
  },
  {
    title: 'Artefatos na tela / Linhas e travamentos em jogos',
    category: 'Placas de Vídeo (GPU)',
    device: 'Placa de Vídeo (GPU)',
    description: 'Apresenta quadros coloridos, riscos na tela ou erro no driver de vídeo durante o uso.',
    icon: Flame,
    tag: 'Falha VRAM/BGA',
  },
  {
    title: 'Notebook não liga ou desliga ao plugar a fonte',
    category: 'Notebooks',
    device: 'Notebook / Laptop',
    description: 'Não acende LED de carga ou desliga imediatamente ao conectar o carregador.',
    icon: Zap,
    tag: 'Curto na Linha Principal',
  },
  {
    title: 'Superaquecimento / Hotspot crítico',
    category: 'Hardware & Placa-Mãe',
    device: 'Placa de Vídeo (GPU)',
    description: 'Ventoinhas em 100% com ruído elevado e perda de desempenho por estrangulamento térmico.',
    icon: ThermometerSnowflake,
    tag: 'Revisão Térmica',
  },
  {
    title: 'PC reinicia sozinho em carga de trabalho',
    category: 'Hardware & Placa-Mãe',
    device: 'Desktop / PC Completo',
    description: 'O computador desliga repentinamente durante jogos ou renderizações sem aviso prévio.',
    icon: RotateCcw,
    tag: 'VRM / Alimentação',
  },
  {
    title: 'BIOS corrompida / Atualização falhou',
    category: 'Hardware & Placa-Mãe',
    device: 'Desktop / PC Completo',
    description: 'Após queda de energia ou update, o equipamento liga mas não conclui o POST.',
    icon: Cpu,
    tag: 'Regravação SPI',
  },
];

export const INITIAL_ORDERS: Record<string, OrderStatus> = {
  'MF-849201': {
    id: 'MF-849201',
    clientName: 'Rodrigo S. Moreira',
    device: 'NVIDIA RTX 3080 10GB TUF Gaming',
    serviceCategory: 'Reparo de GPU & Linhas de VRM',
    entryDate: '26/08/2026 - 14:20',
    estimatedCompletion: '30/08/2026',
    currentStep: 3,
    reportedProblem: 'Placa sem vídeo após sobretensão elétrica. Ausência de linha de 1.8V Aux.',
    technicianNotes: 'Substituído DrMOS em curto na linha auxiliar. Em execução rotina de estresse contínuo.',
    statusLabel: 'Em Fase de Testes de Estresse (3/4)',
  },
  'MF-331904': {
    id: 'MF-331904',
    clientName: 'Carla Vasconcelos',
    device: 'Dell Alienware m15 R6',
    serviceCategory: 'Recuperação de Placa-Mãe & Desoxidação',
    entryDate: '28/08/2026 - 09:45',
    estimatedCompletion: '02/09/2026',
    currentStep: 2,
    reportedProblem: 'Contato com líquido sobre a área do teclado. Não aciona sinal de energia.',
    technicianNotes: 'Desoxidação concluída. Reconstrução de trilhas do circuito de carga em andamento.',
    statusLabel: 'Em Análise na Bancada (2/4)',
  },
};

export const FAQ_ITEMS = [
  {
    q: 'Como funciona o envio de equipamentos para a bancada?',
    a: 'Você pode trazer seu equipamento presencialmente ou enviá-lo via Correios/Transportadora. Ao cadastrar a triagem, fornecemos as orientações para acondicionamento e embalagem segura.',
  },
  {
    q: 'Quanto tempo leva o laudo técnico do meu equipamento?',
    a: 'O laudo laboratorial é gerado no prazo de 24h a 48h úteis após o recebimento físico do componente.',
  },
  {
    q: 'Como é feita a comprovação do conserto?',
    a: 'Emitimos um laudo com registros fotográficos em microscópio, imagens térmicas e gráficos de testes de estresse em bancada.',
  },
  {
    q: 'Qual é a garantia dos reparos?',
    a: 'Oferecemos garantia formal de 90 dias cobrindo o serviço executado e componentes trocados.',
  },
  {
    q: 'O que ocorre se o equipamento não tiver reparo viável?',
    a: 'Caso a peça apresente dano irrecuperável (ex: matriz de silício comprometida), o cliente é posicionado detalhadamente sem a cobrança de mão de obra de conserto.',
  },
];
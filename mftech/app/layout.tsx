import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // Exemplo de fonte
// @ts-ignore - Next.js handles global CSS imports via next-env.d.ts
import './globals.css';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

// MELHORIA DE SEO AQUI
export const metadata: Metadata = {
  title: 'MF Tech | Assistência de Computadores e Placas de Vídeo',
  description: 'Especialistas em diagnóstico e manutenção de computadores, notebooks, placas de vídeo (GPU) e infraestrutura de TI para empresas. Coleta a domicílio e via Correios.',
  keywords: [
    'manutenção de computadores', 
    'conserto de notebook', 
    'reparo de placa de vídeo', 
    'reballing gpu', 
    'assistência técnica informática', 
    'suporte técnico para empresas', 
    'infraestrutura de TI',
    'conserto de pc remoto'
  ],
  openGraph: {
    title: 'MF Tech | Especialistas em Tecnologia',
    description: 'Manutenção de computadores, notebooks e placas de vídeo. Resolva seu problema direto pelo WhatsApp sem burocracia.',
    url: 'https://seusite.com.br', // Substitua pelo seu domínio
    siteName: 'MF Tech',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {/* Aqui entraria sua Navbar se tiver uma */}
        {children}
        <Footer /> {/* ADICIONANDO O FOOTER AQUI PARA REPETIR EM TODAS AS PÁGINAS */}
      </body>
    </html>
  );
}
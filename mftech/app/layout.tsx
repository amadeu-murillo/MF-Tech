import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MF Tech | Infraestrutura de TI, Cloud Computing & Software Corporativo',
  description: 'Soluções avançadas em engenharia de TI, migração para nuvem, DevOps, cibersegurança e desenvolvimento de sistemas de alta escala.',
  keywords: ['MF Tech', 'TI Corporativa', 'Cloud Computing', 'AWS', 'DevOps', 'Cibersegurança', 'Software Sob Medida'],
  authors: [{ name: 'MF Tech' }],
  robots: 'index, follow',
};

export const viewport: Viewport = {
  themeColor: '#090A0F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <html lang="pt-BR" className={`${inter.variable} dark`}>
      <body className="min-h-screen bg-background font-sans text-slate-100 selection:bg-indigo-600/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
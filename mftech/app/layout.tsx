import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MF Tech | Assistência Técnica, Diagnóstico e Manutenção',
  description: 'Especialistas em manutenção de computadores e notebooks, diagnóstico avançado de hardware e instalação de softwares e sistemas operacionais.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

import Link from 'next/link';

export default function RastreioPage() {
  return (
    <main className="flex flex-col min-h-screen bg-gray-50 text-gray-900 pt-10 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <Link href="/" className="text-blue-600 hover:underline mb-8 inline-block font-medium">
          &larr; Voltar para o Início
        </Link>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Acompanhe seu Equipamento
          </h1>
          <p className="text-center text-gray-600 mb-8 max-w-xl mx-auto">
            Consulte o status do seu computador ou placa de vídeo em nosso laboratório utilizando o código do seu orçamento.
          </p>
          
        </div>
      </div>
    </main>
  );
}
'use client';

import React, { useState, useTransition } from 'react';
import { PageTab, SymptomPreset, DiagnosisFormData, OrderStatus } from '@/types';
import { INITIAL_SERVICES, SYMPTOM_PRESETS, INITIAL_ORDERS } from '@/data/mockData';

import { TopBanner } from '@/components/layout/TopBanner';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

import { HomeSection } from '@/components/sections/HomeSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { DiagnosisSection } from '@/components/sections/DiagnosisSection';
import { TrackingSection } from '@/components/sections/TrackingSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function MFTechApp() {
  const [currentPage, setCurrentPage] = useState<PageTab>('home');
  const [, startTransition] = useTransition();

  const [ordersDatabase, setOrdersDatabase] = useState<Record<string, OrderStatus>>(INITIAL_ORDERS);
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<OrderStatus | null>(INITIAL_ORDERS['MF-849201']);

  const [formData, setFormData] = useState<DiagnosisFormData>({
    name: '',
    whatsapp: '',
    deviceType: 'Placa de Vídeo (GPU)',
    serviceCategory: 'Reparo de Placa de Vídeo / GPU',
    description: '',
  });

  const navigateTo = (page: PageTab) => {
    startTransition(() => {
      setCurrentPage(page);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const buildWhatsappUrl = (msg?: string) => {
    const phone = '5543999999999';
    const text = encodeURIComponent(
      msg || 'Olá MF Tech! Acessei o laboratório pelo site e gostaria de solicitar uma avaliação técnica.'
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  const handleSymptomSelect = (preset: SymptomPreset) => {
    setFormData((prev) => ({
      ...prev,
      deviceType: preset.device,
      serviceCategory: preset.category.includes('GPU')
        ? 'Reparo de Placa de Vídeo / GPU'
        : preset.category.includes('Notebook')
        ? 'Reparo de Notebook'
        : 'Reparo de Hardware & Placa-Mãe',
      description: `[SINTOMA: ${preset.title}] ${preset.description}`,
    }));
    navigateTo('diagnostico');
  };

  const handleServiceSelect = (serviceTitle: string) => {
    setFormData((prev) => ({
      ...prev,
      serviceCategory: serviceTitle,
    }));
    navigateTo('diagnostico');
  };

  const handleCreateOrder = (data: DiagnosisFormData): string => {
    const randomCode = `MF-${Math.floor(100000 + Math.random() * 900000)}`;
    const newEntry: OrderStatus = {
      id: randomCode,
      clientName: data.name,
      device: data.deviceType,
      serviceCategory: data.serviceCategory,
      entryDate: `${new Date().toLocaleDateString('pt-BR')} - ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`,
      estimatedCompletion: 'A definir após análise física',
      currentStep: 1,
      reportedProblem: data.description || 'Triagem inicial preenchida pelo cliente.',
      technicianNotes: 'Ordem de serviço gerada online. Aguardando chegada física do item à bancada.',
      statusLabel: 'Triagem Criada / Aguardando Equipamento (1/4)',
    };

    setOrdersDatabase((prev) => ({
      ...prev,
      [randomCode]: newEntry,
    }));

    return randomCode;
  };

  const handleQuickTrack = (code: string) => {
    const order = ordersDatabase[code.toUpperCase()];
    if (order) {
      setSelectedTrackingOrder(order);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      <TopBanner onNavigate={navigateTo} onQuickTrack={handleQuickTrack} />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} whatsappUrl={buildWhatsappUrl()} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeSection
            services={INITIAL_SERVICES}
            symptoms={SYMPTOM_PRESETS}
            onNavigate={navigateTo}
            onSelectSymptom={handleSymptomSelect}
            onSelectService={handleServiceSelect}
          />
        )}
        {currentPage === 'servicos' && (
          <ServicesSection services={INITIAL_SERVICES} onSelectService={handleServiceSelect} />
        )}
        {currentPage === 'diagnostico' && (
          <DiagnosisSection
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleCreateOrder}
            onNavigate={navigateTo}
            onQuickTrack={handleQuickTrack}
            whatsappUrlBuilder={buildWhatsappUrl}
          />
        )}
        {currentPage === 'rastreio' && (
          <TrackingSection
            ordersDatabase={ordersDatabase}
            initialOrder={selectedTrackingOrder}
            whatsappUrlBuilder={buildWhatsappUrl}
          />
        )}
        {currentPage === 'sobre' && <AboutSection />}
        {currentPage === 'contato' && (
          <ContactSection onNavigate={navigateTo} whatsappUrl={buildWhatsappUrl()} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <FloatingWhatsApp url={buildWhatsappUrl()} />
    </div>
  );
}
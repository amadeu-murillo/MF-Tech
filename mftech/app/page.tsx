import React from 'react';
import HomeSection from '@/components/sections/HomeSection';
import ServicesSection from '@/components/sections/ServicesSection';
import LogisticsSection from '@/components/sections/LogisticsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200">
      <HomeSection />
      <ServicesSection />
      <LogisticsSection />
      <ContactSection />
    </main>
  );
}
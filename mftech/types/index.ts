import { ElementType } from 'react';

export type PageTab = 'home' | 'servicos' | 'diagnostico' | 'rastreio' | 'sobre' | 'contato';
export type ServiceCategory = 'todos' | 'gpu' | 'hardware' | 'notebook' | 'software';

export interface ServiceItem {
  id: string;
  category: 'gpu' | 'hardware' | 'notebook' | 'software';
  title: string;
  badge: string;
  isUnavailable?: boolean;
  shortDesc: string;
  turnaroundTime: string;
  features: string[];
  icon: ElementType;
}

export interface OrderStatus {
  id: string;
  clientName: string;
  device: string;
  serviceCategory: string;
  entryDate: string;
  estimatedCompletion: string;
  currentStep: 1 | 2 | 3 | 4;
  reportedProblem: string;
  technicianNotes: string;
  statusLabel: string;
}

export interface SymptomPreset {
  title: string;
  category: string;
  device: string;
  description: string;
  icon: ElementType;
  tag: string;
}

export interface DiagnosisFormData {
  name: string;
  whatsapp: string;
  deviceType: string;
  serviceCategory: string;
  description: string;
}
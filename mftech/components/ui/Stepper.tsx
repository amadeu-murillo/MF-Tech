import React from 'react';
import { Check } from 'lucide-react';

interface StepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  const steps = [
    { stepNum: 1, label: '1. Recebido', desc: 'Conferência física' },
    { stepNum: 2, label: '2. Em Bancada', desc: 'Análise microscópica' },
    { stepNum: 3, label: '3. Testes Finais', desc: 'Estresse térmico' },
    { stepNum: 4, label: '4. Concluído', desc: 'Pronto p/ entrega' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {steps.map((st) => {
        const isDone = currentStep >= st.stepNum;
        const isCurrent = currentStep === st.stepNum;

        return (
          <div
            key={st.stepNum}
            className={`p-4 rounded-2xl border transition-all ${
              isCurrent
                ? 'border-cyan-500 bg-cyan-500/10 ring-1 ring-cyan-500/50'
                : isDone
                ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300'
                : 'border-slate-800/80 bg-slate-950/40 text-slate-600'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold">
                {isDone && !isCurrent && <Check className="h-4 w-4 text-emerald-400 inline mr-1" />}
                {st.label}
              </span>
              {isCurrent && <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />}
            </div>
            <p className="text-[10px] text-slate-400">{st.desc}</p>
          </div>
        );
      })}
    </div>
  );
};
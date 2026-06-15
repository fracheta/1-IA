import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, Award, TrendingUp, Sparkles, Check, ArrowRight, User, HelpCircle } from 'lucide-react';
import { Goal } from '../types';

interface OnboardingProps {
  onComplete: (name: string, income: number, rent: number, targetGoalName: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('Ana');
  const [income, setIncome] = useState(4500);
  const [rent, setRent] = useState(1500);
  const [goalName, setGoalName] = useState('Minha Reserva de Emergência');

  const nextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete(name, income, rent, goalName);
    }
  };

  const stepsData = [
    {
      title: 'Boas-vindas ao Fluxo!',
      subtitle: 'O preditor proativo de saúde financeira e gamificação.',
      icon: <Sparkles className="w-12 h-12 text-brand-moss" />,
    },
    {
      title: 'Qual é o seu perfil?',
      subtitle: 'Como sugerimos orçamentos adaptativos, precisamos entender sua base inicial.',
      icon: <User className="w-12 h-12 text-brand-amber" />,
    },
    {
      title: 'Suas despesas fixas principais',
      subtitle: 'O aluguel ou moradia é a maior âncora fixa. Vamos equilibrar.',
      icon: <Wallet className="w-12 h-12 text-brand-terracotta" />,
    },
    {
      title: 'Sua Primeira Trilha',
      subtitle: 'Defina seu primeiro propósito financeiro e nós o dividimos em missões.',
      icon: <Award className="w-12 h-12 text-brand-moss" />,
    }
  ];

  return (
    <div id="onboarding-container" className="fixed inset-0 z-50 flex items-center justify-center bg-brand-sand/95 p-4 dark:bg-[#0B1A1F]/95">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        className="w-full max-w-md overflow-hidden rounded-3xl neumorphic-flat-light p-8 dark:neumorphic-flat-dark"
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-brand-moss/20 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-brand-moss" />
            </div>
            <span className="font-poppins font-semibold text-lg text-brand-deep dark:text-brand-sand">Fluxo</span>
          </div>
          <div className="text-xs font-mono text-brand-moss bg-brand-moss/10 px-2.5 py-1 rounded-full">
            Passo {step} de 4
          </div>
        </div>

        <div className="flex flex-col items-center text-center my-6">
          <div className="p-4 rounded-3xl bg-brand-sand/50 dark:bg-brand-deep/30 mb-4 neumorphic-inset-light dark:neumorphic-inset-dark">
            {stepsData[step - 1].icon}
          </div>
          <h2 className="font-poppins font-bold text-2xl text-brand-deep dark:text-brand-sand mb-2">
            {stepsData[step - 1].title}
          </h2>
          <p className="text-sm font-sans text-brand-deep/70 dark:text-brand-sand/75 max-w-sm">
            {stepsData[step - 1].subtitle}
          </p>
        </div>

        <div className="my-8 min-h-[140px] flex items-center">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full text-center space-y-4"
              >
                <p className="text-sm text-brand-deep/80 dark:text-brand-sand/80">
                  Pronto para não apenas rastrear o passado, mas prever onde você pode chegar?
                </p>
                <div className="p-4 rounded-2xl bg-brand-moss/5 border border-brand-moss/20 text-xs text-brand-moss leading-relaxed text-left">
                  🌟 <strong>Pilares do Fluxo:</strong> Orçamentos adaptativos, previsão bayesiana simplificada de 90 dias, e alertas preventivos inteligentes.
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full space-y-4 text-left"
              >
                <div>
                  <label className="block text-xs font-poppins font-medium mb-1.5 text-brand-deep dark:text-brand-sand">Seu Nome</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-brand-sand/50 dark:bg-brand-deep/20 border border-brand-deep/10 dark:border-brand-sand/10 focus:outline-none focus:border-brand-moss focus:ring-1 focus:ring-brand-moss text-brand-deep dark:text-brand-sand"
                    placeholder="Ex: Ana"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-poppins font-medium text-brand-deep dark:text-brand-sand">Sua Renda Líquida Mensal</label>
                    <span className="text-sm font-mono font-bold text-brand-moss">R$ {income.toLocaleString('pt-BR')}</span>
                  </div>
                  <input
                    type="range"
                    min="1500"
                    max="15000"
                    step="100"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full accent-brand-moss cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-brand-deep/50 dark:text-brand-sand/50 font-mono mt-1">
                    <span>R$ 1.500</span>
                    <span>R$ 15.000</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full space-y-4 text-left"
              >
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-poppins font-medium text-brand-deep dark:text-brand-sand">Aluguel / Parcela de Moradia</label>
                    <span className="text-sm font-mono font-bold text-brand-terracotta">R$ {rent.toLocaleString('pt-BR')}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="50"
                    value={rent}
                    onChange={(e) => setRent(Number(e.target.value))}
                    className="w-full accent-brand-terracotta cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-brand-deep/50 dark:text-brand-sand/50 font-mono mt-1">
                    <span>R$ 500</span>
                    <span>R$ 5.000</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-brand-amber/10 text-xs text-brand-amber leading-relaxed flex items-start space-x-2">
                  <HelpCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>
                    Moradia representa <strong>{Math.round((rent / income) * 100)}%</strong> da sua renda. O Fluxo adaptará as outras categorias automaticamente para poupança.
                  </span>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full space-y-4 text-left"
              >
                <div>
                  <label className="block text-xs font-poppins font-medium mb-1.5 text-brand-deep dark:text-brand-sand">Nome do Objetivo</label>
                  <input
                    type="text"
                    value={goalName}
                    onChange={(e) => setGoalName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-brand-sand/50 dark:bg-brand-deep/20 border border-brand-deep/10 dark:border-brand-sand/10 focus:outline-none focus:border-brand-moss focus:ring-1 focus:ring-brand-moss text-brand-deep dark:text-brand-sand"
                  />
                </div>
                <div className="p-4 rounded-xl neumorphic-inset-light dark:neumorphic-inset-dark text-center">
                  <p className="text-xs text-brand-deep/70 dark:text-brand-sand/70 mb-1">Valor Alvo da Trilha</p>
                  <p className="text-lg font-poppins font-bold text-brand-moss font-mono">
                    R$ {(income * 3).toLocaleString('pt-BR')}
                  </p>
                  <span className="text-[10px] text-brand-deep/50 dark:text-brand-sand/50 block mt-1">
                    Alocado em média 15% mensais para atingir em 20 semanas
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <button
          onClick={nextStep}
          id="btn-onboarding-next"
          className="w-full bg-brand-moss hover:bg-brand-moss/90 text-white font-poppins font-medium py-3.5 px-6 rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-brand-moss/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
        >
          <span>{step === 4 ? 'Iniciar Minhas Finanças' : 'Avançar'}</span>
          {step === 4 ? <Check className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
        </button>

        {/* Step Indicator dots */}
        <div className="flex justify-center space-x-1.5 mt-6">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s === step ? 'w-6 bg-brand-moss' : 'w-1.5 bg-brand-deep/20 dark:bg-brand-sand/20'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

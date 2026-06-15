import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, HelpCircle, DollarSign, ArrowRight, Zap, RefreshCw, Check } from 'lucide-react';

interface WhatIfSimulatorProps {
  income: number;
  initialBalance: number;
  onCommitGoal: (name: string, value: number) => void;
}

export default function WhatIfSimulator({ income, initialBalance, onCommitGoal }: WhatIfSimulatorProps) {
  const [deliveryCut, setDeliveryCut] = useState(20); // Delivery reduction %
  const [weeklySavings, setWeeklySavings] = useState(50); // Extra saving BRL / week
  const [cardDelay, setCardDelay] = useState(0); // Delayed credit card days

  const [committed, setCommitted] = useState(false);

  // Math Calculations:
  // 1. Delivery savings: average user spends ~300 BRL monthly on delivery meals.
  const deliverySavings = Math.round((300 * (deliveryCut / 100)) * 3); // over 90 days

  // 2. Extra weekly savings:
  const weeklyTotalSavings = weeklySavings * 12; // over 12 weeks (~90 days)

  // 3. Card delay interest compounding representing true card premium rotativo finance:
  // Base credit card bill is assumed ~1200 BRL. Rotativo rate is ~14% monthly (compounded daily ~0.43%)
  const billBase = 1200;
  const dailyInterestRate = 0.0043;
  const totalInterestCost = cardDelay > 0 
    ? Math.round(billBase * (Math.pow(1 + dailyInterestRate, cardDelay) - 1)) 
    : 0;

  // Cumulative projection in 90 days
  const baseProjections = initialBalance + (income * 3) - 4800; // rough standard baseline bills
  const improvedProjections = baseProjections + deliverySavings + weeklyTotalSavings - totalInterestCost;

  // Shift indicator calculate:
  const isBetter = improvedProjections > baseProjections;
  const percentageShift = baseProjections > 0 
    ? Math.round(((improvedProjections - baseProjections) / baseProjections) * 100) 
    : 0;

  const handleApplyCommit = () => {
    // Generate active weekly goal
    let committedName = '';
    let targetEconomy = 0;

    if (weeklySavings > 0) {
      committedName = `Pajé Semanal: Guardar R$ ${weeklySavings}`;
      targetEconomy = weeklySavings * 4;
    } else if (deliveryCut > 0) {
      committedName = `Ajuste de Delivery (Corte de ${deliveryCut}%)`;
      targetEconomy = deliverySavings / 3;
    } else {
      committedName = 'Compromisso Caixa Equilibrado';
      targetEconomy = 100;
    }

    onCommitGoal(committedName, targetEconomy);
    setCommitted(true);
    setTimeout(() => {
      setCommitted(false);
    }, 3000);
  };

  return (
    <div id="whatif-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div>
        <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Modelador Preditivo</span>
        <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Simulador de Decisão "E se?"</h2>
      </div>

      {/* DETAILED REALTIME COMPARISON METRIC BLOCK */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 shadow-sm border border-brand-deep/5 dark:border-brand-sand/5 space-y-4">
        <h3 className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep/60 dark:text-brand-sand/55 flex items-center">
          <Zap className="w-4 h-4 mr-1 text-brand-amber fill-brand-amber/10" />
          Projeção Consolidada (90 Dias)
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/15">
            <span className="text-[10px] text-brand-deep/55 dark:text-brand-sand/50 block font-mono">SALDO CONTINUO PADRÃO</span>
            <span className="text-md font-poppins font-bold text-brand-deep/80 dark:text-brand-sand/70 block mt-1">
              R$ {baseProjections.toLocaleString('pt-BR')}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-brand-moss/10 border border-brand-moss/20">
            <span className="text-[10px] text-brand-moss font-mono block font-bold">SALDO COM SIMULAÇÃO</span>
            <span className="text-md font-poppins font-bold text-brand-moss block mt-1">
              R$ {improvedProjections.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>

        {isBetter && percentageShift > 0 && (
          <div className="p-4 bg-brand-moss/10 rounded-xl border border-brand-moss/30 flex items-center justify-between text-xs text-brand-moss">
            <span className="font-medium">
              🎉 <strong>Crescimento de {percentageShift}%:</strong> Suas ações evitam riscos vermelhos e aceleram seu progresso em {percentageShift}%.
            </span>
          </div>
        )}

        {totalInterestCost > 0 && (
          <div className="p-3.5 bg-brand-terracotta/10 border border-brand-terracotta/20 rounded-xl text-xs text-brand-terracotta flex items-start space-x-2">
            <span>
              ⚠️ <strong>Custo de Juros Incômodos:</strong> {cardDelay} dias de atraso no rotativo adicionam <strong>R$ {totalInterestCost}</strong> em tarifas que geram vazamentos invisíveis extras.
            </span>
          </div>
        )}
      </div>

      {/* THICK SLIDERS LAYOUTS */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 shadow-sm border border-brand-deep/5 dark:border-brand-sand/5 space-y-5">
        <h3 className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep/60 dark:text-brand-sand/55">Ações Hipotéticas Flexíveis</h3>

        {/* 1. Delivery slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-poppins font-bold text-brand-deep dark:text-brand-sand">
            <span>Reduzir despesa com Delivery em:</span>
            <span className="text-sm font-mono text-brand-moss">{deliveryCut}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={deliveryCut}
            onChange={(e) => setDeliveryCut(Number(e.target.value))}
            className="w-full accent-brand-moss cursor-pointer h-2 bg-brand-sand rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-brand-deep/40 dark:text-brand-sand/40">
            <span>Economia de R$ 0 / mês</span>
            <span className="font-mono">Salva R$ {Math.round(deliverySavings / 3)} / mês</span>
          </div>
        </div>

        {/* 2. Weekly savings slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-poppins font-bold text-brand-deep dark:text-brand-sand">
            <span>Aumentar Poupança Mensal Direta:</span>
            <span className="text-sm font-mono text-brand-moss">R$ {weeklySavings} / semana</span>
          </div>
          <input
            type="range"
            min="0"
            max="200"
            step="10"
            value={weeklySavings}
            onChange={(e) => setWeeklySavings(Number(e.target.value))}
            className="w-full accent-brand-moss cursor-pointer h-2 bg-brand-sand rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-brand-deep/40 dark:text-brand-sand/40">
            <span>R$ 0 adicionais</span>
            <span className="font-mono">Guardado em 3 meses: R$ {weeklyTotalSavings}</span>
          </div>
        </div>

        {/* 3. Card Delay slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs font-poppins font-bold text-brand-deep dark:text-brand-sand">
            <span>Simular Atraso na Fatura do Cartão:</span>
            <span className="text-sm font-mono text-brand-terracotta">{cardDelay} Dias</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={cardDelay}
            onChange={(e) => setCardDelay(Number(e.target.value))}
            className="w-full accent-brand-terracotta cursor-pointer h-2 bg-brand-sand rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-brand-deep/40 dark:text-brand-sand/40">
            <span>Custo zero</span>
            <span className="font-mono text-brand-terracotta font-bold">Encargos: R$ {totalInterestCost}</span>
          </div>
        </div>
      </div>

      {/* COMMIT ACTION PLAN BUTTON */}
      <button
        onClick={handleApplyCommit}
        disabled={committed}
        id="btn-apply-whatif-scenario"
        className="w-full bg-brand-moss hover:bg-brand-moss/90 text-white font-poppins font-medium py-3.5 px-6 rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-brand-moss/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
      >
        {committed ? <Check className="w-5 h-5 text-white" /> : <Sparkles className="w-5 h-5 text-brand-sand" />}
        <span>{committed ? 'Seu Plano virou Meta para esta Semana!' : 'Aplicar este cenário como Missão Ativa'}</span>
      </button>
    </div>
  );
}

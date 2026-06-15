import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Unlock, Sparkles, RefreshCw, AlertTriangle, AlertOctagon, ThumbsUp, Activity } from 'lucide-react';
import { Budget } from '../types';

interface BudgetPageProps {
  budgets: Budget[];
  income: number;
  onUpdateBudgets: (updated: Budget[]) => void;
  onAddLog: (log: string) => void;
}

export default function BudgetPage({ budgets, income, onUpdateBudgets, onAddLog }: BudgetPageProps) {
  const [learningMode, setLearningMode] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Total allocated ceiling is 80% of monthly income. Remainder 20% represents the target savings rate.
  const ceiling = income * 0.8;
  const currentAllocated = budgets.reduce((acc, curr) => acc + curr.valuePlanned, 0);

  const toggleLock = (id: string) => {
    const next = budgets.map((b) => {
      if (b.id === id) {
        const lockedState = !b.isLocked;
        onAddLog(`Orçamento da categoria ${b.category} foi ${lockedState ? 'travado' : 'liberado'} para ajustes.`);
        return { ...b, isLocked: lockedState };
      }
      return b;
    });
    onUpdateBudgets(next);
  };

  const handleSmartRebalance = () => {
    // Look for overloaded categories (spent > 90% of budget)
    // Reduce unallocated categories or discretionary categories (Lazer, Shopping) to match total ceiling
    // Trigger action
    let overspendingTotal = 0;
    const overspentCategories: string[] = [];

    budgets.forEach((b) => {
      const spentPct = (b.valueSpent / b.valuePlanned) * 100;
      if (spentPct > 90) {
        const gap = b.valueSpent - b.valuePlanned;
        if (gap > 0) {
          overspendingTotal += gap;
          overspentCategories.push(b.category);
        }
      }
    });

    if (overspendingTotal === 0) {
      // Just adjust general discretionary
      setToastMessage("Orçamento equilibrado! Nenhuma categoria no vermelho de 90%.");
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    // Adaptively reduce Lazer or Shopping proportional to overspent sum, keeping locked ones unchanged
    const next = budgets.map((b) => {
      if (b.isLocked) return b;
      if (b.category === 'Lazer' || b.category === 'Shopping') {
        const reduction = Math.min(b.valuePlanned - b.valueSpent, overspendingTotal / 2);
        return {
          ...b,
          valuePlanned: Math.max(b.valueSpent + 10, b.valuePlanned - reduction)
        };
      }
      return b;
    });

    onUpdateBudgets(next);
    onAddLog(`Rebalanceamento de orçamento automático ativado. Reduções nas categorias flexíveis para compensar desvios em: ${overspentCategories.join(', ')}.`);
    setToastMessage("Ajuste ML Concluido! Cotas não-essenciais reajustadas.");
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div id="budget-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Controle Adaptativo</span>
          <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Orçamento Adaptativo ML</h2>
        </div>
        <div className="flex items-center space-x-1.5 text-xs text-brand-moss bg-brand-moss/10 px-2.5 py-1 rounded-full font-semibold">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>Fator Proativo Ativo</span>
        </div>
      </div>

      {/* LEARNING CEILING HEADINGS CARD */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 shadow-sm border border-brand-deep/5 dark:border-brand-sand/5 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] font-mono text-brand-deep/60 dark:text-brand-sand/55 block">TETO RECOMENDADO (80% DA RENDA)</span>
            <span className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand block mt-0.5">
              R$ {ceiling.toLocaleString('pt-BR')}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-brand-deep/60 dark:text-brand-sand/55 block">PLANEJADO ATUALMENTE</span>
            <span className="font-poppins font-bold text-lg text-brand-moss block mt-0.5">
              R$ {currentAllocated.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>

        {/* Bar layouts */}
        <div className="w-full bg-brand-deep/5 dark:bg-brand-sand/5 h-2.5 rounded-full overflow-hidden flex">
          <div 
            className="bg-brand-moss h-full"
            style={{ width: `${Math.min(100, (currentAllocated / ceiling) * 100)}%` }}
          />
          {currentAllocated > ceiling && (
            <div 
              className="bg-brand-terracotta h-full"
              style={{ width: `${Math.min(20, ((currentAllocated - ceiling) / ceiling) * 100)}%` }}
            />
          )}
        </div>

        <div className="flex justify-between text-[10px] font-mono text-brand-deep/50 dark:text-brand-sand/50">
          <span>Suficiência</span>
          <span>Reserva Florestal Metas (20% Renda)</span>
        </div>
      </div>

      {/* AUTO REBALANCE TRIGGER ACTION BUTTON */}
      <div className="bg-gradient-to-r from-brand-moss/15 to-transparent border-l-[3.5px] border-brand-moss p-4 rounded-r-2xl flex items-center justify-between shadow-xs">
        <div>
          <h4 className="font-poppins font-semibold text-xs text-brand-moss">Ajuste Inteligente Adaptativo</h4>
          <p className="text-[11px] text-brand-deep/70 dark:text-brand-sand/70 max-w-[210px] sm:max-w-xs mt-0.5">
            Se alguma categoria atingiu 90%, clique para diminuir custos em canais flexíveis preservando as metas de poupança.
          </p>
        </div>
        <button
          onClick={handleSmartRebalance}
          id="btn-trigger-rebalance"
          className="bg-brand-moss text-white hover:bg-brand-moss/90 p-2.5 rounded-xl shadow font-semibold text-xs flex items-center space-x-1 hover:scale-105 active:scale-95 transition-all cursor-pointer flex-shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Equilibrar</span>
        </button>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-3 rounded-xl bg-brand-moss/15 text-brand-moss font-mono text-xs text-center border border-brand-moss/20 animate-fade-in">
          {toastMessage}
        </div>
      )}

      {/* CATEGORY PROGRESS BAR CARDS */}
      <div className="space-y-3.5">
        {budgets.map((b) => {
          const spentPct = Math.min(100, Math.round((b.valueSpent / b.valuePlanned) * 100));
          const hasOverspending = spentPct >= 100;
          const hasAmberWarning = spentPct >= 90 && spentPct < 100;

          let blockBorderColor = 'border-brand-deep/5 dark:border-brand-sand/5';
          let indicatorTag = null;

          if (hasOverspending) {
            blockBorderColor = 'border-brand-terracotta/25 bg-brand-terracotta/5';
            indicatorTag = (
              <span className="text-[9px] font-mono text-brand-terracotta bg-brand-terracotta/10 px-2 py-0.5 rounded-full font-bold flex items-center">
                <AlertOctagon className="w-3.5 h-3.5 mr-1" /> EXCEDIDO
              </span>
            );
          } else if (hasAmberWarning) {
            blockBorderColor = 'border-brand-amber/25 bg-brand-amber/5';
            indicatorTag = (
              <span className="text-[9px] font-mono text-brand-amber bg-brand-amber/15 px-2 py-0.5 rounded-full font-bold flex items-center animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5 mr-1" /> {spentPct}% LIMITADO
              </span>
            );
          }

          return (
            <div
              key={b.id}
              className={`bg-white dark:bg-[#14242d] rounded-2xl p-4 border shadow-sm transition-all flex flex-col space-y-2.5 ${blockBorderColor}`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span className="font-poppins font-bold text-xs text-brand-deep dark:text-brand-sand">{b.category}</span>
                  {indicatorTag}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleLock(b.id)}
                    id={`btn-toggle-lock-${b.category}`}
                    className="p-1 rounded bg-brand-sand dark:bg-[#14242d] hover:bg-brand-sand/60 text-brand-deep/50 dark:text-brand-sand/50 transition-colors cursor-pointer"
                    title={b.isLocked ? 'Cota Fixada' : 'Cota Editável'}
                  >
                    {b.isLocked ? <Lock className="w-3.5 h-3.5 text-brand-amber" /> : <Unlock className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Progress meters */}
              <div className="w-full bg-brand-sand/50 dark:bg-brand-deep/20 h-2.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    hasOverspending ? 'bg-brand-terracotta' : hasAmberWarning ? 'bg-brand-amber' : 'bg-brand-moss'
                  }`}
                  style={{ width: `${spentPct}%` }}
                />
              </div>

              <div className="flex justify-between text-xs font-mono text-brand-deep/60 dark:text-brand-sand/60">
                <span>Gasto: R$ {b.valueSpent.toLocaleString('pt-BR')}</span>
                <span>Teto: R$ {b.valuePlanned.toLocaleString('pt-BR')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Plus, Check, DollarSign, Calendar, Sparkles, ChevronRight } from 'lucide-react';
import { Goal } from '../types';

interface GoalPageProps {
  goals: Goal[];
  onAddGoal: (name: string, targetValue: number, type: 'emergência' | 'viagem' | 'quitar dívida') => void;
  onDepositGoal: (id: string, amount: number) => void;
  onAddLog: (log: string) => void;
}

export default function GoalPage({ goals, onAddGoal, onDepositGoal, onAddLog }: GoalPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [type, setType] = useState<'emergência' | 'viagem' | 'quitar dívida'>('emergência');

  // Value top-up states
  const [topUpModal, setTopUpModal] = useState<string | null>(null);
  const [depositAmount, setDepositAmount] = useState('');

  const handleSaveGoal = () => {
    if (!name || !target) return;
    onAddGoal(name, Number(target), type);
    setName('');
    setTarget('');
    setModalOpen(false);
    onAddLog(`Uma nova meta foi criada: "${name}" com alvo de R$ ${target}.`);
  };

  const handleConfirmDeposit = () => {
    if (!topUpModal || !depositAmount) return;
    onDepositGoal(topUpModal, Number(depositAmount));
    const targetGoalObj = goals.find(g => g.id === topUpModal);
    if (targetGoalObj) {
      onAddLog(`Depositado R$ ${depositAmount} na meta "${targetGoalObj.name}".`);
    }
    setDepositAmount('');
    setTopUpModal(null);
  };

  return (
    <div id="goals-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Reserva & Propósitos</span>
          <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Metas & Trilhas</h2>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          id="btn-add-goal-trigger"
          className="p-2 bg-brand-moss text-white rounded-xl flex items-center space-x-1 text-xs font-semibold shadow hover:bg-brand-moss/90 hover:scale-103 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Nova Meta</span>
        </button>
      </div>

      {/* METAS CARDS LIST */}
      <div className="space-y-4">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
          return (
            <div
              key={g.id}
              className="bg-white dark:bg-[#14242d] rounded-2xl p-5 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-3.5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono font-bold text-brand-amber bg-brand-amber/10 px-2 py-0.5 rounded-full uppercase">
                    {g.type}
                  </span>
                  <h4 className="font-poppins font-bold text-sm text-brand-deep dark:text-brand-sand mt-1.5">{g.name}</h4>
                  <span className="text-[10px] text-brand-deep/40 dark:text-brand-sand/40 font-mono block mt-0.5">
                    Meta de Conclusão: {g.targetDate}
                  </span>
                </div>

                <button
                  onClick={() => setTopUpModal(g.id)}
                  id={`btn-deposit-trigger-${g.id}`}
                  className="bg-brand-moss/10 text-brand-moss hover:bg-brand-moss/20 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Poupar +
                </button>
              </div>

              {/* Progress and indicators */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono font-semibold text-brand-deep dark:text-brand-sand">
                  <span>Progresso: {pct}%</span>
                  <span>R$ {g.currentValue.toLocaleString('pt-BR')} / R$ {g.targetValue.toLocaleString('pt-BR')}</span>
                </div>
                <div className="w-full bg-brand-sand dark:bg-brand-deep/20 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-moss h-full transition-all duration-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="text-[10px] text-brand-deep/50 dark:text-brand-sand/50 italic flex items-center">
                <Sparkles className="w-3 h-3 text-brand-moss mr-1" />
                Dica da Trilha: Guardar R$ {Math.round((g.targetValue - g.currentValue) / 10)} semanais de desvios para liquidar em 10 semanas.
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE NEW GOAL MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div id="new-goal-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#14242d] p-6 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-brand-sand/30 dark:border-brand-sand/5">
                <span className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep dark:text-brand-sand">Criar Novo Propósito</span>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-brand-deep/40 dark:text-brand-sand/40 text-xs font-mono font-bold"
                >
                  Fechar
                </button>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Título do Objetivo</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand focus:outline-none focus:border-brand-moss"
                    placeholder="Ex: Minha Viagem de Férias"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Valor Alvo (R$)</label>
                  <input
                    type="number"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand font-mono font-bold focus:outline-none focus:border-brand-moss"
                    placeholder="2500,00"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Tipo de Propósito</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand focus:outline-none focus:border-brand-moss"
                  >
                    <option value="emergência">Fundo de Emergência</option>
                    <option value="viagem">Festa ou Viagem</option>
                    <option value="quitar dívida">Redução de Dívida / Limpeza</option>
                  </select>
                </div>

                <button
                  onClick={handleSaveGoal}
                  id="btn-save-new-goal"
                  className="w-full bg-brand-moss text-white font-poppins font-medium py-3 rounded-xl flex items-center justify-center space-x-1 text-xs cursor-pointer hover:scale-102 transition-transform"
                >
                  <Check className="w-4 h-4" />
                  <span>Configurar Minha Trilha</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* INVESTMENT TOP-UP POPUP DIALOG */}
      <AnimatePresence>
        {topUpModal && (
          <div id="deposit-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#14242d] p-6 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-brand-sand/30 dark:border-brand-sand/5">
                <span className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep dark:text-[#f2eee1]">Aportar Dinheiro na Trilha</span>
                <button
                  onClick={() => setTopUpModal(null)}
                  className="text-brand-deep/40 dark:text-brand-sand/40 text-xs font-mono"
                >
                  Fechar
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-brand-deep/70 dark:text-brand-sand/70">
                  Transfira uma sobra ou prêmio para alimentar o capital deste propósito.
                </p>

                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Valor do Aporte (R$)</label>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand font-mono font-bold focus:outline-none"
                    placeholder="150"
                  />
                </div>

                <button
                  onClick={handleConfirmDeposit}
                  id="btn-confirm-deposit"
                  className="w-full bg-brand-moss text-white font-poppins font-medium py-3 rounded-xl flex items-center justify-center space-x-1 text-xs cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Realizar Aporte</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

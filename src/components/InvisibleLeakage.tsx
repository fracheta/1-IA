import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, EyeOff, Scissors, TrendingDown, Check, X, ShieldAlert, AlertCircle, Info } from 'lucide-react';
import { Transaction } from '../types';

interface InvisibleLeakageProps {
  transactions: Transaction[];
  onRemoveLeakage: (id: string) => void;
  onAddLog: (log: string) => void;
}

export default function InvisibleLeakage({ transactions, onRemoveLeakage, onAddLog }: InvisibleLeakageProps) {
  const [leaks, setLeaks] = useState<Transaction[]>([]);
  const [cancellingItem, setCancellingItem] = useState<Transaction | null>(null);
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Collect likely subscription entries from transaction histories
    const likelyLeaks = transactions.filter((t) => t.isLeakage && !t.leakageConfirmed);
    setLeaks(likelyLeaks);
  }, [transactions]);

  // Compute total leakage monthly impact and annual drain
  const monthlyDrain = leaks.reduce((sum, curr) => sum + curr.value, 0);
  const annualDrain = monthlyDrain * 12;

  const triggerCancelFlow = (t: Transaction) => {
    setCancellingItem(t);
    setConfirmingCancel(true);
    setAuthorized(false);
  };

  const handleConfirmCancel = () => {
    if (!cancellingItem) return;
    onRemoveLeakage(cancellingItem.id);
    onAddLog(`O Fluxo iniciou uma solicitação de cancelamento automático do serviço "${cancellingItem.description}" em nome do usuário.`);
    
    // Close modals
    setConfirmingCancel(false);
    setCancellingItem(null);
  };

  return (
    <div id="leakage-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div>
        <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Scanner de Ralo</span>
        <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Vazamentos Invisíveis</h2>
      </div>

      {/* DRAIN COMPROMISES OVERALL CARD */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] font-mono text-brand-deep/60 dark:text-brand-sand/55 block">VAZAMENTO MENSAL ACUMULADO</span>
            <span className="font-poppins font-bold text-xl text-brand-terracotta block mt-0.5">
              R$ {monthlyDrain.toLocaleString('pt-BR')} /mês
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-brand-deep/60 dark:text-brand-sand/55 block">DRENO ANUAL CUMULATIVO</span>
            <span className="font-poppins font-bold text-lg text-brand-amber block mt-0.5">
              R$ {annualDrain.toLocaleString('pt-BR')} /ano
            </span>
          </div>
        </div>

        <div className="p-3 bg-brand-amber/10 border border-brand-amber/20 rounded-xl text-[11px] text-brand-amber flex items-start space-x-2 leading-relaxed">
          <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>
            Identificamos cobranças pequenas recorrentes que passam despercebidas em faturas de cartão. O acúmulo anual pode ser direcionado para sua meta!
          </span>
        </div>
      </div>

      {/* ACTIVE SUBSCRIPTION LEAKS LISTS */}
      <div className="space-y-3">
        <h3 className="font-poppins font-semibold text-xs uppercase text-brand-deep/60 dark:text-brand-sand/55">Assinaturas sob Suspeita</h3>

        <div className="space-y-3">
          {leaks.map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-[#14242d] rounded-2xl p-4 flex flex-col space-y-3 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-brand-terracotta/10 text-brand-terracotta">
                    <EyeOff className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-xs text-brand-deep dark:text-brand-sand leading-none">{t.description}</h4>
                    <span className="text-[10px] font-mono text-brand-deep/40 dark:text-brand-sand/40">
                      R$ {t.value.toLocaleString('pt-BR')} por mês • Anualmente R$ {(t.value * 12).toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => triggerCancelFlow(t)}
                  id={`btn-cancel-leak-${t.id}`}
                  className="bg-brand-amber/10 text-brand-amber hover:bg-brand-amber text-xs font-bold py-1.5 px-3 rounded-lg flex items-center space-x-1.5 hover:text-white transition-all cursor-pointer flex-shrink-0"
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Cancelar por mim</span>
                </button>
              </div>
            </div>
          ))}

          {leaks.length === 0 && (
            <div className="p-6 bg-brand-sand/20 dark:bg-brand-deep/10 border border-dashed border-brand-moss/20 rounded-2xl text-center space-y-1.5 animate-pulse">
              <Check className="w-6 h-6 text-brand-moss mx-auto" />
              <p className="text-xs font-poppins font-bold text-brand-moss">Parabéns! Caixa Protegido</p>
              <p className="text-[10px] text-brand-deep/55 dark:text-brand-sand/55">Sem desvios invisíveis ou tarifas mensais identificados.</p>
            </div>
          )}
        </div>
      </div>

      {/* SUGGESTION TO MITIGATE BANKING FEES AND IOF INTERACTIVE TIPS */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-4 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-3">
        <h4 className="font-poppins font-bold text-xs text-brand-deep dark:text-[#f2eee1] uppercase tracking-wider flex items-center mb-1">
          <Info className="w-4 h-4 mr-1.5 text-brand-moss" /> Tarifa Bancária & IOF Cumulado
        </h4>
        <p className="text-xs text-brand-deep/75 dark:text-brand-sand/75 leading-relaxed">
          Existem custos com juros de cheque especial ou rotativo de catões que somam anualmente em média <strong>R$ 800 por família brasileira</strong>.
        </p>
        <div className="p-3 bg-brand-sand/50 dark:bg-brand-deep/15 rounded-xl border border-brand-deep/5 text-[11px] text-brand-deep dark:text-brand-sand">
          💡 <strong>Alternativa de Troca do Fluxo:</strong> Bancos digitais parceiros não cobram tarifas de manutenção básica e mantêm rendimentos automáticos de 100% CDI. Negocie ou cancele pacotes Prime!
        </div>
      </div>

      {/* AUTOMATIC CANCELLATION COMPLIANCE DISCLOSURE DIALOG BOX */}
      <AnimatePresence>
        {confirmingCancel && cancellingItem && (
          <div id="cancel-compliance-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#14242d] p-6 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-brand-sand/30 dark:border-brand-sand/5">
                <span className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep dark:text-brand-sand">Cancelar Assinatura</span>
                <button
                  onClick={() => setConfirmingCancel(false)}
                  className="text-brand-deep/40 dark:text-brand-sand/40 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <p className="text-xs text-brand-deep/80 dark:text-brand-sand/80 leading-relaxed">
                  Ao acionar o cancelamento de <strong>{cancellingItem.description} (R$ {cancellingItem.value})</strong>, a Fluxo atuará enviando solicitações e rescindindo vinculos junto ao provedor de faturamento parceiro em seu nome.
                </p>
              </div>

              <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/15 text-[10px] text-brand-deep/70 dark:text-brand-sand/70">
                <input
                  type="checkbox"
                  id="chk-authorize"
                  checked={authorized}
                  onChange={(e) => setAuthorized(e.target.checked)}
                  className="w-4 h-4 accent-brand-moss rounded mt-0.5 cursor-pointer"
                />
                <label htmlFor="chk-authorize" className="cursor-pointer">
                  Confirmo autorização expressa à Fluxo para gerenciar e liquidar a desistência deste serviço. Entendo que posso revogar esta permissão a qualquer momento.
                </label>
              </div>

              <button
                onClick={handleConfirmCancel}
                disabled={!authorized}
                id="btn-confirm-automatic-cancel"
                className={`w-full font-poppins font-medium py-3 rounded-xl text-xs flex items-center justify-center space-x-1 cursor-pointer transition-colors ${
                  authorized 
                    ? 'bg-brand-terracotta text-white hover:scale-102 shadow-sm' 
                    : 'bg-brand-deep/5 dark:bg-brand-sand/5 text-brand-deep/40 cursor-not-allowed'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>Confirmar Desistência Ativa</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

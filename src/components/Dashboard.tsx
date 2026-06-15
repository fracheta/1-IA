import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  HelpCircle, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Eye, 
  Sparkles, 
  Calendar, 
  DollarSign, 
  Tag, 
  Zap, 
  ChevronRight, 
  Trophy, 
  FileText, 
  UserPlus, 
  Loader2,
  Check
} from 'lucide-react';
import { Transaction, Goal, Budget, Mission } from '../types';
import AIHeaderTips from './AIHeaderTips';

interface DashboardProps {
  userName: string;
  transactions: Transaction[];
  goals: Goal[];
  budgets: Budget[];
  missions: Mission[];
  onAddTransaction: (desc: string, value: number, category: string, type: 'receita' | 'despesa', isRecurring: boolean) => void;
  onNavigate: (tab: string) => void;
  onAddAICoachMission: (mission: Omit<Mission, 'id' | 'progress' | 'completed'>) => void;
  onDetectLeakages: (leakages: any[]) => void;
}

export default function Dashboard({
  userName,
  transactions,
  goals,
  budgets,
  missions,
  onAddTransaction,
  onNavigate,
  onAddAICoachMission,
  onDetectLeakages
}: DashboardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [isChartExpanded, setIsChartExpanded] = useState(false);
  
  // Custom transaction creator states
  const [desc, setDesc] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState('Outros');
  const [type, setType] = useState<'receita' | 'despesa'>('despesa');
  const [isRecurring, setIsRecurring] = useState(false);
  const [isCategorizing, setIsCategorizing] = useState(false);

  // Notifications toggler
  const [notifOpen, setNotifOpen] = useState(false);

  // Trigger server-based Gemini assistant categorization
  const handleAutoCategorize = async (enteredDesc: string) => {
    if (!enteredDesc.trim()) return;
    setIsCategorizing(true);
    try {
      const response = await fetch('/api/categorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: enteredDesc, value: Number(value) || 0, type }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.category) setCategory(data.category);
        if (data.isRecurring !== undefined) setIsRecurring(data.isRecurring);
        return;
      }
      throw new Error();
    } catch (e) {
      // Standalone mockup
      let localCategory = 'Outros';
      let localIsRecurring = false;
      const descLower = enteredDesc.toLowerCase();
      if (descLower.includes('uber') || descLower.includes('99') || descLower.includes('itau mobi')) {
        localCategory = 'Transporte';
      } else if (descLower.includes('restaurante') || descLower.includes('ifood') || descLower.includes('mercado') || descLower.includes('padaria')) {
        localCategory = 'Alimentação';
      } else if (descLower.includes('netflix') || descLower.includes('spotify') || descLower.includes('disney')) {
        localCategory = 'Lazer';
        localIsRecurring = true;
      } else if (descLower.includes('aluguel') || descLower.includes('luz') || descLower.includes('agua') || descLower.includes('internet')) {
        localCategory = 'Moradia';
        localIsRecurring = true;
      } else if (descLower.includes('salario') || descLower.includes('pix recebido') || descLower.includes('freela')) {
        localCategory = 'Salário';
      } else if (descLower.includes('farmacia') || descLower.includes('medico') || descLower.includes('plano de saude')) {
        localCategory = 'Saúde';
      }
      setCategory(localCategory);
      setIsRecurring(localIsRecurring);
      console.log('Utilizando mock stand-alone para categorização.');
    } finally {
      setIsCategorizing(false);
    }
  };

  const handleSaveTransaction = () => {
    if (!desc || !value) return;
    onAddTransaction(desc, Number(value), category, type, isRecurring);
    setDesc('');
    setValue('');
    setCategory('Outros');
    setType('despesa');
    setIsRecurring(false);
    setModalOpen(false);
  };

  // Forecast calculator for the next 30 days based on simple Bayesian model:
  // Starts with total balance, processes upcoming bills, and adds variables
  const currentTotal = transactions.reduce((acc, curr) => {
    if (curr.type === 'receita') return acc + curr.value;
    return acc - curr.value;
  }, 0);

  // Forecasted next 30 days balance
  const thirtyDayForecast = currentTotal + 4500.00 - 1600.00 - 640.00; // salary + rent fixed bills + variable estimates

  // Simulated daily points for the mini visual calendar
  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      day: d.getDate(),
      dayLabel: d.toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3),
      balanceProportion: 1 + Math.sin(i / 1.5) * 0.1, // simulated fluid variation curve
    };
  });

  return (
    <div id="dashboard-tab" className="space-y-6 pb-20 animate-fade-in">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-white/20 dark:bg-[#14242d]/30 backdrop-blur-md rounded-2xl p-4 border border-white/10 relative">
        <div>
          <span className="text-xs text-brand-deep/60 dark:text-brand-sand/55 font-mono">Bem-vindo</span>
          <h1 className="font-poppins font-bold text-xl text-brand-deep dark:text-brand-sand flex items-center">
            Olá, {userName} 👋
          </h1>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* SINO NOTIFICACAO */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              id="btn-notifications"
              className="p-2.5 rounded-xl bg-white dark:bg-brand-deep/30 border border-brand-deep/5 dark:border-brand-sand/5 text-brand-deep dark:text-brand-sand hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-terracotta" />
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2.5 w-64 bg-white dark:bg-[#14242d] rounded-2xl shadow-xl p-4 border border-brand-deep/10 dark:border-brand-sand/5 z-20"
                >
                  <h4 className="font-poppins font-semibold text-xs text-brand-deep dark:text-brand-sand uppercase tracking-wider mb-2">Notificações</h4>
                  <div className="space-y-2 text-xs">
                    <div className="p-2 rounded-lg bg-brand-amber/10 border-l-[3px] border-brand-amber text-brand-amber">
                      <strong>Vazamento Invisível:</strong> Assinatura Netflix Premium foi faturada R$ 55,90.
                    </div>
                    <div className="p-2 rounded-lg bg-brand-moss/10 border-l-[3px] border-brand-moss text-brand-moss">
                      <strong>Missão Cumprida:</strong> Gasto Zero na Quinta rendeu 25 pontos!
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-10 h-10 rounded-xl overflow-hidden bg-brand-moss/20 flex items-center justify-center border border-brand-moss/10 text-brand-moss font-poppins font-bold">
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

      {/* COACH IA WIDGET */}
      <AIHeaderTips 
        transactions={transactions} 
        goals={goals} 
        budgets={budgets} 
        onAddMission={onAddAICoachMission}
        onDetectLeakages={onDetectLeakages}
      />

      {/* CENTRAL FORECAST CARD (DESTACADO) */}
      <div className="bg-white dark:bg-[#14242d] rounded-3xl p-6 shadow-xl shadow-brand-deep/5 border border-brand-deep/5 dark:border-brand-sand/5 relative overflow-hidden transition-all duration-300">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono tracking-wide uppercase">Saldo Projetado em 30 Dias</span>
            <h2 className={`font-poppins font-bold text-3xl mt-1 tracking-tight ${thirtyDayForecast >= 0 ? 'text-brand-moss' : 'text-brand-terracotta'}`}>
              R$ {thirtyDayForecast.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h2>
          </div>
          <button
            onClick={() => setIsChartExpanded(!isChartExpanded)}
            id="btn-toggle-flow-chart"
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/20 text-xs text-brand-deep/70 dark:text-brand-sand/80 font-mono font-bold hover:bg-brand-sand dark:hover:bg-brand-deep/40 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-brand-moss" />
            <span>{isChartExpanded ? 'Esconder Curva' : 'Expandir Curva'}</span>
          </button>
        </div>

        {/* Dynamic smooth Area SVG Chart preview */}
        <AnimatePresence>
          {isChartExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 130, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="w-full h-[110px] bg-brand-sand/20 dark:bg-brand-deep/10 rounded-2xl p-2 relative">
                {/* SVG Area graph representation */}
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path
                    d="M 0 25 Q 15 15, 30 20 T 60 8 T 90 12 T 100 5 L 100 30 L 0 30 Z"
                    fill="url(#mossGrad)"
                    opacity="0.15"
                  />
                  <path
                    d="M 0 25 Q 15 15, 30 20 T 60 8 T 90 12 T 100 5"
                    fill="none"
                    stroke="#4A7C59"
                    strokeWidth="1.2"
                  />
                  
                  {/* Tooltip marker points */}
                  <circle cx="60" cy="8" r="1.5" fill="#E6A157" className="animate-ping" />
                  <circle cx="60" cy="8" r="1" fill="#4A7C59" />

                  <defs>
                    <linearGradient id="mossGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4A7C59" />
                      <stop offset="100%" stopColor="#4A7C59" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Lupa minimalista overlay detail */}
                <div className="absolute top-[28px] left-[61%] bg-[#1a3b4c] text-[9px] text-[#f5f0e6] font-mono px-1.5 py-0.5 rounded shadow z-10 flex flex-col">
                  <span>Dia 18/06 (Dia Crítico)</span>
                  <span className="font-bold">Projeção: R$ 4.140,50</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive mini timeline slider representer */}
        <div className="flex justify-between items-center border-t border-brand-sand/30 dark:border-brand-sand/5 pt-4">
          <span className="text-[10px] font-mono font-bold text-brand-deep/40 dark:text-brand-sand/40">CALENDÁRIO DE PROJEÇÃO (7 DIAS)</span>
          <span className="text-[10px] font-mono text-brand-moss bg-brand-moss/10 px-2 py-0.5 rounded-full font-semibold">Têmporas Estáveis</span>
        </div>

        <div className="grid grid-cols-7 gap-1 mt-3">
          {next7Days.map((n, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-2 text-center transition-all cursor-pointer ${
                idx === 0 
                  ? 'bg-brand-moss/15 border border-brand-moss/30 shadow' 
                  : 'bg-brand-sand/30 dark:bg-brand-deep/20 hover:scale-105'
              }`}
              onClick={() => onNavigate('previsao')}
            >
              <span className="block text-[9px] font-mono uppercase text-brand-deep/40 dark:text-brand-sand/50">{n.dayLabel}</span>
              <span className="block font-poppins font-bold text-xs mt-0.5 text-brand-deep dark:text-brand-sand">{n.day}</span>
              <div className="mt-1 flex justify-center">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  idx === 0 ? 'bg-brand-moss ring-2 ring-brand-moss/30' : 'bg-brand-moss/40'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK "E SE?" TEASER CARD */}
      <div className="bg-brand-amber/10 border border-brand-amber/25 rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-brand-amber/20 flex items-center justify-center text-brand-amber">
            <Zap className="w-5 h-5 text-brand-amber fill-brand-amber/20" />
          </div>
          <div>
            <h4 className="font-poppins font-semibold text-xs text-brand-deep dark:text-brand-sand">Simulador de Decisão "E se?"</h4>
            <p className="text-xs text-brand-deep/75 dark:text-brand-sand/75">E se você pudesse salvar R$ 50 toda semana?</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('e-se')}
          id="btn-simulate-teaser"
          className="bg-brand-amber text-white hover:bg-brand-amber/90 py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center space-x-1 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>Simular</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* CARROSSEL DE METAS (HORIZONTAL) */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-poppins font-semibold text-sm text-brand-deep dark:text-brand-sand">Metas & Trilhas Financeiras</h3>
          <button 
            onClick={() => onNavigate('metas')}
            className="text-[11px] font-mono text-brand-moss hover:underline"
          >
            Ver Detalhes
          </button>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none snap-x h-[115px]">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
            return (
              <motion.div
                key={g.id}
                whileHover={{ scale: 1.02 }}
                className="flex-shrink-0 w-44 snap-start bg-white dark:bg-[#14242d] border border-brand-deep/5 dark:border-brand-sand/5 p-3.5 rounded-2xl shadow-sm flex flex-col justify-between"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase font-mono font-bold text-brand-deep/40 dark:text-brand-sand/50 truncate w-32">{g.name}</span>
                  <Trophy className={`w-3.5 h-3.5 ${pct === 100 ? 'text-brand-amber' : 'text-brand-deep/30 dark:text-brand-sand/30'}`} />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-mono font-bold text-brand-deep dark:text-brand-sand mt-2">
                    <span>{pct}%</span>
                    <span>R$ {g.currentValue.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="w-full bg-brand-deep/5 dark:bg-brand-sand/5 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div 
                      className="bg-brand-moss h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* LISTA ENXUTA DE TRANSAÇÕES RECENTES */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-poppins font-semibold text-sm text-brand-deep dark:text-brand-sand">Últimas Movimentações</h3>
          <button 
            onClick={() => onNavigate('metas')}
            className="text-[11px] font-mono text-brand-moss hover:underline"
          >
            Relatório Completo
          </button>
        </div>

        <div className="space-y-2.5">
          {transactions.slice(0, 4).map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-[#14242d] rounded-2xl p-4 flex items-center justify-between shadow-sm border border-brand-deep/5 dark:border-brand-sand/5"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-xl flex items-center justify-center ${
                  t.type === 'receita' ? 'bg-brand-moss/10 text-brand-moss' : 'bg-brand-terracotta/10 text-brand-terracotta'
                }`}>
                  {t.type === 'receita' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <p className="text-xs font-poppins font-medium text-brand-deep dark:text-brand-sand leading-none">{t.description}</p>
                    {t.isLeakage && (
                      <span className="text-[8px] bg-brand-amber/15 text-brand-amber font-mono font-bold px-1.5 py-0.5 rounded-full">VAZAMENTO</span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-brand-deep/40 dark:text-brand-sand/40">
                    {t.date} • {t.category}
                  </span>
                </div>
              </div>
              <p className={`font-mono text-xs font-bold ${t.type === 'receita' ? 'text-brand-moss' : 'text-brand-deep dark:text-brand-sand'}`}>
                {t.type === 'receita' ? '+' : '-'} R$ {t.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAB BTN - FLUENT FLOATING BUTTON DISCRETO */}
      <button
        onClick={() => setModalOpen(true)}
        id="btn-fab-trigger"
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-brand-moss hover:bg-brand-moss/90 text-white flex items-center justify-center shadow-lg shadow-brand-moss/35 hover:scale-110 active:scale-95 transition-all z-30 cursor-pointer"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* QUICK ADD INLINE MODAL WITH AUTOMATED CLASSIFICATION */}
      <AnimatePresence>
        {modalOpen && (
          <div id="add-transaction-modal" className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-xs p-4">
            <motion.div
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 150, opacity: 0 }}
              className="w-full max-w-sm bg-white dark:bg-[#14242d] rounded-t-3xl rounded-b-3xl p-6 shadow-2xl relative mb-12"
            >
              <div className="flex justify-between items-center mb-5">
                <h4 className="font-poppins font-bold text-sm text-brand-deep dark:text-brand-sand uppercase tracking-wider">Nova Transação</h4>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-xs text-brand-deep/40 dark:text-brand-sand/40 hover:text-brand-deep font-mono font-bold"
                >
                  Fechar
                </button>
              </div>

              <div className="space-y-4">
                {/* Type toggle */}
                <div className="flex bg-brand-sand/50 dark:bg-brand-deep/20 p-1.5 rounded-xl">
                  <button
                    onClick={() => setType('despesa')}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold ${
                      type === 'despesa' ? 'bg-brand-terracotta text-white shadow' : 'text-brand-deep/70 dark:text-brand-sand/70'
                    }`}
                  >
                    Gasto
                  </button>
                  <button
                    onClick={() => setType('receita')}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold ${
                      type === 'receita' ? 'bg-brand-moss text-white shadow' : 'text-brand-deep/70 dark:text-brand-sand/70'
                    }`}
                  >
                    Receita
                  </button>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Descrição</label>
                  <input
                    type="text"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    onBlur={() => handleAutoCategorize(desc)}
                    className="w-full px-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand focus:outline-none focus:border-brand-moss"
                    placeholder="Ex: iFood de pizza"
                  />
                  {isCategorizing && (
                    <span className="text-[9px] text-brand-amber font-mono font-bold mt-1 flex items-center">
                      <Loader2 className="w-3 h-3 animate-spin mr-1.5" />
                      Motor IA classificando e revisando recorrências...
                    </span>
                  )}
                </div>

                {/* Value */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Valor</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3 text-xs text-brand-deep/40 dark:text-brand-sand/40 font-mono font-bold">R$</span>
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand font-mono font-bold focus:outline-none focus:border-brand-moss"
                      placeholder="0,00"
                    />
                  </div>
                </div>

                {/* Category selectors */}
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-brand-deep/50 dark:text-brand-sand/50 mb-1">Categoria Sugerida</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-brand-sand/40 dark:bg-brand-deep/10 border border-brand-deep/10 dark:border-brand-sand/10 text-xs text-brand-deep dark:text-brand-sand focus:outline-none focus:border-brand-moss"
                  >
                    {['Moradia', 'Alimentação', 'Lazer', 'Transporte', 'Saúde', 'Educação', 'Salário', 'Investimentos', 'Shopping', 'Outros'].map((cats) => (
                      <option key={cats} value={cats}>{cats}</option>
                    ))}
                  </select>
                </div>

                {/* Trigger recurrence toggler */}
                <div className="flex justify-between items-center bg-brand-sand/30 dark:bg-brand-deep/10 p-3 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-brand-moss" />
                    <div>
                      <span className="text-xs font-semibold block text-brand-deep dark:text-brand-sand">Assinatura Recorrente?</span>
                      <span className="text-[10px] block text-brand-deep/50 dark:text-brand-sand/50">Cobrado automaticamente mensal</span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    className="w-4 h-4 accent-brand-moss rounded"
                  />
                </div>

                <button
                  onClick={handleSaveTransaction}
                  id="btn-save-transaction"
                  className="w-full bg-brand-moss hover:bg-brand-moss/90 text-white font-poppins font-medium py-3 rounded-xl flex justify-center items-center space-x-1 text-xs cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Cadastrar Registro</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

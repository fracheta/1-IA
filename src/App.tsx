import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  PieChart, 
  Target, 
  Award, 
  Zap, 
  Users, 
  EyeOff, 
  User, 
  Compass, 
  Sparkles,
  RefreshCw,
  Sun,
  Moon
} from 'lucide-react';

import { Transaction, Goal, Budget, Mission } from './types';
import { 
  INITIAL_TRANSACTIONS, 
  INITIAL_GOALS, 
  INITIAL_BUDGETS, 
  INITIAL_MISSIONS 
} from './initialData';

// Subcomponents import
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import ForecastPage from './components/ForecastPage';
import BudgetPage from './components/BudgetPage';
import GoalPage from './components/GoalPage';
import GamificationPage from './components/GamificationPage';
import WhatIfSimulator from './components/WhatIfSimulator';
import FamilyMode from './components/FamilyMode';
import InvisibleLeakage from './components/InvisibleLeakage';
import ProfileTab from './components/ProfileTab';

export default function App() {
  // Load initial settings
  const [onboarded, setOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('fluxo_onboarded') === 'true';
  });
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('fluxo_username') || 'Ana';
  });
  const [income, setIncome] = useState<number>(() => {
    return Number(localStorage.getItem('fluxo_income')) || 4500;
  });
  const [rent, setRent] = useState<number>(() => {
    return Number(localStorage.getItem('fluxo_rent')) || 1500;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const local = localStorage.getItem('fluxo_transactions');
    return local ? JSON.parse(local) : INITIAL_TRANSACTIONS;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const local = localStorage.getItem('fluxo_goals');
    return local ? JSON.parse(local) : INITIAL_GOALS;
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const local = localStorage.getItem('fluxo_budgets');
    return local ? JSON.parse(local) : INITIAL_BUDGETS;
  });

  const [missions, setMissions] = useState<Mission[]>(() => {
    const local = localStorage.getItem('fluxo_missions');
    return local ? JSON.parse(local) : INITIAL_MISSIONS;
  });

  const [activeTab, setActiveTab] = useState<string>('fluxo');
  const [isPro, setIsPro] = useState<boolean>(() => {
    return localStorage.getItem('fluxo_ispro') === 'true';
  });
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('fluxo_darkmode') === 'true';
  });

  const [logs, setLogs] = useState<string[]>(() => {
    const local = localStorage.getItem('fluxo_logs');
    return local ? JSON.parse(local) : [
      'Início do motor de IA Bayesiano.',
      'Sincronização de Open Finance finalizada com sucesso.'
    ];
  });

  // Persists values
  useEffect(() => {
    localStorage.setItem('fluxo_onboarded', String(onboarded));
    localStorage.setItem('fluxo_username', userName);
    localStorage.setItem('fluxo_income', String(income));
    localStorage.setItem('fluxo_rent', String(rent));
    localStorage.setItem('fluxo_transactions', JSON.stringify(transactions));
    localStorage.setItem('fluxo_goals', JSON.stringify(goals));
    localStorage.setItem('fluxo_budgets', JSON.stringify(budgets));
    localStorage.setItem('fluxo_missions', JSON.stringify(missions));
    localStorage.setItem('fluxo_ispro', String(isPro));
    localStorage.setItem('fluxo_darkmode', String(isDarkMode));
    localStorage.setItem('fluxo_logs', JSON.stringify(logs));
  }, [onboarded, userName, income, rent, transactions, goals, budgets, missions, isPro, isDarkMode, logs]);

  // Darkmode synchronizer
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addLog = (message: string) => {
    const time = new Date().toLocaleTimeString('pt-BR');
    setLogs((prev) => [`[${time}] ${message}`, ...prev.slice(0, 39)]);
  };

  const handleOnboardingComplete = (name: string, monthlyIncome: number, fixedRent: number, emergencyGoalName: string) => {
    setUserName(name);
    setIncome(monthlyIncome);
    setRent(fixedRent);

    // Update fixed rent transaction and budget
    const updatedTransactions = transactions.map((t) => {
      if (t.id === 't-2') {
        const nextVal = fixedRent;
        return { ...t, value: nextVal };
      }
      return t;
    });

    const updatedBudgets = budgets.map((b) => {
      if (b.category === 'Moradia') {
        return { ...b, valuePlanned: fixedRent };
      }
      return b;
    });

    // Create the guided emergency goal dynamically
    const emergencyValue = monthlyIncome * 3;
    const newEmergencyGoal: Goal = {
      id: `g-emerg-${Date.now()}`,
      name: emergencyGoalName,
      targetValue: emergencyValue,
      currentValue: monthlyIncome * 0.5, // Seed with initial progress
      targetDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type: 'emergência'
    };

    setTransactions(updatedTransactions);
    setBudgets(updatedBudgets);
    setGoals((prev) => [newEmergencyGoal, ...prev.filter((g) => g.id !== 'g-1')]); // Replace old default emergency
    setOnboarded(true);

    addLog(`Onboarding finalizado por ${name}. Renda definida em de R$ ${monthlyIncome} e Moradia em R$ ${fixedRent}.`);
  };

  const handleAddTransaction = (desc: string, value: number, category: string, type: 'receita' | 'despesa', isRecurring: boolean) => {
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      description: desc,
      value,
      date: new Date().toISOString().split('T')[0],
      category,
      type,
      status: 'realizada',
      isRecurring,
      recurrenceInterval: isRecurring ? 'mensal' : undefined
    };

    const nextTxs = [newTx, ...transactions];
    setTransactions(nextTxs);

    // Dynamic budget spend updates
    if (type === 'despesa') {
      const nextBudgets = budgets.map((b) => {
        if (b.category === category) {
          const newSpent = b.valueSpent + value;
          // Trigger automatic budget yellow alerts if we spent > 90% of budget
          if (newSpent >= b.valuePlanned * 0.9 && b.valueSpent < b.valuePlanned * 0.9) {
            addLog(`Alerta Amarelo de Orçamento: Categoria ${category} consumiu mais que 90% do estipulado.`);
          }
          return { ...b, valueSpent: newSpent };
        }
        return b;
      });
      setBudgets(nextBudgets);
    }

    addLog(`Cadastrada ${type === 'receita' ? 'receita' : 'despesa'} "${desc}" no valor de R$ ${value}.`);
  };

  const handleAddGoal = (name: string, targetValue: number, type: 'emergência' | 'viagem' | 'quitar dívida') => {
    const newGoal: Goal = {
      id: `g-custom-${Date.now()}`,
      name,
      targetValue,
      currentValue: 0,
      targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const handleDepositGoal = (id: string, amount: number) => {
    const next = goals.map((g) => {
      if (g.id === id) {
        return { ...g, currentValue: g.currentValue + amount };
      }
      return g;
    });
    setGoals(next);
  };

  const handleCompleteMission = (id: string, points: number) => {
    const next = missions.map((m) => {
      if (m.id === id) {
        return { ...m, completed: true, progress: 100 };
      }
      return m;
    });
    setMissions(next);
    addLog(`Missão id ${id} concluída pelo usuário. Resgatado +${points} pontos.`);
  };

  const handleRemoveLeakage = (id: string) => {
    // Flag leakage as confirmed/deactivated
    const next = transactions.map((t) => {
      if (t.id === id) {
        return { ...t, leakageConfirmed: true };
      }
      return t;
    });
    setTransactions(next);
    addLog(`Vazamento oculto de ID: ${id} programado para cancelamento automático.`);
  };

  const handleAddAICoachMission = (mission: Omit<Mission, 'id' | 'progress' | 'completed'>) => {
    const newM: Mission = {
      ...mission,
      id: `m-ai-${Date.now()}`,
      progress: 0,
      completed: false
    };
    setMissions((prev) => [newM, ...prev]);
    addLog(`Missão IA Ativada: "${mission.title}" (+${mission.points} pontos).`);
  };

  // Synchronize detected leakages from direct AI analysis
  const handleDetectLeakages = (leakages: any[]) => {
    let leaksAppended = false;
    const nextTxs = transactions.map((t) => {
      const match = leakages.find(l => t.description.toLowerCase().includes(l.name.toLowerCase()));
      if (match && !t.isLeakage) {
        leaksAppended = true;
        return { ...t, isLeakage: true, leakageConfirmed: false };
      }
      return t;
    });
    if (leaksAppended) {
      setTransactions(nextTxs);
      addLog(`Motor de IA detectou ${leakages.length} vazamentos ativos sob auditoria.`);
    }
  };

  const handleResetData = () => {
    localStorage.clear();
    setUserName('Ana');
    setIncome(4500);
    setRent(1500);
    setTransactions(INITIAL_TRANSACTIONS);
    setGoals(INITIAL_GOALS);
    setBudgets(INITIAL_BUDGETS);
    setMissions(INITIAL_MISSIONS);
    setOnboarded(false);
    setIsPro(false);
    setIsDarkMode(false);
    setLogs([
      'Reinicialização completa do sandbox de testes realizado.',
      'Sincronização de Open Finance finalizada com sucesso.'
    ]);
  };

  return (
    <div className="min-h-screen bg-brand-sand/90 text-brand-deep font-sans dark:bg-[#0B1A1F] dark:text-brand-sand flex flex-col">
      
      {/* Onboarding block */}
      <AnimatePresence>
        {!onboarded && (
          <Onboarding 
            onComplete={handleOnboardingComplete} 
          />
        )}
      </AnimatePresence>

      {/* CORE FRAME FOR LOGGED USERS */}
      {onboarded && (
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 flex-1 flex flex-col md:flex-row md:space-x-8">
          
          {/* DESKTOP SIDE NAVIGATION NAVIGATION RAIL */}
          <aside className="hidden md:flex flex-col w-64 bg-white/40 dark:bg-[#14242d]/30 backdrop-blur-md rounded-3xl p-6 border border-brand-deep/5 space-y-6 h-fit sticky top-6">
            <div className="flex items-center space-x-2 pb-4 border-b border-brand-sand/30 dark:border-brand-sand/5">
              <Sparkles className="w-6 h-6 text-brand-moss" />
              <span className="font-poppins font-bold text-xl tracking-wide bg-gradient-to-r from-brand-deep to-brand-moss bg-clip-text text-transparent dark:from-brand-sand dark:to-brand-moss">Fluxo App</span>
            </div>

            <nav className="flex flex-col space-y-1">
              {[
                { id: 'fluxo', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
                { id: 'previsao', label: 'Projeção 90D', icon: <Compass className="w-5 h-5" /> },
                { id: 'orcamento', label: 'Orçamento ML', icon: <PieChart className="w-5 h-5" /> },
                { id: 'metas', label: 'Metas & Trilhas', icon: <Target className="w-5 h-5" /> },
                { id: 'game', label: 'Missões & Loja', icon: <Award className="w-5 h-5" /> },
                { id: 'e-se', label: 'Simulador "E Se?"', icon: <Zap className="w-5 h-5" /> },
                { id: 'familiar', label: 'Modo Coletivo', icon: <Users className="w-5 h-5" /> },
                { id: 'vazamentos', label: 'Vazamentos', icon: <EyeOff className="w-5 h-5" /> },
                { id: 'perfil', label: 'Preferências', icon: <User className="w-5 h-5" /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-poppins font-semibold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#1a3b4c] text-[#f5f0e6] shadow'
                      : 'text-brand-deep/70 dark:text-brand-sand/75 hover:bg-brand-sand/60 dark:hover:bg-brand-deep/20'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
            {/* Minimal credits */}
            <div className="text-[10px] font-mono text-brand-deep/40 dark:text-brand-sand/40 pt-4 border-t border-brand-sand/30 text-center">
              Fluxo Finanças que Fluem
            </div>
          </aside>

          {/* MAIN SCREEN CANVAS MODULES */}
          <main className="flex-1 min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.18 }}
              >
                {activeTab === 'fluxo' && (
                  <Dashboard
                    userName={userName}
                    transactions={transactions}
                    goals={goals}
                    budgets={budgets}
                    missions={missions}
                    onAddTransaction={handleAddTransaction}
                    onNavigate={setActiveTab}
                    onAddAICoachMission={handleAddAICoachMission}
                    onDetectLeakages={handleDetectLeakages}
                  />
                )}

                {activeTab === 'previsao' && (
                  <ForecastPage transactions={transactions} />
                )}

                {activeTab === 'orcamento' && (
                  <BudgetPage 
                    budgets={budgets} 
                    income={income} 
                    onUpdateBudgets={setBudgets}
                    onAddLog={addLog}
                  />
                )}

                {activeTab === 'metas' && (
                  <GoalPage 
                    goals={goals} 
                    onAddGoal={handleAddGoal} 
                    onDepositGoal={handleDepositGoal}
                    onAddLog={addLog}
                  />
                )}

                {activeTab === 'game' && (
                  <GamificationPage 
                    missions={missions}
                    onCompleteMission={handleCompleteMission}
                  />
                )}

                {activeTab === 'e-se' && (
                  <WhatIfSimulator 
                    income={income}
                    initialBalance={400}
                    onCommitGoal={(name, value) => {
                      handleAddGoal(name, value, 'emergência');
                    }}
                  />
                )}

                {activeTab === 'familiar' && (
                  <FamilyMode onAddLog={addLog} />
                )}

                {activeTab === 'vazamentos' && (
                  <InvisibleLeakage 
                    transactions={transactions} 
                    onRemoveLeakage={handleRemoveLeakage}
                    onAddLog={addLog}
                  />
                )}

                {activeTab === 'perfil' && (
                  <ProfileTab
                    userName={userName}
                    isPro={isPro}
                    isDarkMode={isDarkMode}
                    onTogglePro={() => {
                      setIsPro(!isPro);
                      addLog(`Alteração de assinatura: Plano ${!isPro ? 'Pro' : 'Livre'} ativado.`);
                    }}
                    onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
                    onResetData={handleResetData}
                    logs={logs}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      )}

      {/* MOBILE BOTTOM CONTAINER SHEETS BAR (ONLY ACTIVE FOR CELLPHONE RANGE) */}
      {onboarded && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 py-3 px-6 bg-white/80 dark:bg-[#14242d]/90 backdrop-blur-md border-t border-brand-sand/30 dark:border-brand-sand/5 shadow-2xl flex justify-between items-center z-30">
          {[
            { id: 'fluxo', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
            { id: 'previsao', label: 'Previsões', icon: <Compass className="w-5 h-5" /> },
            { id: 'orcamento', label: 'Orçados', icon: <PieChart className="w-5 h-5" /> },
            { id: 'game', label: 'Missões', icon: <Award className="w-5 h-5" /> },
            { id: 'perfil', label: 'Mais', icon: <User className="w-5 h-5" /> },
          ].map((tab) => {
            const isSel = activeTab === tab.id || (tab.id === 'perfil' && !['fluxo', 'previsao', 'orcamento', 'game'].includes(activeTab));
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center space-y-1 bg-transparent border-none outline-none cursor-pointer ${
                  isSel ? 'text-brand-moss font-bold scale-105' : 'text-brand-deep/50 dark:text-brand-sand/50'
                }`}
              >
                {tab.icon}
                <span className="text-[10px] font-sans font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

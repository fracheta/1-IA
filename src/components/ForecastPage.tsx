import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, AlertTriangle, Share2, Info, Check, Sparkles, HelpCircle } from 'lucide-react';
import { Transaction } from '../types';

interface ForecastPageProps {
  transactions: Transaction[];
}

export default function ForecastPage({ transactions }: ForecastPageProps) {
  const [horizon, setHorizon] = useState<30 | 60 | 90>(30);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Generate day-by-day predictions
  const baseBalance = transactions.reduce((acc, curr) => {
    if (curr.type === 'receita') return acc + curr.value;
    return acc - curr.value;
  }, 0);

  const forecastDays = Array.from({ length: horizon }, (_, idx) => {
    const date = new Date();
    date.setDate(date.getDate() + idx);
    const dateStr = date.toISOString().split('T')[0];

    // Find any recurring bills hitting today or fixed manual upcoming entries
    const eventsToday = transactions.filter((t) => {
      if (t.status === 'realizada') return false; // Already done
      
      const tDate = new Date(t.date);
      // For simple forecast, check if exact date matches, or if recurring matches day of month
      if (t.isRecurring) {
        return tDate.getDate() === date.getDate();
      }
      return t.date === dateStr;
    });

    return {
      date,
      dateFormatted: date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', weekday: 'long' }),
      events: eventsToday,
    };
  });

  // Calculate cumulative daily balance line to plot warning thresholds
  let currentAccumulator = baseBalance;
  const processedDays = forecastDays.map((fd) => {
    const dayGain = fd.events.reduce((sum, e) => {
      return e.type === 'receita' ? sum + e.value : sum - e.value;
    }, 0);
    
    currentAccumulator += dayGain;
    
    // Risk triggers
    // Amber warnings: < 10% of standard monthly income (say 4500 BRL base income -> threshold = 450 BRL)
    // Terracota warnings: Negative
    const isNegative = currentAccumulator < 0;
    const isAmber = currentAccumulator >= 0 && currentAccumulator < 450;

    return {
      ...fd,
      balance: currentAccumulator,
      isNegative,
      isAmber,
    };
  });

  const earliestZeroDay = processedDays.find((pd) => pd.balance <= 0);
  const minimumProjected = Math.min(...processedDays.map((pd) => pd.balance));

  const triggerMockShare = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="forecast-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Simulador Proativo</span>
          <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Previsão de Fluxo de Caixa</h2>
        </div>
        <button
          onClick={() => setShareOpen(true)}
          id="btn-share-forecast"
          className="p-2 bg-brand-moss text-white rounded-xl flex items-center space-x-1.5 text-xs font-semibold shadow hover:bg-brand-moss/90 transition-all cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Compartilhar</span>
        </button>
      </div>

      {/* HORIZON FILTERS */}
      <div className="flex bg-brand-sand/50 dark:bg-brand-deep/20 p-1 rounded-2xl border border-brand-deep/5">
        {([30, 60, 90] as const).map((h) => (
          <button
            key={h}
            onClick={() => setHorizon(h)}
            className={`flex-1 py-2 text-xs font-poppins font-bold rounded-xl transition-all cursor-pointer ${
              horizon === h 
                ? 'bg-[#1a3b4c] text-[#f5f0e6] shadow' 
                : 'text-brand-deep/50 dark:text-brand-sand/50 hover:text-brand-deep'
            }`}
          >
            {h} Dias {h === 30 ? '(Ideal)' : ''}
          </button>
        ))}
      </div>

      {/* INSIGHT CARD DE ALERTA FUTURO PREVENTIVO */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-4 border border-brand-deep/5 dark:border-brand-sand/5 shadow flex flex-col space-y-3">
        <div className="flex justify-between items-center text-xs font-mono text-brand-deep/60 dark:text-brand-sand/60 pb-3 border-b border-brand-sand/30 dark:border-brand-sand/5">
          <span>ALERTA PREDITIVO BAYESIANO</span>
          <span className="flex items-center text-brand-moss font-bold"><Sparkles className="w-3.5 h-3.5 mr-1" /> IA Ativa</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-brand-sand/30 dark:bg-brand-deep/15 border border-brand-deep/5">
            <span className="text-[10px] text-brand-deep/60 dark:text-brand-sand/50 block">Menor Saldo Estimado</span>
            <span className={`text-sm font-poppins font-bold block mt-1 ${minimumProjected >= 0 ? 'text-brand-moss' : 'text-brand-terracotta'}`}>
              R$ {minimumProjected.toLocaleString('pt-BR')}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-brand-sand/30 dark:bg-brand-deep/15 border border-brand-deep/5">
            <span className="text-[10px] text-brand-deep/60 dark:text-brand-sand/50 block">Zera o Caixa Futuro?</span>
            <span className={`text-sm font-poppins font-bold block mt-1 ${earliestZeroDay ? 'text-brand-terracotta' : 'text-brand-moss'}`}>
              {earliestZeroDay ? `Sim, em ${earliestZeroDay.date.getDate()}/${earliestZeroDay.date.getMonth() + 1}` : 'Não projetado'}
            </span>
          </div>
        </div>
        {earliestZeroDay && (
          <div className="p-3 bg-brand-terracotta/10 border border-brand-terracotta/20 rounded-xl text-xs text-brand-terracotta flex items-start space-x-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Atenção:</strong> Seu saldo acumulado pode zerar no dia {earliestZeroDay.date.getDate()} devido ao agendamento de parcelas maiores de despesas. Use o simulador "E Se?" para balancear o fluxo.
            </span>
          </div>
        )}
      </div>

      {/* VERTICAL CALENDAR TIMELINE */}
      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
        {processedDays.map((day, idx) => {
          let sideBorderColor = 'border-transparent';
          let warningTag = null;
          
          if (day.isNegative) {
            sideBorderColor = 'border-l-[4px] border-l-brand-terracotta';
            warningTag = (
              <span className="text-[9px] bg-brand-terracotta/10 text-brand-terracotta font-mono font-bold px-2 py-0.5 rounded-full uppercase flex items-center space-x-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Risco Vermelho</span>
              </span>
            );
          } else if (day.isAmber) {
            sideBorderColor = 'border-l-[4px] border-l-brand-amber';
            warningTag = (
              <span className="text-[9px] bg-brand-amber/15 text-brand-amber font-mono font-bold px-2 py-0.5 rounded-full uppercase flex items-center space-x-1">
                <Info className="w-3.5 h-3.5" />
                <span>Risco Amarelo</span>
              </span>
            );
          }

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(0.2, idx * 0.02) }}
              className={`bg-white dark:bg-[#14242d] rounded-2xl p-4 flex flex-col space-y-2 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm hover:scale-[1.01] transition-all ${sideBorderColor}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono text-brand-deep/40 dark:text-brand-sand/55 block capitalize">
                    {day.dateFormatted}
                  </span>
                  <span className="text-sm font-poppins font-bold text-brand-deep dark:text-brand-sand font-mono mt-0.5 block">
                    Saldo Acumulado: R$ {day.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {warningTag}
              </div>

              {/* Transactions in detail inside daily records */}
              {day.events.length > 0 ? (
                <div className="border-t border-brand-sand/50 dark:border-brand-sand/5 mt-1 pt-2 space-y-1">
                  {day.events.map((e) => (
                    <div key={e.id} className="flex justify-between items-center text-xs">
                      <span className="text-brand-deep/70 dark:text-brand-sand/70 flex items-center space-x-1 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-moss"></span>
                        <span>{e.description} ({e.category})</span>
                      </span>
                      <span className={`font-mono font-semibold ${e.type === 'receita' ? 'text-brand-moss' : 'text-brand-deep dark:text-brand-sand'}`}>
                        {e.type === 'receita' ? '+' : '-'} R$ {e.value.toLocaleString('pt-BR')}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-[10px] font-sans text-brand-deep/40 dark:text-brand-sand/40 italic">Sem lançamentos programados no dia</div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* SHARE PREVIEW MODAL */}
      <AnimatePresence>
        {shareOpen && (
          <div id="share-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#14242d] p-6 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-brand-sand/30 dark:border-brand-sand/5">
                <span className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep dark:text-brand-sand">Compartilhar Planejamento</span>
                <button 
                  onClick={() => setShareOpen(false)}
                  className="text-xs font-mono text-brand-deep/50 dark:text-brand-sand/50"
                >
                  Fechar
                </button>
              </div>

              {/* Graphical card visual to mock sharing */}
              <div id="share-card-visual" className="p-4 bg-gradient-to-br from-[#1A3B4C] to-[#2c5a6e] text-brand-sand rounded-2xl text-center space-y-3 border border-brand-moss/20">
                <div className="flex justify-center items-center space-x-1.5">
                  <div className="w-6 h-6 rounded-full bg-brand-moss/20 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-brand-moss" />
                  </div>
                  <span className="font-poppins font-bold text-xs">Fluxo – Planejamento Ativo</span>
                </div>

                <div className="py-2">
                  <span className="text-[10px] uppercase font-mono block text-white/50">Meu prognóstico proativo em {horizon} dias</span>
                  <span className="text-xl font-poppins font-bold block text-white mt-1">Saldo Saudável Projetado</span>
                  <p className="text-[10px] text-brand-moss font-mono bg-brand-moss/20 inline-block px-2.5 py-1 rounded-full mt-2 font-bold uppercase tracking-wider">
                    RESERVA PROTEGIDA
                  </p>
                </div>

                <p className="text-[10px] text-white/70 italic leading-relaxed">
                  "Menor saldo projetado do ciclo é R$ {minimumProjected.toLocaleString('pt-BR')}. Planejamento antecipando entradas e mantendo a taxa de economia em 18%."
                </p>
              </div>

              <button
                onClick={triggerMockShare}
                id="btn-copy-forecast-clip"
                className="w-full bg-brand-moss text-white font-poppins font-medium py-3 rounded-xl flex items-center justify-center space-x-1.5 text-xs transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-white" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? 'Link de Relatório Copiado!' : 'Copiar Link de Compartilhamento'}</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

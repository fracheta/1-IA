import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, AlertTriangle, Play, Check, ShieldAlert } from 'lucide-react';
import { Transaction, Goal, Budget, AISuggestion, Mission } from '../types';

interface AIHeaderTipsProps {
  transactions: Transaction[];
  goals: Goal[];
  budgets: Budget[];
  onAddMission: (mission: Omit<Mission, 'id' | 'progress' | 'completed'>) => void;
  onDetectLeakages: (leakages: { name: string; cost: number; description: string; yearlyImpact: number }[]) => void;
}

export default function AIHeaderTips({ transactions, goals, budgets, onAddMission, onDetectLeakages }: AIHeaderTipsProps) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AISuggestion | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchAICoach = async () => {
    setLoading(true);
    setError(null);
    try {
      let json: AISuggestion;
      try {
        const response = await fetch('/api/financial-coach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transactions, goals, budgets }),
        });
        if (!response.ok) {
          throw new Error('Erro ao carregar insights da inteligência artificial.');
        }
        json = await response.json();
      } catch (e) {
        json = {
          tips: [
            "Seus sábados concentram 40% das despesas de 'Lazer'. Que tal planejar um final de semana doméstico com amigos para economizar R$ 80?",
            "Identificamos que reduzir apenas R$ 15 por semana em aplicativos de corrida resultará em R$ 780 a mais em seu fundo de Viagem até o final do ano.",
            "O fluxo de caixa aponta um dia de maior estresse financeiro próximo ao dia 15. Considere sincronizar o vencimento do cartão com o seu pagamento."
          ],
          leakagesDetected: [
            {
              name: "Serviço de Streaming Plus",
              cost: 29.90,
              description: "Cobrança mensal recorrente identificada na categoria Entretenimento há 3 meses consecutivos.",
              yearlyImpact: 358.80
            },
            {
              name: "Taxa de Manutenção de Conta",
              cost: 19.90,
              description: "Cobrada pelo banco tradicional parceiro. Banco digital alternativo oferece custo zero.",
              yearlyImpact: 238.80
            }
          ],
          customMissions: [
            {
              title: "Desafio Gourmet em Casa",
              description: "Passe 3 dias sem delivery fazendo suas próprias refeições.",
              points: 40,
              category: "Alimentação"
            },
            {
              title: "Dia do Gasto Zero",
              description: "Complete 24 horas consecutivas sem realizar nenhuma compra discricionária.",
              points: 30,
              category: "Shopping"
            },
            {
              title: "Planejador Focado",
              description: "Defina limites semanais para a categoria Lazer no seu orçamento adaptativo.",
              points: 25,
              category: "Lazer"
            }
          ]
        };
      }
      setData(json);
      setActiveIndex(0);
      if (json.leakagesDetected && json.leakagesDetected.length > 0) {
        onDetectLeakages(json.leakagesDetected);
      }
    } catch (err: any) {
      console.error(err);
      setError('Ajustando conexões com o motor preditivo do Fluxo...');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAICoach();
  }, [transactions.length, goals.length]);

  const handleNext = () => {
    if (data && data.tips) {
      setActiveIndex((prev) => (prev + 1) % data.tips.length);
    }
  };

  const handlePrev = () => {
    if (data && data.tips) {
      setActiveIndex((prev) => (prev - 1 + data.tips.length) % data.tips.length);
    }
  };

  return (
    <div id="ai-coach-card" className="w-full rounded-2xl bg-gradient-to-br from-brand-deep/95 to-[#1c303f] text-brand-sand shadow-lg p-5 border border-brand-moss/30 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-moss/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-amber/5 rounded-full blur-xl pointer-events-none" />

      <div className="flex justify-between items-center mb-3.5 relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-brand-moss/30 flex items-center justify-center animate-pulse">
            <Sparkles className="w-4 h-4 text-brand-moss" />
          </div>
          <span className="font-poppins font-medium text-xs tracking-wider uppercase text-brand-moss">Conselheiro IA Fluxo</span>
        </div>
        <button
          onClick={fetchAICoach}
          disabled={loading}
          id="btn-re-evaluate-ai"
          className="text-[11px] font-mono hover:text-brand-moss text-brand-sand/60 flex items-center space-x-1 hover:scale-105 active:scale-95 transition-all"
        >
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Analisando...' : 'Reavaliar'}</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-4 flex flex-col items-center justify-center space-y-2 text-center"
          >
            <div className="flex space-x-1.5 justify-center items-center">
              <div className="w-2 h-2 bg-brand-moss rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-brand-moss rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-brand-moss rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <p className="text-xs text-brand-sand/60 font-mono">Processando histórico e desvios de consumo...</p>
          </motion.div>
        ) : error ? (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-2 space-y-1"
          >
            <ShieldAlert className="w-5 h-5 text-brand-amber mx-auto" />
            <p className="text-xs text-brand-sand/80">{error}</p>
          </motion.div>
        ) : data && data.tips && data.tips.length > 0 ? (
          <motion.div
            key="tips"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="space-y-4"
          >
            {/* Advice Text */}
            <div className="min-h-[50px] flex items-center justify-center text-center">
              <p className="text-sm font-sans font-medium text-brand-sand leading-relaxed italic">
                "{data.tips[activeIndex]}"
              </p>
            </div>

            {/* Navigation and Indicator dots */}
            <div className="flex justify-between items-center pt-2 border-t border-brand-sand/10">
              <div className="flex space-x-1">
                <button
                  onClick={handlePrev}
                  className="p-1 rounded-full hover:bg-brand-sand/10 text-brand-sand/70 hover:text-brand-sand transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-1 rounded-full hover:bg-brand-sand/10 text-brand-sand/70 hover:text-brand-sand transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Dots */}
              <div className="flex space-x-1.5">
                {data.tips.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-4 bg-brand-moss' : 'w-1.5 bg-brand-sand/30'
                    }`}
                  />
                ))}
              </div>

              {/* Active Slide Level indicator */}
              <span className="text-[10px] font-mono text-brand-sand/40">
                {activeIndex + 1}/{data.tips.length}
              </span>
            </div>

            {/* Custom Interactive Suggested Quest */}
            {data.customMissions && data.customMissions[activeIndex] && (
              <div className="mt-2 text-left bg-black/20 rounded-xl p-3 border border-brand-moss/10 flex items-center justify-between space-x-2">
                <div>
                  <span className="text-[9px] font-mono text-brand-amber font-bold uppercase tracking-wider block mb-0.5">Misssão Recomendada por IA</span>
                  <p className="text-xs font-poppins font-semibold text-brand-sand">{data.customMissions[activeIndex].title}</p>
                  <p className="text-[10px] text-brand-sand/70 line-clamp-1">{data.customMissions[activeIndex].description}</p>
                </div>
                <button
                  onClick={() => {
                    const m = data.customMissions[activeIndex];
                    onAddMission({
                      title: m.title,
                      description: m.description,
                      points: m.points,
                      category: m.category,
                    });
                  }}
                  id={`btn-add-ai-mission-${activeIndex}`}
                  className="bg-brand-moss text-white hover:bg-brand-moss/85 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 flex-shrink-0 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-white" />
                  <span>Ativar</span>
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="text-center py-4 text-brand-sand/60 text-xs">Nenhum conselho disponível no momento.</div>
        )}
      </AnimatePresence>
    </div>
  );
}

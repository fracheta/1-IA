import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, BookOpen, Star, Sparkles, Check, CheckCircle, Shield, ShoppingBag, X } from 'lucide-react';
import { Mission } from '../types';

interface GamificationPageProps {
  missions: Mission[];
  onCompleteMission: (id: string, points: number) => void;
}

export default function GamificationPage({ missions, onCompleteMission }: GamificationPageProps) {
  const [points, setPoints] = useState(240); // User starts with 240 points
  const [activeCourse, setActiveCourse] = useState<{ title: string; content: string } | null>(null);
  const [unlockedCourses, setUnlockedCourses] = useState<string[]>(['curso-1']); // First one is unlocked by default

  const coursesList = [
    {
      id: 'curso-1',
      title: 'Investindo seu Primeiro Mil',
      price: 0,
      badge: 'Iniciante',
      content: 'Parabéns por iniciar seus estudos! Para investir seu primeiro mil: 1. Configure uma Reserva de Emergência rendendo no mínimo 100% CDI. 2. Escolha Letras de Crédito (LCI/LCA) isentas de Imposto de Renda. 3. Evite fundos de bancos tradicionais com taxas de administração superiores a 1% ao ano. Mantenha os aportes regulares!'
    },
    {
      id: 'curso-2',
      title: 'Quitação de Dívidas e Juros Reais',
      price: 150,
      badge: 'Sábio',
      content: 'Os juros rotativos de cartões no Brasil ultrapassam 400% ao ano. Dica de OURO do Fluxo: 1. Faça uma lista de credores e ordene pela maior taxa de juros, e não pelo maior saldo. 2. Busque portabilidade de crédito para taxas menores. 3. Direcione 10% de qualquer renda extra para liquidação do montante principal.'
    },
    {
      id: 'curso-3',
      title: 'Psicologia Econômica & Escolhas',
      price: 250,
      badge: 'Mestre',
      content: 'Como funciona nosso cérebro ao gastar? A facilidade do PIX e cartões por aproximação reduzem a "dor do pagamento". Mitigue isso: 1. Aplique a regra das 24 horas antes de compras discricionárias maiores que R$ 100. 2. Separe as despesas discricionárias em uma conta digital separada.'
    }
  ];

  const handleUnlockCourse = (courseId: string, price: number) => {
    if (points >= price && !unlockedCourses.includes(courseId)) {
      setPoints((prev) => prev - price);
      setUnlockedCourses((prev) => [...prev, courseId]);
    }
  };

  const triggerCompleteMissionLocal = (id: string, missionPoints: number) => {
    onCompleteMission(id, missionPoints);
    setPoints((prev) => prev + missionPoints);
  };

  // Compute Maturity Level based on Completed Quests:
  // Bronze: Created goal, <= 1 solved task
  // Prata: completed >=2
  // Ouro: completed >= 3
  const completedCount = missions.filter((m) => m.completed).length;
  let maturityLevel = 'Bronze';
  let levelColor = 'text-brand-terracotta border-brand-terracotta bg-brand-terracotta/10';

  if (completedCount >= 3) {
    maturityLevel = 'Ouro';
    levelColor = 'text-brand-amber border-brand-amber bg-brand-amber/10 animate-pulse';
  } else if (completedCount >= 2) {
    maturityLevel = 'Prata';
    levelColor = 'text-[#7e8590] border-[#7e8590] bg-[#7e8590]/10';
  }

  return (
    <div id="gamification-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Trilhas de Evolução</span>
          <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Maturidade Gamificada</h2>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-brand-deep/40 dark:text-brand-sand/55 block font-mono">SALDO DE PONTOS</span>
          <span className="font-poppins font-bold text-lg text-brand-amber block font-mono">
            ⭐ {points} pts
          </span>
        </div>
      </div>

      {/* ROADMAP JOURNEY MAP (ESTILO JORNADA JOGO) */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-4">
        <div className="flex justify-between items-center pb-2.5 border-b border-brand-sand/30 dark:border-brand-sand/5">
          <span className="text-[10px] font-mono font-bold text-brand-deep/60 dark:text-brand-sand/50">SEU ESTÁGIO DE MATURIDADE</span>
          <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 border rounded-full ${levelColor}`}>
            LEVEL: {maturityLevel}
          </span>
        </div>

        {/* Dynamic Horizontal road lines representing pins */}
        <div className="relative pt-4 pb-2">
          {/* Connecting line */}
          <div className="absolute top-8 left-6 right-6 h-1.5 bg-brand-deep/5 dark:bg-brand-sand/5 rounded-full z-0" />
          <div className="absolute top-8 left-6 right-6 h-1.5 bg-brand-moss rounded-full z-0" style={{ width: completedCount >= 3 ? '100%' : completedCount >= 2 ? '66%' : '33%' }} />

          <div className="grid grid-cols-4 gap-1 relative z-10">
            {[
              { level: 'Bronze', label: 'Início', reached: true },
              { level: 'Prata', label: '5 Práticas', reached: completedCount >= 2 },
              { level: 'Ouro', label: '60D Ativo', reached: completedCount >= 3 },
              { level: 'Diamante', label: 'Automático', reached: false }
            ].map((st, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border font-mono font-bold text-xs ${
                  st.reached 
                    ? 'bg-brand-moss border-brand-moss text-white shadow' 
                    : 'bg-white dark:bg-[#14242d] border-brand-deep/10 text-brand-deep/40'
                }`}>
                  {st.reached ? <Check className="w-4.5 h-4.5" /> : idx + 1}
                </div>
                <span className="text-[9px] font-sans font-bold text-brand-deep mt-1.5 dark:text-brand-sand">{st.level}</span>
                <span className="text-[8px] font-mono text-brand-deep/40 dark:text-brand-sand/50">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* QUIET WEEKLY MISSIONS LIST */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs font-poppins font-bold text-brand-deep dark:text-brand-sand">
          <span>Missões Ativas da Semana</span>
          <div className="flex items-center space-x-1.5 text-[10px] font-mono text-brand-moss">
            <Shield className="w-3.5 h-3.5 text-brand-moss" />
            <span>Sistema Anti-fraude Ativado</span>
          </div>
        </div>

        <div className="space-y-3">
          {missions.map((m) => (
            <div
              key={m.id}
              className={`bg-white dark:bg-[#14242d] border rounded-2xl p-4 flex flex-col space-y-3 shadow-sm ${
                m.completed ? 'border-brand-moss/30 bg-brand-moss/5' : 'border-brand-deep/5 dark:border-brand-sand/5'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-poppins font-bold text-xs text-brand-deep dark:text-brand-sand">{m.title}</h4>
                  <p className="text-[11px] text-brand-deep/70 dark:text-brand-sand/70 mt-0.5">{m.description}</p>
                </div>
                <span className="text-[10px] font-mono text-brand-amber font-bold bg-brand-amber/10 px-2 py-0.5 rounded-full flex-shrink-0">
                  + {m.points} pts
                </span>
              </div>

              {/* Progress and claim buttons */}
              <div className="flex justify-between items-center">
                <div className="flex-1 max-w-[200px] flex items-center space-x-2">
                  <div className="flex-1 bg-brand-deep/5 dark:bg-brand-sand/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 bg-brand-moss`}
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-brand-deep/60 dark:text-brand-sand/50">{m.progress}%</span>
                </div>

                {!m.completed ? (
                  <button
                    disabled={m.progress < 100}
                    onClick={() => triggerCompleteMissionLocal(m.id, m.points)}
                    id={`btn-complete-mission-${m.id}`}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 cursor-pointer transition-all ${
                      m.progress >= 100 
                        ? 'bg-brand-moss text-white hover:scale-105 shadow shadow-brand-moss/20' 
                        : 'bg-brand-deep/5 dark:bg-brand-sand/5 text-brand-deep/40 cursor-not-allowed'
                    }`}
                  >
                    Resgatar
                  </button>
                ) : (
                  <span className="text-xs text-brand-moss font-bold flex items-center space-x-1 font-mono">
                    <CheckCircle className="w-4.5 h-4.5" />
                    <span>Resgatado</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LOJA DE RECOMPENSAS / MINI CURSOS */}
      <div className="space-y-3">
        <h3 className="font-poppins font-semibold text-sm text-brand-deep dark:text-brand-sand flex items-center">
          <BookOpen className="w-4 h-4 mr-1.5 text-brand-moss" />
          Loja de Mini-Cursos Práticos
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {coursesList.map((course) => {
            const isUnlocked = unlockedCourses.includes(course.id);
            const canAfford = points >= course.price;

            return (
              <div
                key={course.id}
                className="bg-white dark:bg-[#14242d] border border-brand-deep/5 dark:border-brand-sand/5 p-4 rounded-2xl shadow-sm flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] font-mono font-bold bg-brand-moss/10 text-brand-moss px-2 py-0.5 rounded-full uppercase">
                      {course.badge}
                    </span>
                    {!isUnlocked && (
                      <span className="text-[10px] font-mono text-brand-amber font-bold">
                        ⭐ {course.price} pts
                      </span>
                    )}
                  </div>
                  <h4 className="font-poppins font-bold text-xs text-brand-deep dark:text-brand-sand leading-tight">
                    {course.title}
                  </h4>
                </div>

                {isUnlocked ? (
                  <button
                    onClick={() => setActiveCourse({ title: course.title, content: course.content })}
                    id={`btn-read-course-${course.id}`}
                    className="w-full bg-brand-sand dark:bg-brand-deep/30 hover:bg-brand-sand/70 text-brand-deep dark:text-brand-sand font-poppins font-medium py-2 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Acessar Conteúdo
                  </button>
                ) : (
                  <button
                    onClick={() => handleUnlockCourse(course.id, course.price)}
                    disabled={!canAfford}
                    id={`btn-unlock-course-${course.id}`}
                    className={`w-full font-poppins font-medium py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 cursor-pointer ${
                      canAfford 
                        ? 'bg-brand-moss text-white hover:scale-103 shadow-sm' 
                        : 'bg-brand-deep/5 dark:bg-brand-sand/5 text-brand-deep/40 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Desbloquear Curso</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* INTERNAL COURSE VIEWER MODAL */}
      <AnimatePresence>
        {activeCourse && (
          <div id="course-viewer-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white dark:bg-[#14242d] rounded-3xl p-6 shadow-2xl relative space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-brand-sand/30 dark:border-brand-sand/5">
                <span className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep dark:text-[#f5f0e6]">Fluxo Minicurso</span>
                <button
                  onClick={() => setActiveCourse(null)}
                  className="text-brand-deep/50 dark:text-brand-sand/50 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="font-poppins font-bold text-md text-brand-deep dark:text-brand-sand mt-2">
                {activeCourse.title}
              </h3>

              <div className="p-4 rounded-2xl bg-brand-sand/40 dark:bg-[#0d1a21] text-xs leading-relaxed text-brand-deep dark:text-brand-sand/90 font-sans max-h-[300px] overflow-y-auto">
                {activeCourse.content}
              </div>

              <div className="p-3 bg-brand-moss/10 text-xs text-brand-moss rounded-xl text-center">
                Você completou esta lição! Ganhe maturidade e busque novas moedas semanais.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

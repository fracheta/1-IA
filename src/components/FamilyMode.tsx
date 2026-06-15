import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Plus, Shield, Check, Heart, EyeOff, Award, Sparkles, TrendingUp } from 'lucide-react';
import { FamilyGroup } from '../types';

interface FamilyModeProps {
  onAddLog: (log: string) => void;
}

export default function FamilyMode({ onAddLog }: FamilyModeProps) {
  const [anonymous, setAnonymous] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Seed family details
  const [group, setGroup] = useState<FamilyGroup>({
    id: 'g-family-1',
    name: 'Nosso Lar @ Ana & João',
    members: [
      { id: 'm-1', name: 'Ana', avatar: '👩‍🦰', color: 'bg-brand-moss', shareAccount: true },
      { id: 'm-2', name: 'João', avatar: '👦', color: 'bg-brand-amber', shareAccount: true }
    ],
    sharedGoals: ['Viagem de Fim de Ano', 'Fundo de Móveis'],
    anonymousTracking: false
  });

  const handleToggleAnonymous = () => {
    setAnonymous(!anonymous);
    onAddLog(`Modo anônimo de metas coletivas foi ${!anonymous ? 'ativado' : 'desativado'} no grupo ${group.name}.`);
  };

  const handleSimulateJointDeposit = () => {
    setSuccessMsg("Puxando saldo atualizado do João via Open Finance...");
    setTimeout(() => {
      setSuccessMsg("Sucesso! R$ 1.200 adicionais integrados ao saldo consolidado.");
      setTimeout(() => setSuccessMsg(null), 3000);
    }, 1500);
  };

  return (
    <div id="family-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* Title */}
      <div>
        <span className="text-xs text-brand-deep/60 dark:text-brand-sand/60 font-mono">Consolidação Familiar</span>
        <h2 className="font-poppins font-bold text-lg text-brand-deep dark:text-brand-sand">Painel Familiar Coletivo</h2>
      </div>

      {/* JOINT GROUP CARD WITH OVERLAPPING AVATARS */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 shadow-sm border border-brand-deep/5 dark:border-brand-sand/5 space-y-4">
        <div className="flex justify-between items-center pb-2.5 border-b border-brand-sand/30 dark:border-brand-sand/5">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-brand-moss" />
            <h3 className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep/80 dark:text-brand-sand/80">{group.name}</h3>
          </div>
          <Heart className="w-4 h-4 text-brand-terracotta fill-brand-terracotta" />
        </div>

        {/* Member list and avatars overlap */}
        <div className="flex items-center justify-between">
          <div className="flex -space-x-2.5">
            {group.members.map((member) => (
              <div
                key={member.id}
                className={`w-9 h-9 rounded-full ${member.color} text-white flex items-center justify-center border-2 border-brand-sand dark:border-brand-deep text-sm`}
                title={member.name}
              >
                {member.avatar}
              </div>
            ))}
            <button className="w-9 h-9 rounded-full bg-brand-deep/5 dark:bg-brand-sand/5 border-2 border-dashed border-brand-deep/20 text-brand-deep dark:text-brand-sand/70 flex items-center justify-center text-xs hover:scale-105 active:scale-95 transition-all">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleSimulateJointDeposit}
            id="btn-sync-family"
            className="text-[10px] bg-brand-sand dark:bg-brand-deep/30 border border-brand-deep/10 text-brand-deep dark:text-brand-sand font-mono font-bold px-2.5 py-1.5 rounded-xl hover:bg-brand-sand/60 transition-all cursor-pointer"
          >
            Sincronizar Coletivo
          </button>
        </div>

        {successMsg && (
          <div className="p-3 bg-brand-moss/10 border border-brand-moss/20 text-xs text-brand-moss rounded-xl font-mono text-center">
            {successMsg}
          </div>
        )}
      </div>

      {/* ANONYMOUS MODE TOGGLE CARD */}
      <div className="bg-gradient-to-r from-brand-amber/15 to-transparent border-l-[3.5px] border-brand-amber p-4 rounded-r-2xl flex items-center justify-between">
        <div className="space-y-0.5">
          <h4 className="font-poppins font-semibold text-xs text-brand-amber flex items-center">
            <EyeOff className="w-4 h-4 mr-1" /> Meta Coletiva Anônima
          </h4>
          <p className="text-[10px] text-brand-deep/75 dark:text-brand-sand/75 max-w-[210px] sm:max-w-xs">
            {anonymous 
              ? 'Todos vêem o progresso e o saldo somado, mas faturas de compras individuais ficam ocultas.' 
              : 'Clique para ocultar as despesas detalhadas individuais dos membros do grupo.'}
          </p>
        </div>
        <input
          type="checkbox"
          checked={anonymous}
          onChange={handleToggleAnonymous}
          id="toggle-anonymous-mode"
          className="w-4 h-4 accent-brand-amber rounded cursor-pointer"
        />
      </div>

      {/* SHARED TRAVEL AND SAVINGS PROGRESS BLOCKS */}
      <div className="space-y-3.5">
        <h3 className="font-poppins font-semibold text-xs uppercase text-brand-deep/60 dark:text-brand-sand/55">Projetos em Parceria</h3>

        {/* Shared goal card */}
        <div className="bg-white dark:bg-[#14242d] rounded-2xl p-4 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-3.5">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] font-mono text-brand-deep/40 dark:text-brand-sand/50 block">META COMPARTILHADA</span>
              <h4 className="font-poppins font-bold text-xs text-brand-deep dark:text-brand-sand">🌴 Viagem das Férias em Floripa</h4>
            </div>
            <span className="text-[10px] font-mono font-bold text-brand-moss bg-brand-moss/10 px-2 py-0.5 rounded-full">
              64% Concluído
            </span>
          </div>

          <div className="w-full bg-brand-deep/5 dark:bg-brand-sand/5 h-2 rounded-full overflow-hidden">
            <div className="bg-brand-moss h-full" style={{ width: '64%' }} />
          </div>

          <div className="flex justify-between text-[11px] font-mono text-brand-deep/60 dark:text-brand-sand/60">
            <span>Poupado: R$ 3.200</span>
            <span>Alvo: R$ 5.000</span>
          </div>
        </div>

        {/* SHARED CASH FLOW PREDICTION VIEW (CONSOLIDADO) */}
        {!anonymous ? (
          <div className="bg-white dark:bg-[#14242d] rounded-2xl p-4 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-3">
            <span className="text-[10px] font-mono font-bold text-brand-deep/40 dark:text-brand-sand/50 block">ÚLTIMAS CONTRIBUIÇÕES</span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-brand-deep/70 dark:text-brand-sand/75 flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-moss flex items-center justify-center text-[7px] text-white">👩</span>
                  <span>Ana pagou o Supermercado do casal</span>
                </span>
                <span className="font-mono font-semibold text-brand-terracotta">- R$ 200,00</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-brand-deep/70 dark:text-brand-sand/75 flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-amber flex items-center justify-center text-[7px] text-white">👦</span>
                  <span>João pagou a conta de Luz conjunta</span>
                </span>
                <span className="font-mono font-semibold text-brand-terracotta">- R$ 130,00</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-brand-sand/20 dark:bg-brand-deep/10 border border-dashed border-brand-deep/15 rounded-2xl text-center space-y-1">
            <EyeOff className="w-5 h-5 text-brand-deep/40 dark:text-brand-sand/40 mx-auto" />
            <p className="text-xs text-brand-deep/60 dark:text-brand-sand/60">Saldos agregados ativados. Faturas individuais ocultas para privacidade.</p>
          </div>
        )}
      </div>
    </div>
  );
}

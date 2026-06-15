import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Shield, Key, Heart, RotateCcw, HelpCircle, Star, BadgeCheck, FileText, Moon, Sun } from 'lucide-react';

interface ProfileTabProps {
  userName: string;
  isPro: boolean;
  isDarkMode: boolean;
  onTogglePro: () => void;
  onToggleDarkMode: () => void;
  onResetData: () => void;
  logs: string[];
}

export default function ProfileTab({
  userName,
  isPro,
  isDarkMode,
  onTogglePro,
  onToggleDarkMode,
  onResetData,
  logs
}: ProfileTabProps) {
  const [resetting, setResetting] = useState(false);

  const confirmReset = () => {
    setResetting(true);
    setTimeout(() => {
      onResetData();
      setResetting(false);
    }, 1500);
  };

  return (
    <div id="profile-tab" className="space-y-6 pb-24 animate-fade-in">
      {/* USER RESUME CARD */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-moss/10 rounded-full blur-xl pointer-events-none" />
        
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-moss/10 flex items-center justify-center text-brand-moss font-poppins font-bold text-xl border border-brand-moss/20">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-poppins font-bold text-sm text-brand-deep dark:text-[#f3eee1]">{userName}</h3>
            <span className="text-[10px] font-mono text-brand-deep/50 dark:text-brand-sand/50 block mt-0.5">Membro desde Junho de 2026</span>
            <div className="mt-1.5 flex items-center">
              {isPro ? (
                <span className="text-[9px] font-mono font-bold text-brand-moss bg-brand-moss/10 border border-brand-moss/20 px-2 py-0.5 rounded-full flex items-center">
                  <BadgeCheck className="w-3.5 h-3.5 mr-1" /> PLANO FLUXO PRO
                </span>
              ) : (
                <span className="text-[9px] font-mono font-bold text-brand-deep/50 dark:text-brand-sand/50 bg-brand-sand dark:bg-brand-deep/30 px-2 py-0.5 rounded-full">
                  PLANO FLUXO LIVRE
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PLAN DETAILS SECTIONS & TOGGLES */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-4">
        <h4 className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep/60 dark:text-brand-sand/55">Assinatura & Privacidade</h4>

        <div className="flex items-center justify-between p-3 rounded-xl bg-brand-sand/30 dark:bg-brand-deep/15">
          <div>
            <span className="text-xs font-semibold block text-brand-deep dark:text-brand-sand">Ativar Modo Fluxo Pro</span>
            <span className="text-[10px] block text-brand-deep/50 dark:text-brand-sand/50">Habilita Open Finance e previsão de 90 dias</span>
          </div>
          <button
            onClick={onTogglePro}
            id="btn-toggle-pro-membership"
            className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
              isPro ? 'bg-brand-moss justify-end flex' : 'bg-brand-deep/20 dark:bg-brand-sand/20 justify-start flex'
            }`}
          >
            <div className="w-5 h-5 bg-white rounded-full shadow" />
          </button>
        </div>

        {/* Dark Mode toggle inline */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-brand-sand/30 dark:bg-brand-deep/15">
          <div>
            <span className="text-xs font-semibold block text-brand-deep dark:text-brand-sand">Modo Escuro</span>
            <span className="text-[10px] block text-brand-deep/50 dark:text-brand-sand/50">Tema confortável para a fadiga visual</span>
          </div>
          <button
            onClick={onToggleDarkMode}
            id="btn-toggle-dark-mode"
            className="p-2.5 rounded-xl bg-brand-sand dark:bg-[#1a303d] border border-brand-deep/5 dark:border-brand-sand/5 hover:scale-105 transition-all text-brand-deep dark:text-brand-sand cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-brand-amber" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl border border-brand-deep/5 dark:bg-[#0e1b22] space-y-1">
            <span className="font-semibold text-brand-deep dark:text-brand-sand">Termos de Privacidade</span>
            <p className="text-[10px] text-brand-deep/70 dark:text-brand-sand/70 leading-relaxed">
              Todos os seus planejamentos e insights rodam exclusivamente de forma local e offline em seu dispositivo pelo Plano Livre para total segurança.
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-brand-deep/5 dark:bg-[#0e1b22] space-y-1">
            <span className="font-semibold text-brand-deep dark:text-brand-sand">Open Finance Brasil</span>
            <p className="text-[10px] text-brand-deep/70 dark:text-brand-sand/70 leading-relaxed">
              Autorização e consentimento de dados bancários seguem os padrões criptografados do Banco Central do Brasil.
            </p>
          </div>
        </div>
      </div>

      {/* DETAILED ACTION LOGS / AUDIT RAIL */}
      <div className="bg-white dark:bg-[#14242d] rounded-2xl p-5 border border-brand-deep/5 dark:border-brand-sand/5 shadow-sm space-y-3">
        <div className="flex items-center space-x-1.5 pb-2 border-b border-brand-sand/30 dark:border-brand-sand/5">
          <FileText className="w-4 h-4 text-brand-moss" />
          <h4 className="font-poppins font-bold text-xs uppercase tracking-wider text-brand-deep/60 dark:text-brand-sand/55">Logs de Atividades do Motor de IA</h4>
        </div>

        <div className="bg-brand-sand/40 dark:bg-[#0c181f] p-3.5 rounded-xl border border-brand-deep/5 text-[10px] font-mono text-brand-deep/70 dark:text-brand-sand/70 max-h-[140px] overflow-y-auto space-y-1.5">
          {logs.map((log, idx) => (
            <div key={idx} className="flex space-x-2 leading-relaxed">
              <span className="text-brand-moss select-none">❯</span>
              <span>{log}</span>
            </div>
          ))}
          {logs.length === 0 && (
            <span className="italic block text-center py-2 text-brand-deep/40">Nenhuma movimentação auditada ainda hoje.</span>
          )}
        </div>
      </div>

      {/* DANGEROUS SYSTEM RESET BUTTON */}
      <div className="p-4 bg-brand-terracotta/10 border border-brand-terracotta/20 rounded-2xl flex items-center justify-between">
        <div>
          <span className="block text-xs font-semibold text-brand-terracotta">Apagar Dados Locais</span>
          <span className="text-[10px] block text-brand-terracotta/70 mt-0.5">Apaga todo o histórico local e recarrega os dados padrão descritos.</span>
        </div>
        <button
          onClick={confirmReset}
          disabled={resetting}
          id="btn-system-reset"
          className="p-2.5 bg-brand-terracotta text-white rounded-xl shadow-md hover:bg-brand-terracotta/90 transition-all font-semibold font-poppins text-xs flex items-center space-x-1 hover:scale-103 active:scale-97 cursor-pointer"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${resetting ? 'animate-spin' : ''}`} />
          <span>{resetting ? 'Limpando...' : 'Zerar Sandbox'}</span>
        </button>
      </div>
    </div>
  );
}

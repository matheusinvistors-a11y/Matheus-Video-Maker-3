import React, { useState } from 'react';
import {
  User,
  Sun,
  Moon,
  Clock,
  Calendar,
  Check,
  RotateCcw,
  Droplet,
  Cloud,
  Smartphone,
  Monitor,
  LogIn,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsView: React.FC = () => {
  const {
    settings,
    updateSettings,
    resetAllData,
    setWaterGoal,
    currentUser,
    isCloudSynced,
    signInWithGoogle,
    signOut,
  } = useApp();
  const [savedAlert, setSavedAlert] = useState(false);

  const handleChange = (field: keyof typeof settings, value: any) => {
    updateSettings({ [field]: value });
    if (field === 'waterGoalMl') {
      setWaterGoal(Number(value));
    }
    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 2000);
  };

  return (
    <div id="settings-view" className="max-w-2xl mx-auto space-y-6 pb-28 md:pb-16 animate-in fade-in duration-150">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Configurações
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-1">
          Personalize seus horários de trabalho, nome e preferências do Studio.
        </p>
      </div>

      {savedAlert && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold rounded-2xl flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Configurações salvas automaticamente!</span>
        </div>
      )}

      {/* Cloud & Multi-Device Card */}
      <div className="p-6 bg-gradient-to-br from-[#0E1626] to-[#0A101D] border border-blue-500/20 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Sincronização em Nuvem (Multi-Dispositivo)</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Tempo Real Ativo
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Seus vídeos, eventos e anotações sincronizam automaticamente entre PC, Celular e Tablet.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
          <div className="p-3 bg-[#080C14]/60 border border-slate-800/60 rounded-2xl flex items-center gap-3">
            <Monitor className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">Computador (PC)</p>
              <p className="text-[11px] text-emerald-400 font-medium">Sincronizado</p>
            </div>
          </div>
          <div className="p-3 bg-[#080C14]/60 border border-slate-800/60 rounded-2xl flex items-center gap-3">
            <Smartphone className="w-4 h-4 text-cyan-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">Celular & Mobile</p>
              <p className="text-[11px] text-emerald-400 font-medium">Sincronizado</p>
            </div>
          </div>
        </div>

        {/* Google Account Auth */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3">
              {currentUser.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt={currentUser.displayName || 'Usuário'}
                  className="w-8 h-8 rounded-full border border-blue-500/40 object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                  {currentUser.email?.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{currentUser.displayName || 'Usuário Conectado'}</p>
                <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold text-slate-300">Conta Google Studio (Opcional)</p>
              <p className="text-[11px] text-slate-500">Vincule sua conta para identificar seu perfil.</p>
            </div>
          )}

          {currentUser ? (
            <button
              id="btn-signout"
              onClick={signOut}
              className="px-3.5 py-2 bg-[#0A101D] hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Desconectar</span>
            </button>
          ) : (
            <button
              id="btn-signin-google"
              onClick={signInWithGoogle}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-md shadow-blue-600/20 transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Entrar com Google</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Settings Card */}
      <div className="p-6 bg-[#0E1626] border border-slate-800/80 rounded-3xl space-y-5 shadow-lg">
        {/* Nome do Videomaker */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-400" />
            <span>Seu Nome</span>
          </label>
          <input
            id="setting-input-name"
            type="text"
            value={settings.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Ex: Matheus"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Cargo / Função */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Função / Subtítulo
          </label>
          <input
            id="setting-input-role"
            type="text"
            value={settings.role}
            onChange={(e) => handleChange('role', e.target.value)}
            placeholder="Ex: Videomaker & Editor"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Tema Visual */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Tema Visual
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              id="setting-theme-dark"
              type="button"
              onClick={() => handleChange('theme', 'dark')}
              className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                settings.theme === 'dark'
                  ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-500/10'
                  : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4 text-blue-400" />
              <span>Studio Neon (Escuro)</span>
            </button>
            <button
              id="setting-theme-light"
              type="button"
              onClick={() => handleChange('theme', 'light')}
              className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                settings.theme === 'light'
                  ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-500/10'
                  : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Studio Light (Claro)</span>
            </button>
          </div>
        </div>

        {/* Mensagem de Boas-Vindas */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Mensagem do Topo
          </label>
          <input
            id="setting-input-greeting"
            type="text"
            value={settings.greetingMessage}
            onChange={(e) => handleChange('greetingMessage', e.target.value)}
            placeholder="Ex: Vamos produzir e editar com foco hoje?"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Horário de Trabalho */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>Horário de Atendimento / Trabalho</span>
          </label>
          <input
            id="setting-input-hours"
            type="text"
            value={settings.workHours}
            onChange={(e) => handleChange('workHours', e.target.value)}
            placeholder="Ex: 08:00 às 18:00"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Dias de Trabalho */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Dias de Trabalho</span>
          </label>
          <input
            id="setting-input-days"
            type="text"
            value={settings.workDays}
            onChange={(e) => handleChange('workDays', e.target.value)}
            placeholder="Ex: Segunda a sexta"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Meta Diária de Água */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <Droplet className="w-4 h-4 text-cyan-400" />
            <span>Meta Diária de Água (ml)</span>
          </label>
          <input
            id="setting-input-water-goal"
            type="number"
            min="500"
            max="10000"
            step="100"
            value={settings.waterGoalMl || 2000}
            onChange={(e) => handleChange('waterGoalMl', parseInt(e.target.value, 10) || 2000)}
            placeholder="2000"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <p className="text-[11px] text-slate-500">
            Recomendado para rotina de edição: 2000ml a 3000ml por dia.
          </p>
        </div>
      </div>

      {/* Danger / Reset zone */}
      <div className="p-5 bg-[#0E1626] border border-slate-800/80 rounded-3xl flex items-center justify-between gap-4 shadow-lg">
        <div>
          <p className="text-xs md:text-sm font-semibold text-white">Limpar todos os dados</p>
          <p className="text-xs text-slate-400">Zera vídeos, compromissos pessoais, histórico de água e ideias para começar do zero.</p>
        </div>
        <button
          id="btn-reset-data"
          onClick={() => {
            if (window.confirm('Tem certeza que deseja zerar todos os dados e começar com o sistema limpo?')) {
              resetAllData();
            }
          }}
          className="px-4 py-2.5 bg-[#0A101D] hover:bg-rose-500/10 border border-slate-800 hover:border-rose-500/40 text-slate-300 hover:text-rose-400 text-xs font-semibold rounded-xl flex items-center gap-2 transition-colors shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Zerar Tudo</span>
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { User, Sun, Moon, Clock, Calendar, Check, RotateCcw, Droplet } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, resetAllData, setWaterGoal } = useApp();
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
            placeholder="Ex: Videomaker"
            className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Tema */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Aparência (Tema)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              id="theme-btn-dark"
              type="button"
              onClick={() => handleChange('theme', 'dark')}
              className={`p-3.5 rounded-2xl border flex items-center justify-center gap-2.5 text-xs font-semibold transition-all ${
                settings.theme === 'dark'
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4 text-blue-300" />
              <span>Studio Neon (Escuro)</span>
            </button>

            <button
              id="theme-btn-light"
              type="button"
              onClick={() => handleChange('theme', 'light')}
              className={`p-3.5 rounded-2xl border flex items-center justify-center gap-2.5 text-xs font-semibold transition-all ${
                settings.theme === 'light'
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Modo Claro</span>
            </button>
          </div>
        </div>

        {/* Horário de Trabalho */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-400" />
            <span>Horário de Trabalho</span>
          </label>
          <input
            id="setting-input-hours"
            type="text"
            value={settings.workHours}
            onChange={(e) => handleChange('workHours', e.target.value)}
            placeholder="Ex: 08h às 14h"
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

import React, { useState } from 'react';
import { Droplet, Plus, RotateCcw, Check, Sparkles, GlassWater, Trash2, Edit2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WaterTracker: React.FC = () => {
  const { waterLog, addWater, removeWaterLog, resetWaterDay, setWaterGoal } = useApp();
  const [customMl, setCustomMl] = useState('');
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [newGoalInput, setNewGoalInput] = useState(String(waterLog.goalMl));
  const [showHistory, setShowHistory] = useState(false);

  const percentage = Math.min(100, Math.round((waterLog.currentMl / waterLog.goalMl) * 100));
  const isGoalReached = waterLog.currentMl >= waterLog.goalMl;

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(customMl, 10);
    if (!isNaN(val) && val > 0) {
      addWater(val);
      setCustomMl('');
    }
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(newGoalInput, 10);
    if (!isNaN(val) && val >= 500 && val <= 10000) {
      setWaterGoal(val);
      setIsEditingGoal(false);
    }
  };

  const getHydrationAdvice = () => {
    if (percentage >= 100) return 'Parabéns! Meta de hidratação do dia concluída. 🎉';
    if (percentage >= 70) return 'Quase lá! Mais um pouco e você atinge a meta.';
    if (percentage >= 40) return 'Bom ritmo! Lembre-se de tomar água entre gravações e edições.';
    return 'Hora de hidratar! Beba um copo de água para manter o foco.';
  };

  return (
    <div
      id="card-water-tracker"
      className="p-5 md:p-6 rounded-3xl bg-gradient-to-br from-[#081B2B] via-[#0B1726] to-[#0A131F] border border-cyan-500/30 shadow-xl space-y-5 relative overflow-hidden group"
    >
      {/* Glow background accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

      {/* Header */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/20">
            <Droplet className="w-5 h-5 fill-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base md:text-lg font-bold text-white tracking-tight">
                Hidratação do Videomaker
              </h3>
              {isGoalReached && (
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  Meta Atingida
                </span>
              )}
            </div>
            <p className="text-xs text-cyan-200/70">
              {getHydrationAdvice()}
            </p>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-toggle-water-history"
            onClick={() => setShowHistory(!showHistory)}
            className="text-xs text-cyan-300 hover:text-white px-2.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors"
          >
            {showHistory ? 'Ocultar Histórico' : 'Histórico'}
          </button>
          <button
            id="btn-reset-water-day"
            onClick={() => {
              if (window.confirm('Deseja zerar a contagem de água de hoje?')) {
                resetWaterDay();
              }
            }}
            title="Zerar água de hoje"
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress & Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center relative z-10">
        {/* Left: Numbers & Progress Bar */}
        <div className="sm:col-span-8 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {waterLog.currentMl}
              </span>
              <span className="text-sm font-medium text-slate-400">
                / {waterLog.goalMl} ml
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-cyan-400">{percentage}%</span>
              <button
                id="btn-edit-water-goal"
                onClick={() => {
                  setNewGoalInput(String(waterLog.goalMl));
                  setIsEditingGoal(!isEditingGoal);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-cyan-300 transition-colors"
                title="Editar meta diária"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Goal edit inline */}
          {isEditingGoal && (
            <form onSubmit={handleSaveGoal} className="flex items-center gap-2 p-2 bg-[#06101B] rounded-xl border border-cyan-500/30 animate-in fade-in">
              <label className="text-xs text-slate-300 whitespace-nowrap">Nova meta (ml):</label>
              <input
                type="number"
                min="500"
                max="10000"
                step="100"
                value={newGoalInput}
                onChange={(e) => setNewGoalInput(e.target.value)}
                className="w-24 px-2 py-1 bg-[#091728] border border-cyan-500/40 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
              >
                <Check className="w-3 h-3" />
                Salvar
              </button>
              <button
                type="button"
                onClick={() => setIsEditingGoal(false)}
                className="text-xs text-slate-400 hover:text-white px-2"
              >
                Cancelar
              </button>
            </form>
          )}

          {/* Progress Bar with glowing wave fill */}
          <div className="h-4 w-full bg-[#06101B] border border-cyan-500/20 rounded-full overflow-hidden p-0.5 relative">
            <div
              className={`h-full rounded-full transition-all duration-500 relative ${
                isGoalReached
                  ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-lg shadow-cyan-400/50'
                  : 'bg-gradient-to-r from-cyan-600 via-cyan-500 to-sky-400'
              }`}
              style={{ width: `${percentage}%` }}
            >
              {/* Inner shine */}
              <div className="absolute inset-0 bg-white/20 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Right: Visual Glass Badge */}
        <div className="sm:col-span-4 flex items-center justify-center sm:justify-end gap-3 bg-[#06101B]/60 p-3 rounded-2xl border border-cyan-500/10">
          <div className="relative flex items-center justify-center">
            <GlassWater className="w-8 h-8 text-cyan-400" />
            <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-cyan-600 text-white px-1.5 py-0.2 rounded-full">
              {Math.round(waterLog.currentMl / 250)} 🥛
            </span>
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-white">
              {Math.round(waterLog.currentMl / 250)} copos
            </p>
            <p className="text-[11px] text-slate-400">
              de 250ml tomados
            </p>
          </div>
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="space-y-2 relative z-10">
        <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5 text-cyan-400" />
          Registrar água rápida:
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {/* +200ml */}
          <button
            id="btn-add-water-200"
            onClick={() => addWater(200)}
            className="p-2.5 rounded-2xl bg-[#09182A] hover:bg-cyan-600/20 border border-cyan-500/20 hover:border-cyan-400/50 text-cyan-300 hover:text-white flex items-center justify-center gap-2 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <span>+200 ml</span>
            <span className="text-[10px] text-cyan-400/70">(Xícara)</span>
          </button>

          {/* +250ml */}
          <button
            id="btn-add-water-250"
            onClick={() => addWater(250)}
            className="p-2.5 rounded-2xl bg-gradient-to-r from-cyan-600/30 to-blue-600/30 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400/40 text-cyan-100 hover:text-white flex items-center justify-center gap-2 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <span>+250 ml</span>
            <span className="text-[10px] text-cyan-300 font-normal">(1 Copo)</span>
          </button>

          {/* +500ml */}
          <button
            id="btn-add-water-500"
            onClick={() => addWater(500)}
            className="p-2.5 rounded-2xl bg-[#09182A] hover:bg-cyan-600/20 border border-cyan-500/20 hover:border-cyan-400/50 text-cyan-300 hover:text-white flex items-center justify-center gap-2 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <span>+500 ml</span>
            <span className="text-[10px] text-cyan-400/70">(Garrafa)</span>
          </button>

          {/* +1000ml */}
          <button
            id="btn-add-water-1000"
            onClick={() => addWater(1000)}
            className="p-2.5 rounded-2xl bg-[#09182A] hover:bg-cyan-600/20 border border-cyan-500/20 hover:border-cyan-400/50 text-cyan-300 hover:text-white flex items-center justify-center gap-2 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <span>+1000 ml</span>
            <span className="text-[10px] text-cyan-400/70">(Garrafão)</span>
          </button>
        </div>

        {/* Custom amount form */}
        <form onSubmit={handleAddCustom} className="pt-1 flex items-center gap-2">
          <input
            id="input-custom-water"
            type="number"
            min="10"
            max="3000"
            step="50"
            placeholder="Outra quantidade (ex: 350)"
            value={customMl}
            onChange={(e) => setCustomMl(e.target.value)}
            className="flex-1 px-3.5 py-2 bg-[#06101B] border border-cyan-500/20 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            disabled={!customMl}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-xl shadow-md transition-all active:scale-95"
          >
            Adicionar
          </button>
        </form>
      </div>

      {/* History Dropdown */}
      {showHistory && (
        <div className="pt-3 border-t border-cyan-500/20 space-y-2 animate-in fade-in">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span>Registros de hoje ({waterLog.history.length})</span>
            {waterLog.lastLoggedAt && (
              <span className="text-[11px] text-slate-400">
                Último às {waterLog.lastLoggedAt}
              </span>
            )}
          </div>

          {waterLog.history.length === 0 ? (
            <p className="text-xs text-slate-400 py-2 text-center">
              Nenhum registro ainda hoje. Beba um copo de água!
            </p>
          ) : (
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {waterLog.history.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-3 py-1.5 bg-[#06101B] rounded-xl border border-cyan-500/10 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Droplet className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-white font-medium">+{item.amount} ml</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 text-[11px]">{item.time}</span>
                    <button
                      onClick={() => removeWaterLog(item.id)}
                      className="text-slate-500 hover:text-rose-400 transition-colors"
                      title="Excluir este registro"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

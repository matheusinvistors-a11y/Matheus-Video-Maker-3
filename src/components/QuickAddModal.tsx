import React from 'react';
import { X, Film, Calendar, Lightbulb, Droplet, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({ isOpen, onClose }) => {
  const { openAddVideoModal, openAddEventModal, openAddClassModal, setActiveTab, addWater } = useApp();

  if (!isOpen) return null;

  return (
    <div
      id="quick-add-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        id="quick-add-content"
        className="w-full max-w-sm bg-[#0E1626] border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="font-bold text-white text-base">Ação Rápida</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          <button
            id="quick-add-class"
            onClick={() => {
              onClose();
              openAddClassModal();
            }}
            className="w-full p-3.5 rounded-2xl bg-[#0A101D] hover:bg-[#121E36] border border-slate-800 hover:border-blue-500/50 flex items-center gap-3.5 text-left transition-all group cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Nova Turma / Aula</h4>
              <p className="text-xs text-slate-400">Cadastrar curso, instrutor e horário</p>
            </div>
          </button>

          <button
            id="quick-add-water"
            onClick={() => {
              addWater(250);
              onClose();
            }}
            className="w-full p-3.5 rounded-2xl bg-[#0A101D] hover:bg-[#091D2B] border border-slate-800 hover:border-cyan-500/50 flex items-center gap-3.5 text-left transition-all group cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
              <Droplet className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Beber Água (+250ml)</h4>
              <p className="text-xs text-slate-400">Registrar 1 copo de água agora</p>
            </div>
          </button>

          <button
            id="quick-add-video"
            onClick={() => {
              onClose();
              openAddVideoModal();
            }}
            className="w-full p-3.5 rounded-2xl bg-[#0A101D] hover:bg-[#121E36] border border-slate-800 hover:border-blue-500/50 flex items-center gap-3.5 text-left transition-all group cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Novo Vídeo</h4>
              <p className="text-xs text-slate-400">Título, data e status do vídeo</p>
            </div>
          </button>

          <button
            id="quick-add-event"
            onClick={() => {
              onClose();
              openAddEventModal();
            }}
            className="w-full p-3.5 rounded-2xl bg-[#0A101D] hover:bg-[#1E1133] border border-slate-800 hover:border-purple-500/50 flex items-center gap-3.5 text-left transition-all group cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Novo Compromisso / Data</h4>
              <p className="text-xs text-slate-400">Gravação, entrega ou data especial</p>
            </div>
          </button>

          <button
            id="quick-add-idea"
            onClick={() => {
              onClose();
              setActiveTab('ideias');
            }}
            className="w-full p-3.5 rounded-2xl bg-[#0A101D] hover:bg-[#261E0A] border border-slate-800 hover:border-amber-500/50 flex items-center gap-3.5 text-left transition-all group cursor-pointer"
          >
            <div className="p-2.5 rounded-xl bg-amber-600/20 text-amber-400 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Anotar Ideia</h4>
              <p className="text-xs text-slate-400">Capturar pensamento rápido</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

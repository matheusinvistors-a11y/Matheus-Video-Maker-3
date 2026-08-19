import React from 'react';
import { Home, Calendar, Film, Lightbulb, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

interface MobileNavProps {
  onOpenQuickAdd: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onOpenQuickAdd }) => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <div
      id="mobile-bottom-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B111E]/95 backdrop-blur-md border-t border-slate-800/80 px-3 py-2 flex items-center justify-around safe-area-bottom"
    >
      {/* Item 1: Início */}
      <button
        id="mobile-nav-inicio"
        onClick={() => setActiveTab('inicio')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
          activeTab === 'inicio' ? 'text-blue-500 font-semibold' : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[11px] mt-1">Início</span>
      </button>

      {/* Item 2: Calendário */}
      <button
        id="mobile-nav-calendario"
        onClick={() => setActiveTab('calendario')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
          activeTab === 'calendario' ? 'text-blue-500 font-semibold' : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <Calendar className="w-5 h-5" />
        <span className="text-[11px] mt-1">Calendário</span>
      </button>

      {/* Center Floating Action Button (+) */}
      <button
        id="mobile-nav-center-plus"
        onClick={onOpenQuickAdd}
        className="w-12 h-12 -mt-5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white flex items-center justify-center shadow-lg shadow-blue-600/50 border-2 border-[#080C14] active:scale-90 transition-transform"
        aria-label="Criar novo item"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Item 3: Vídeos */}
      <button
        id="mobile-nav-videos"
        onClick={() => setActiveTab('videos')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
          activeTab === 'videos' ? 'text-blue-500 font-semibold' : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <Film className="w-5 h-5" />
        <span className="text-[11px] mt-1">Vídeos</span>
      </button>

      {/* Item 4: Ideias */}
      <button
        id="mobile-nav-ideias"
        onClick={() => setActiveTab('ideias')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
          activeTab === 'ideias' ? 'text-blue-500 font-semibold' : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <Lightbulb className="w-5 h-5" />
        <span className="text-[11px] mt-1">Ideias</span>
      </button>
    </div>
  );
};

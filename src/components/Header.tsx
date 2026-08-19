import React, { useState, useRef, useEffect } from 'react';
import { Search, Plus, Bell, Film, Calendar, Lightbulb, Clock, X, Menu, ChevronDown, Droplet, Cloud, CloudCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const {
    searchQuery,
    setSearchQuery,
    openAddVideoModal,
    openAddEventModal,
    setActiveTab,
    events,
    waterLog,
    addWater,
    isCloudSynced,
  } = useApp();

  const [isNewMenuOpen, setIsNewMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const newMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const waterPct = Math.min(100, Math.round((waterLog.currentMl / waterLog.goalMl) * 100));

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (newMenuRef.current && !newMenuRef.current.contains(event.target as Node)) {
        setIsNewMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const todayStr = '2026-08-18';
  const todayEvents = events.filter(e => e.date === todayStr);

  return (
    <header
      id="app-header"
      className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 flex items-center justify-between gap-4 border-b border-[#121927] bg-[#080C14]/80 backdrop-blur-md sticky top-0 z-30"
    >
      {/* Left: Hamburger menu toggle */}
      <div className="flex items-center gap-3">
        <button
          id="toggle-menu-btn"
          onClick={onOpenMobileMenu}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#0E1626] transition-colors"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Brand (visible only on mobile) */}
        <div className="flex md:hidden items-center gap-2 cursor-pointer" onClick={() => setActiveTab('inicio')}>
          <div className="w-7 h-7 rounded-lg overflow-hidden bg-[#0A101D] border border-blue-500/30 flex items-center justify-center shrink-0">
            <img
              src="https://res.cloudinary.com/ddviowryg/image/upload/v1787059115/ChatGPT_Image_18_de_ago._de_2026_10_08_22_mtbpss.png"
              alt="MC Sistemas"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-extrabold text-sm text-white tracking-tight">MC SISTEMAS</span>
        </div>
      </div>

      {/* Right: Notifications, Search Bar & "+ Novo ▾" */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            id="header-notif-btn"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              if (!isNotifOpen) setIsNewMenuOpen(false);
            }}
            className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#0E1626] transition-colors"
            title="Notificações"
          >
            <Bell className="w-5 h-5" />
            {todayEvents.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 ring-2 ring-[#080C14]"></span>
            )}
          </button>

          {isNotifOpen && (
            <>
              {/* Mobile backdrop */}
              <div
                className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 sm:hidden"
                onClick={() => setIsNotifOpen(false)}
              />

              <div
                id="notif-dropdown"
                className="fixed sm:absolute top-16 sm:top-full right-3 sm:right-0 mt-0 sm:mt-2 w-[calc(100vw-1.5rem)] sm:w-80 max-w-sm bg-[#0E1626] border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in duration-150"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="font-bold text-sm text-white">Tarefas de Hoje</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400">
                    {todayEvents.length} tarefas
                  </span>
                </div>

                <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
                  {todayEvents.length === 0 ? (
                    <p className="text-xs text-slate-400 py-3 text-center">
                      Nenhum compromisso agendado para hoje.
                    </p>
                  ) : (
                    todayEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="p-2.5 rounded-xl bg-[#0A101D] border border-slate-800/80 flex items-start gap-2.5"
                      >
                        <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-white truncate">{evt.title}</p>
                          <p className="text-[11px] text-slate-400">{evt.time || 'Horário flexível'}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="pt-2 border-t border-slate-800 text-center">
                  <button
                    onClick={() => {
                      setIsNotifOpen(false);
                      setActiveTab('calendario');
                    }}
                    className="text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Ver calendário completo →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Cloud Sync Status */}
        <div
          id="header-cloud-sync-status"
          title={isCloudSynced ? 'Sincronizado com a nuvem (Tempo Real em todos os dispositivos)' : 'Conectando à nuvem...'}
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-slate-300">Nuvem Ativa</span>
        </div>

        {/* Quick Water Status Pill */}
        <button
          id="header-quick-water-btn"
          onClick={() => addWater(250)}
          title="Clique para registrar 1 copo de água (+250ml)"
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-all active:scale-95 cursor-pointer shadow-sm group"
        >
          <Droplet className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400 group-hover:scale-110 transition-transform" />
          <span>{waterLog.currentMl} / {waterLog.goalMl} ml</span>
          <span className="text-[10px] text-cyan-400/80 font-bold">({waterPct}%)</span>
        </button>

        {/* Search Bar */}
        <div className="relative hidden sm:block w-48 md:w-56">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Buscar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-7 py-2 bg-[#0E1626] border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* "+ Novo ▾" Dropdown Button */}
        <div className="relative" ref={newMenuRef}>
          <button
            id="header-add-new-btn"
            onClick={() => {
              setIsNewMenuOpen(!isNewMenuOpen);
              if (!isNewMenuOpen) setIsNotifOpen(false);
            }}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs md:text-sm font-semibold rounded-xl shadow-md shadow-blue-600/30 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Novo</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
          </button>

          {isNewMenuOpen && (
            <>
              {/* Mobile backdrop */}
              <div
                className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 sm:hidden"
                onClick={() => setIsNewMenuOpen(false)}
              />

              <div
                id="new-item-dropdown"
                className="fixed sm:absolute top-16 sm:top-full right-3 sm:right-0 mt-0 sm:mt-2 w-[calc(100vw-1.5rem)] sm:w-56 max-w-xs bg-[#0E1626] border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 space-y-1 animate-in fade-in duration-150"
              >
                <button
                  id="menu-opt-new-video"
                  onClick={() => {
                    setIsNewMenuOpen(false);
                    openAddVideoModal();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-blue-600/20 font-medium transition-colors"
                >
                  <Film className="w-4 h-4 text-blue-400" />
                  <span>Novo Vídeo</span>
                </button>

                <button
                  id="menu-opt-new-event"
                  onClick={() => {
                    setIsNewMenuOpen(false);
                    openAddEventModal();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-purple-600/20 font-medium transition-colors"
                >
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>Novo Compromisso</span>
                </button>

                <button
                  id="menu-opt-new-idea"
                  onClick={() => {
                    setIsNewMenuOpen(false);
                    setActiveTab('ideias');
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-amber-600/20 font-medium transition-colors"
                >
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Anotar Ideia</span>
                </button>

                <button
                  id="menu-opt-drink-water"
                  onClick={() => {
                    setIsNewMenuOpen(false);
                    addWater(250);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs text-slate-200 hover:text-white hover:bg-cyan-600/20 font-medium transition-colors border-t border-slate-800/80 pt-2"
                >
                  <Droplet className="w-4 h-4 text-cyan-400 fill-current" />
                  <span>Beber Água (+250ml)</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

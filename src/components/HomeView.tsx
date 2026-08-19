import React, { useState } from 'react';
import {
  Video as VideoIcon,
  Film,
  Scissors,
  CheckCircle2,
  Calendar as CalendarIcon,
  Clock,
  MoreVertical,
  Star,
  Plus,
  Edit,
  Trash2,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { Video, VideoStatus } from '../types';
import { WaterTracker } from './WaterTracker';

export const HomeView: React.FC = () => {
  const {
    videos,
    events,
    stats,
    settings,
    setActiveTab,
    advanceVideoStatus,
    setVideoStatus,
    deleteVideo,
    openAddVideoModal,
    searchQuery,
  } = useApp();

  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Bom dia';
    if (hour >= 12 && hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  // Filtered upcoming videos
  const filteredVideos = videos
    .filter((v) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        v.title.toLowerCase().includes(q) ||
        (v.client && v.client.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Today's events schedule
  const todayStr = '2026-08-18';
  const todayEvents = events.filter((e) => e.date === todayStr);

  // Commemorative events for the "Datas próximas" box
  const commemorativeEvents = events
    .filter((e) => e.type === 'comemorativa')
    .slice(0, 3);

  const getStatusButton = (video: Video) => {
    switch (video.status) {
      case 'a_fazer':
      case 'gravando':
        return {
          label: 'GRAVAR',
          className: 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30',
        };
      case 'editando':
        return {
          label: 'EDITAR',
          className: 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30',
        };
      case 'concluido':
        return {
          label: 'ENTREGAR',
          className: 'bg-[#784E0F] hover:bg-[#8F5E13] text-[#FDE68A] border border-[#B45309]/50 shadow-md',
        };
    }
  };

  const handleAdvanceStatus = (video: Video) => {
    advanceVideoStatus(video.id);
    if (video.status === 'editando') {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch {
        // confetti fallback
      }
    }
  };

  const formatShortDate = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}`;
    }
    return dateStr;
  };

  const formatMonthDay = (dateStr: string) => {
    if (!dateStr) return '';
    const [_, month, day] = dateStr.split('-');
    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
    const monthName = months[parseInt(month, 10) - 1] || 'AGO';
    return `${day} ${monthName}`;
  };

  return (
    <div id="home-view" className="space-y-6 pb-28 md:pb-16 max-w-[1400px] mx-auto animate-in fade-in duration-150">
      {/* Top Greeting Section */}
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>{getGreeting()}, {settings.name || 'Matheus'}!</span>
          <span>👋</span>
        </h1>
        <p className="text-sm text-slate-400">
          {settings.greetingMessage || 'Vamos produzir hoje?'}
        </p>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-3 gap-3 md:gap-5">
        {/* Card 1: Para gravar */}
        <div
          id="stat-card-gravar"
          onClick={() => setActiveTab('videos')}
          className="bg-gradient-to-br from-[#102347] via-[#0D1B36] to-[#0A1428] border border-blue-500/20 rounded-2xl p-3.5 md:p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-all group"
        >
          {/* Subtle watermark background icon */}
          <VideoIcon className="w-20 h-20 md:w-28 md:h-28 text-blue-500/5 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-105 transition-transform" />

          <div className="flex items-center gap-2.5 md:gap-3 mb-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 shrink-0">
              <VideoIcon className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-300 hidden sm:inline">
              Para gravar
            </span>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              {stats.toRecord}
            </div>
            <div className="text-[11px] md:text-xs text-slate-400 font-medium">
              <span className="sm:hidden">Gravar</span>
              <span className="hidden sm:inline">vídeos</span>
            </div>
          </div>
        </div>

        {/* Card 2: Para editar */}
        <div
          id="stat-card-editar"
          onClick={() => setActiveTab('videos')}
          className="bg-gradient-to-br from-[#271342] via-[#1E0D33] to-[#120720] border border-purple-500/20 rounded-2xl p-3.5 md:p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer hover:border-purple-500/40 transition-all group"
        >
          {/* Subtle watermark background icon */}
          <Scissors className="w-20 h-20 md:w-28 md:h-28 text-purple-500/5 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-105 transition-transform" />

          <div className="flex items-center gap-2.5 md:gap-3 mb-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30 shrink-0">
              <Scissors className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-300 hidden sm:inline">
              Para editar
            </span>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              {stats.toEdit}
            </div>
            <div className="text-[11px] md:text-xs text-slate-400 font-medium">
              <span className="sm:hidden">Editar</span>
              <span className="hidden sm:inline">vídeo</span>
            </div>
          </div>
        </div>

        {/* Card 3: Concluídos */}
        <div
          id="stat-card-concluidos"
          onClick={() => setActiveTab('videos')}
          className="bg-gradient-to-br from-[#0D2B20] via-[#0A2018] to-[#06140F] border border-emerald-500/20 rounded-2xl p-3.5 md:p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer hover:border-emerald-500/40 transition-all group"
        >
          {/* Subtle watermark background icon */}
          <CheckCircle2 className="w-20 h-20 md:w-28 md:h-28 text-emerald-500/5 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-105 transition-transform" />

          <div className="flex items-center gap-2.5 md:gap-3 mb-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30 shrink-0">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-300 hidden sm:inline">
              Concluídos
            </span>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              {stats.completed}
            </div>
            <div className="text-[11px] md:text-xs text-slate-400 font-medium">
              <span className="sm:hidden">Concluídos</span>
              <span className="hidden sm:inline">vídeos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Section: Próximos vídeos */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base md:text-lg font-bold text-white tracking-tight">
            Próximos vídeos
          </h2>
          <button
            id="btn-ver-todos-videos"
            onClick={() => setActiveTab('videos')}
            className="text-xs md:text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
          >
            Ver todos
          </button>
        </div>

        {/* Video items list */}
        <div className="space-y-2.5">
          {filteredVideos.length === 0 ? (
            <div className="p-6 md:p-8 rounded-2xl bg-[#0E1626]/60 border border-dashed border-slate-800 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-inner">
                <Film className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-white">Nenhum vídeo em andamento</p>
                <p className="text-xs text-slate-400">Cadastre seu primeiro projeto para começar a gerenciar sua produção.</p>
              </div>
              <button
                onClick={() => openAddVideoModal()}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-blue-600/30 active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar Primeiro Vídeo</span>
              </button>
            </div>
          ) : (
            filteredVideos.slice(0, 3).map((video) => {
              const btn = getStatusButton(video);
              const isMenuOpen = activeMenuId === video.id;

              return (
                <div
                  key={video.id}
                  id={`video-item-${video.id}`}
                  className="p-3 sm:p-4 rounded-2xl bg-[#0E1626]/90 border border-slate-800/80 hover:border-slate-700/80 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group shadow-md"
                >
                  {/* Left: Thumbnail & Title/Client */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-14 h-14 sm:w-16 sm:h-14 md:w-20 md:h-14 rounded-xl object-cover shrink-0 border border-slate-800"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm md:text-base font-semibold text-white truncate">
                        {video.title}
                      </h3>
                      <p className="text-xs text-slate-400 truncate">
                        {video.client || 'Geral'}
                      </p>
                    </div>
                  </div>

                  {/* Right: Date, Time, Status Button & Options */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/60">
                    {/* Date & Time */}
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5 text-slate-500" />
                        <span>{formatShortDate(video.date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span>{video.time || '10:00'}</span>
                      </div>
                    </div>

                    {/* Status Button Action */}
                    <button
                      id={`btn-action-${video.id}`}
                      onClick={() => handleAdvanceStatus(video)}
                      className={`px-4 py-1.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all active:scale-95 cursor-pointer ${btn.className}`}
                    >
                      {btn.label}
                    </button>

                    {/* 3 Dots Menu */}
                    <div className="relative">
                      <button
                        id={`btn-menu-${video.id}`}
                        onClick={() => setActiveMenuId(isMenuOpen ? null : video.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        title="Opções"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {isMenuOpen && (
                        <div
                          id={`dropdown-video-${video.id}`}
                          className="absolute right-0 top-full mt-1 w-40 bg-[#0E1626] border border-slate-800 rounded-xl shadow-2xl p-1 z-40 space-y-1 animate-in fade-in"
                        >
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              openAddVideoModal(video);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-slate-800 text-left"
                          >
                            <Edit className="w-3.5 h-3.5 text-blue-400" />
                            <span>Editar</span>
                          </button>
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              handleAdvanceStatus(video);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-slate-800 text-left"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                            <span>Avançar status</span>
                          </button>
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              deleteVideo(video.id);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/20 text-left"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Excluir</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Water Tracker Widget */}
      <WaterTracker />

      {/* Bottom Section: 2 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {/* Left Box: Calendário de hoje */}
        <div
          id="card-calendario-hoje"
          className="p-5 rounded-2xl bg-[#0E1626]/90 border border-slate-800/80 shadow-md space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white tracking-tight">
              Calendário de hoje
            </h3>
            <button
              onClick={() => setActiveTab('calendario')}
              className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver calendário
            </button>
          </div>

          <div className="space-y-3">
            {todayEvents.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">
                Nenhum compromisso para hoje.
              </p>
            ) : (
              todayEvents.map((evt, idx) => {
                // Color dots matching mockup: blue, purple, amber
                const dotColors = ['bg-blue-500', 'bg-purple-500', 'bg-amber-500', 'bg-emerald-500'];
                const dotColor = dotColors[idx % dotColors.length];

                return (
                  <div
                    key={evt.id}
                    className="flex items-center gap-3 text-xs md:text-sm"
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${dotColor} shrink-0`}></span>
                    <span className="text-slate-400 font-medium w-12 shrink-0">
                      {evt.time || '10:00'}
                    </span>
                    <span className="text-white font-medium truncate">
                      {evt.title}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Box: Datas próximas */}
        <div
          id="card-datas-proximas"
          className="p-5 rounded-2xl bg-[#0E1626]/90 border border-slate-800/80 shadow-md space-y-4 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Datas próximas
            </h3>

            <div className="space-y-3">
              {commemorativeEvents.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-xs md:text-sm"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-slate-400 font-semibold w-16 text-xs shrink-0">
                      {formatMonthDay(item.date)}
                    </span>
                    <span className="text-white font-medium">
                      {item.title}
                    </span>
                  </div>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('calendario')}
              className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver todas
            </button>
          </div>
        </div>
      </div>

      {/* Floating Action Button (+) for Desktop / Tablet */}
      <button
        id="fab-add-main"
        onClick={() => openAddVideoModal()}
        className="hidden md:flex w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full items-center justify-center shadow-2xl shadow-blue-600/50 fixed bottom-10 right-10 z-40 cursor-pointer hover:scale-105 active:scale-95 transition-all"
        title="Adicionar novo vídeo"
        aria-label="Adicionar novo vídeo"
      >
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
};

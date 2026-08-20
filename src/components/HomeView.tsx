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
  Instagram,
  Eye,
  Users,
  GraduationCap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { Video, VideoStatus, WeekDay } from '../types';
import { WaterTracker } from './WaterTracker';

export const HomeView: React.FC = () => {
  const {
    videos,
    events,
    classes,
    stats,
    settings,
    instagramData,
    setActiveTab,
    setVideoFilterTab,
    advanceVideoStatus,
    setVideoStatus,
    deleteVideo,
    openAddVideoModal,
    openAddClassModal,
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

  // Filtered upcoming active videos (delivered videos only appear in the dedicated Entregue tab)
  const filteredVideos = videos
    .filter((v) => {
      // Exclude delivered videos from "Próximos vídeos"
      if (v.status === 'entregue' || v.status === 'concluido') return false;
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        v.title.toLowerCase().includes(q) ||
        (v.client && v.client.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Today's events schedule (Simulating current reference date: Tuesday 2026-08-18)
  const todayStr = '2026-08-18';
  const todayEvents = events.filter((e) => e.date === todayStr);

  // Today's day of the week ('terca' for 2026-08-18)
  const todayWeekday: WeekDay = 'terca';
  const todayClasses = classes.filter((c) => c.dayOfWeek === todayWeekday);

  // Commemorative events for the "Datas próximas" box
  const commemorativeEvents = events
    .filter((e) => e.type === 'comemorativa')
    .slice(0, 3);

  const getStatusButton = (video: Video) => {
    switch (video.status) {
      case 'a_fazer':
      case 'gravando':
        return {
          label: 'GRAVANDO',
          className: 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30',
        };
      case 'editando':
        return {
          label: 'EDITANDO',
          className: 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30',
        };
      case 'concluido':
      case 'entregue':
      default:
        return {
          label: 'ENTREGUE',
          className: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/30',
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
        {/* Card 1: Gravando */}
        <div
          id="stat-card-gravar"
          onClick={() => {
            setVideoFilterTab('gravando');
            setActiveTab('videos');
          }}
          className="bg-gradient-to-br from-[#102347] via-[#0D1B36] to-[#0A1428] border border-blue-500/20 rounded-2xl p-3.5 md:p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-all group"
        >
          {/* Subtle watermark background icon */}
          <VideoIcon className="w-20 h-20 md:w-28 md:h-28 text-blue-500/5 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-105 transition-transform" />

          <div className="flex items-center gap-2.5 md:gap-3 mb-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 shrink-0">
              <VideoIcon className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-300 hidden sm:inline">
              Gravando
            </span>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              {stats.toRecord}
            </div>
            <div className="text-[11px] md:text-xs text-slate-400 font-medium">
              <span className="sm:hidden">Gravando</span>
              <span className="hidden sm:inline">vídeos</span>
            </div>
          </div>
        </div>

        {/* Card 2: Editando */}
        <div
          id="stat-card-editar"
          onClick={() => {
            setVideoFilterTab('editando');
            setActiveTab('videos');
          }}
          className="bg-gradient-to-br from-[#271342] via-[#1E0D33] to-[#120720] border border-purple-500/20 rounded-2xl p-3.5 md:p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer hover:border-purple-500/40 transition-all group"
        >
          {/* Subtle watermark background icon */}
          <Scissors className="w-20 h-20 md:w-28 md:h-28 text-purple-500/5 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-105 transition-transform" />

          <div className="flex items-center gap-2.5 md:gap-3 mb-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30 shrink-0">
              <Scissors className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-300 hidden sm:inline">
              Editando
            </span>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              {stats.toEdit}
            </div>
            <div className="text-[11px] md:text-xs text-slate-400 font-medium">
              <span className="sm:hidden">Editando</span>
              <span className="hidden sm:inline">vídeos</span>
            </div>
          </div>
        </div>

        {/* Card 3: Entregue */}
        <div
          id="stat-card-concluidos"
          onClick={() => {
            setVideoFilterTab('entregue');
            setActiveTab('videos');
          }}
          className="bg-gradient-to-br from-[#0D2B20] via-[#0A2018] to-[#06140F] border border-emerald-500/20 rounded-2xl p-3.5 md:p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer hover:border-emerald-500/40 transition-all group"
        >
          {/* Subtle watermark background icon */}
          <CheckCircle2 className="w-20 h-20 md:w-28 md:h-28 text-emerald-500/5 absolute -right-3 -bottom-3 pointer-events-none group-hover:scale-105 transition-transform" />

          <div className="flex items-center gap-2.5 md:gap-3 mb-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30 shrink-0">
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-300 hidden sm:inline">
              Entregue
            </span>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              {stats.completed}
            </div>
            <div className="text-[11px] md:text-xs text-slate-400 font-medium">
              <span className="sm:hidden">Entregue</span>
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
            onClick={() => {
              setVideoFilterTab('em_producao');
              setActiveTab('videos');
            }}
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

      {/* Instagram Quick Glance Card */}
      <div
        id="home-instagram-banner"
        onClick={() => setActiveTab('instagram')}
        className="p-4 rounded-2xl bg-gradient-to-r from-[#140E26] via-[#0E1626] to-[#0A101D] border border-purple-500/20 hover:border-purple-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer shadow-md group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20 shrink-0 group-hover:scale-105 transition-transform">
            <Instagram className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">Métricas do Instagram</h3>
              {instagramData.connected ? (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold">
                  @{instagramData.profile?.username}
                </span>
              ) : (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-semibold">
                  API Oficial Meta
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {instagramData.connected
                ? `Acompanhe alcance, visualizações e Reels do seu perfil.`
                : 'Conecte sua conta profissional para acompanhar seguidores, alcance e Reels.'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
          {instagramData.connected && (
            <div className="flex items-center gap-3 text-xs">
              <div className="text-right">
                <span className="text-[10px] text-slate-500 block">Seguidores</span>
                <span className="font-bold text-white">
                  {instagramData.metrics.followers.available && instagramData.metrics.followers.value !== null
                    ? new Intl.NumberFormat('pt-BR').format(instagramData.metrics.followers.value)
                    : 'Conectado'}
                </span>
              </div>
            </div>
          )}
          <span className="text-xs font-semibold text-blue-400 group-hover:text-blue-300 flex items-center gap-1">
            <span>{instagramData.connected ? 'Ver métricas' : 'Conectar'}</span>
            <span>→</span>
          </span>
        </div>
      </div>

      {/* Water Tracker Widget */}
      <WaterTracker />

      {/* Bottom Section: 3 Columns (Aulas de Hoje, Calendário de Hoje, Datas Próximas) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {/* Card 1: Aulas de Hoje */}
        <div
          id="card-aulas-hoje"
          className="p-5 rounded-2xl bg-[#0E1626]/90 border border-slate-800/80 shadow-md space-y-4 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm md:text-base font-bold text-white tracking-tight">
                  Aulas de hoje (Terça)
                </h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {todayClasses.length} turmas
              </span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {todayClasses.length === 0 ? (
                <p className="text-xs text-slate-400 py-2">
                  Nenhuma turma cadastrada para terça-feira.
                </p>
              ) : (
                todayClasses.map((cls) => {
                  const periodTag =
                    cls.period === 'manha' ? '🌅 Manhã' : cls.period === 'tarde' ? '☀️ Tarde' : '🌙 Noite';
                  return (
                    <div
                      key={cls.id}
                      onClick={() => setActiveTab('aulas')}
                      className="p-2.5 rounded-xl bg-[#0A101D] border border-slate-800 hover:border-blue-500/40 flex items-center justify-between gap-2 cursor-pointer transition-all"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {cls.courseName}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          Prof: <span className="text-slate-300 font-medium">{cls.instructor}</span>
                        </p>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                        {periodTag}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
            <button
              onClick={() => setActiveTab('aulas')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver grade completa →
            </button>
            <button
              onClick={() => openAddClassModal(undefined, 'terca')}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              + Turma
            </button>
          </div>
        </div>

        {/* Card 2: Calendário de hoje */}
        <div
          id="card-calendario-hoje"
          className="p-5 rounded-2xl bg-[#0E1626]/90 border border-slate-800/80 shadow-md space-y-4 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm md:text-base font-bold text-white tracking-tight">
                Agenda de hoje
              </h3>
              <button
                onClick={() => setActiveTab('calendario')}
                className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                Ver calendário
              </button>
            </div>

            <div className="space-y-2.5 max-h-48 overflow-y-auto">
              {todayEvents.length === 0 ? (
                <p className="text-xs text-slate-400 py-2">
                  Nenhum compromisso para hoje.
                </p>
              ) : (
                todayEvents.map((evt, idx) => {
                  const dotColors = ['bg-blue-500', 'bg-purple-500', 'bg-amber-500', 'bg-emerald-500'];
                  const dotColor = dotColors[idx % dotColors.length];

                  return (
                    <div
                      key={evt.id}
                      className="p-2.5 rounded-xl bg-[#0A101D] border border-slate-800 flex items-center gap-3 text-xs"
                    >
                      <span className={`w-2 h-2 rounded-full ${dotColor} shrink-0`}></span>
                      <span className="text-slate-400 font-semibold w-11 shrink-0">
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

          <div className="pt-2 border-t border-slate-800/60">
            <button
              onClick={() => setActiveTab('calendario')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Abrir calendário →
            </button>
          </div>
        </div>

        {/* Card 3: Datas próximas */}
        <div
          id="card-datas-proximas"
          className="p-5 rounded-2xl bg-[#0E1626]/90 border border-slate-800/80 shadow-md space-y-4 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm md:text-base font-bold text-white tracking-tight">
                Datas comemorativas
              </h3>
              <button
                onClick={() => setActiveTab('calendario')}
                className="text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors"
              >
                Ver todas
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {commemorativeEvents.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveTab('calendario')}
                  className="p-2.5 rounded-xl bg-[#0A101D] border border-slate-800 hover:border-amber-500/40 flex items-center justify-between text-xs cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-amber-400 font-bold w-12 text-xs shrink-0">
                      {formatMonthDay(item.date)}
                    </span>
                    <span className="text-white font-medium truncate">
                      {item.title}
                    </span>
                  </div>
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/60">
            <button
              onClick={() => setActiveTab('calendario')}
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              Ver datas do mês →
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

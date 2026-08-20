import React, { useState } from 'react';
import {
  Plus,
  ArrowRight,
  Edit,
  Trash2,
  Columns,
  List,
  Search,
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { Video, VideoStatus } from '../types';

export const VideosView: React.FC = () => {
  const {
    videos,
    openAddVideoModal,
    advanceVideoStatus,
    setVideoStatus,
    deleteVideo,
    searchQuery,
    videoFilterTab,
    setVideoFilterTab,
  } = useApp();

  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [localSearch, setLocalSearch] = useState('');

  const statuses: { id: VideoStatus; label: string; color: string }[] = [
    { id: 'gravando', label: 'Gravando', color: 'blue' },
    { id: 'editando', label: 'Editando', color: 'purple' },
    { id: 'entregue', label: 'Entregue', color: 'emerald' },
  ];

  const inProductionCount = videos.filter(
    (v) => v.status !== 'entregue' && v.status !== 'concluido'
  ).length;
  const gravandoCount = videos.filter(
    (v) => v.status === 'gravando' || v.status === 'a_fazer'
  ).length;
  const editandoCount = videos.filter((v) => v.status === 'editando').length;
  const entreguesCount = videos.filter(
    (v) => v.status === 'entregue' || v.status === 'concluido'
  ).length;

  const handleAdvance = (video: Video) => {
    advanceVideoStatus(video.id);
    if (video.status === 'editando') {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
        });
      } catch {
        // ignore
      }
    }
  };

  const getStatusBadge = (status: VideoStatus) => {
    switch (status) {
      case 'a_fazer':
      case 'gravando':
        return {
          label: 'GRAVANDO',
          className: 'bg-blue-600/20 text-blue-400 border border-blue-500/40',
        };
      case 'editando':
        return {
          label: 'EDITANDO',
          className: 'bg-purple-600/20 text-purple-400 border border-purple-500/40',
        };
      case 'concluido':
      case 'entregue':
      default:
        return {
          label: 'ENTREGUE',
          className: 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40',
        };
    }
  };

  const currentSearch = searchQuery || localSearch;

  // Search filtered videos for board and list
  const searchFilteredVideos = videos.filter((v) => {
    if (!currentSearch) return true;
    const q = currentSearch.toLowerCase();
    return (
      v.title.toLowerCase().includes(q) ||
      (v.client && v.client.toLowerCase().includes(q))
    );
  });

  // Filtered for List mode according to selected tab
  const filteredVideos = searchFilteredVideos.filter((v) => {
    const normalizedStatus =
      v.status === 'a_fazer'
        ? 'gravando'
        : v.status === 'concluido'
        ? 'entregue'
        : v.status;

    if (videoFilterTab === 'em_producao') {
      return normalizedStatus === 'gravando' || normalizedStatus === 'editando';
    }
    if (videoFilterTab === 'gravando') {
      return normalizedStatus === 'gravando';
    }
    if (videoFilterTab === 'editando') {
      return normalizedStatus === 'editando';
    }
    if (videoFilterTab === 'entregue') {
      return normalizedStatus === 'entregue';
    }
    return true; // 'all'
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}`;
    return dateStr;
  };

  return (
    <div id="videos-view" className="space-y-6 pb-28 md:pb-16 animate-in fade-in duration-150">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Vídeos & Produção
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Gerencie todas as etapas da gravação à entrega final.
          </p>
        </div>

        {/* View Mode & Add Video */}
        <div className="flex items-center gap-3">
          {/* Switch List / Board */}
          <div className="flex items-center bg-[#0E1626] border border-slate-800 rounded-xl p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Visualização em lista"
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">Lista</span>
            </button>
            <button
              onClick={() => setViewMode('board')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'board'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Visualização em colunas"
            >
              <Columns className="w-4 h-4" />
              <span className="hidden sm:inline">Kanban</span>
            </button>
          </div>

          <button
            id="btn-new-video-primary"
            onClick={() => openAddVideoModal()}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs md:text-sm font-semibold rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Vídeo</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Status Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            id="tab-filter-em-producao"
            onClick={() => setVideoFilterTab('em_producao')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-2 ${
              videoFilterTab === 'em_producao'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-[#0E1626] border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>Em Produção</span>
            <span className="text-[11px] opacity-70">({inProductionCount})</span>
          </button>

          <button
            id="tab-filter-gravando"
            onClick={() => setVideoFilterTab('gravando')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-2 ${
              videoFilterTab === 'gravando'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-[#0E1626] border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>Gravando</span>
            <span className="text-[11px] opacity-70">({gravandoCount})</span>
          </button>

          <button
            id="tab-filter-editando"
            onClick={() => setVideoFilterTab('editando')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-2 ${
              videoFilterTab === 'editando'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-[#0E1626] border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span>Editando</span>
            <span className="text-[11px] opacity-70">({editandoCount})</span>
          </button>

          <button
            id="tab-filter-entregue"
            onClick={() => setVideoFilterTab('entregue')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-2 ${
              videoFilterTab === 'entregue'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 font-bold'
                : 'bg-[#0E1626] border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 hover:border-emerald-500/50'
            }`}
          >
            <span>✨ Entregues</span>
            <span className="text-[11px] opacity-70">({entreguesCount})</span>
          </button>

          <button
            id="tab-filter-all"
            onClick={() => setVideoFilterTab('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
              videoFilterTab === 'all'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-[#0E1626] border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Todos ({videos.length})
          </button>
        </div>

        {/* Local Search input */}
        <div className="relative w-full sm:w-60">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filtrar vídeos..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#0E1626] border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* View Content: List vs Board */}
      {viewMode === 'list' ? (
        /* List Mode */
        <div className="space-y-3">
          {filteredVideos.length === 0 ? (
            <div className="p-12 text-center space-y-3 bg-[#0E1626] border border-slate-800 rounded-2xl">
              <p className="text-sm text-slate-400">Nenhum vídeo encontrado nesta categoria.</p>
              <button
                onClick={() => openAddVideoModal()}
                className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl"
              >
                + Adicionar vídeo
              </button>
            </div>
          ) : (
            filteredVideos.map((video) => {
              const badge = getStatusBadge(video.status);

              return (
                <div
                  key={video.id}
                  id={`video-item-${video.id}`}
                  className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md group"
                >
                  {/* Left: Thumbnail & Info */}
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-16 h-14 md:w-20 md:h-14 rounded-xl object-cover shrink-0 border border-slate-800"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm md:text-base font-semibold text-white truncate">
                          {video.title}
                        </h3>
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border shrink-0 ${
                          video.contentType === 'carousel'
                            ? 'bg-pink-600/20 text-pink-300 border-pink-500/30'
                            : 'bg-blue-600/20 text-blue-300 border-blue-500/30'
                        }`}>
                          {video.contentType === 'carousel' ? 'Carrossel' : 'Vídeo'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
                        <span>{video.client || 'Geral'}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="w-3 h-3 text-slate-500" />
                          <span>{formatDate(video.date)}</span>
                        </div>
                        {video.time && (
                          <>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-500" />
                              <span>{video.time}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Status badge & Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    {/* Status change step pills */}
                    <div className="hidden lg:flex items-center bg-[#0A101D] p-1 rounded-xl border border-slate-800">
                      {statuses.map((st) => {
                        const isCurrent = video.status === st.id;
                        return (
                          <button
                            key={st.id}
                            onClick={() => setVideoStatus(video.id, st.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                              isCurrent
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Status Badge */}
                    <button
                      onClick={() => handleAdvance(video)}
                      title="Clique para avançar etapa"
                      className={`px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all active:scale-95 ${badge.className}`}
                    >
                      {badge.label}
                    </button>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openAddVideoModal(video)}
                        className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteVideo(video.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Board / Kanban Mode */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {statuses.map((st) => {
            const colVideos = searchFilteredVideos.filter((v) => {
              const norm = v.status === 'a_fazer' ? 'gravando' : v.status === 'concluido' ? 'entregue' : v.status;
              return norm === st.id;
            });

            return (
              <div
                key={st.id}
                className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800 space-y-3 flex flex-col min-h-[450px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="font-bold text-sm text-white">{st.label}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {colVideos.length}
                  </span>
                </div>

                {/* Cards List */}
                <div className="flex-1 space-y-3 overflow-y-auto">
                  {colVideos.length === 0 ? (
                    <div className="py-12 text-center text-slate-500 text-xs">
                      Nenhum vídeo nesta etapa
                    </div>
                  ) : (
                    colVideos.map((video) => (
                      <div
                        key={video.id}
                        className="p-3.5 rounded-xl bg-[#0A101D] border border-slate-800 hover:border-slate-700 transition-all space-y-3 shadow-sm group"
                      >
                        {/* Thumbnail & Title */}
                        <div className="flex items-start gap-3">
                          <img
                            src={video.thumbnailUrl}
                            alt={video.title}
                            className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-800"
                          />
                          <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-xs text-white leading-snug truncate">
                              {video.title}
                            </h4>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide border ${
                                video.contentType === 'carousel'
                                  ? 'bg-pink-600/20 text-pink-300 border-pink-500/30'
                                  : 'bg-blue-600/20 text-blue-300 border-blue-500/30'
                              }`}>
                                {video.contentType === 'carousel' ? 'Carrossel' : 'Vídeo'}
                              </span>
                              {video.client && (
                                <span className="text-[11px] text-slate-400 truncate">
                                  • {video.client}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Date & Advance */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                          <span>{formatDate(video.date)}</span>
                          <button
                            onClick={() => handleAdvance(video)}
                            className="font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider text-[10px]"
                          >
                            <span>Avançar</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Column quick add */}
                <button
                  onClick={() => openAddVideoModal({
                    id: '',
                    title: '',
                    date: new Date().toISOString().split('T')[0],
                    status: st.id,
                    createdAt: new Date().toISOString()
                  })}
                  className="w-full py-2 rounded-xl border border-dashed border-slate-800 hover:border-blue-500/50 hover:bg-blue-600/10 text-slate-400 hover:text-blue-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Adicionar</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

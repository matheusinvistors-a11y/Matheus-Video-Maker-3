import React, { useState, useEffect } from 'react';
import { X, Film, Calendar, Clock, Tag, Image as ImageIcon, Check, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VideoStatus } from '../types';

export const VideoModal: React.FC = () => {
  const { isAddVideoOpen, closeAddVideoModal, editingVideo, addVideo, updateVideo } = useApp();

  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [date, setDate] = useState('2026-08-18');
  const [time, setTime] = useState('10:00');
  const [status, setStatus] = useState<VideoStatus>('gravando');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [contentType, setContentType] = useState<'video' | 'carousel' | 'reels' | 'story'>('video');

  useEffect(() => {
    if (editingVideo) {
      setTitle(editingVideo.title || '');
      setClient(editingVideo.client || '');
      setDate(editingVideo.date || '2026-08-18');
      setTime(editingVideo.time || '10:00');
      const st = editingVideo.status === 'a_fazer' ? 'gravando' : editingVideo.status === 'concluido' ? 'entregue' : (editingVideo.status || 'gravando');
      setStatus(st);
      setThumbnailUrl(editingVideo.thumbnailUrl || '');
      setNotes(editingVideo.notes || '');
      setContentType(editingVideo.contentType || 'video');
    } else {
      setTitle('');
      setClient('');
      setDate('2026-08-18');
      setTime('10:00');
      setStatus('gravando');
      setThumbnailUrl('');
      setNotes('');
      setContentType('video');
    }
  }, [editingVideo, isAddVideoOpen]);

  if (!isAddVideoOpen) return null;

  const sampleThumbnails = [
    { label: 'Informática', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&auto=format&fit=crop&q=80' },
    { label: 'Culinária', url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&auto=format&fit=crop&q=80' },
    { label: 'Saúde / Zen', url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&auto=format&fit=crop&q=80' },
    { label: 'Estúdio / Câmera', url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&auto=format&fit=crop&q=80' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingVideo && editingVideo.id) {
      updateVideo(editingVideo.id, {
        title: title.trim(),
        client: client.trim() || undefined,
        date,
        time: time.trim() || undefined,
        status,
        thumbnailUrl: thumbnailUrl || undefined,
        notes: notes.trim() || undefined,
        contentType,
      });
    } else {
      addVideo({
        title: title.trim(),
        client: client.trim() || undefined,
        date,
        time: time.trim() || undefined,
        status,
        thumbnailUrl: thumbnailUrl || sampleThumbnails[3].url,
        notes: notes.trim() || undefined,
        contentType,
      });
    }

    closeAddVideoModal();
  };

  return (
    <div
      id="video-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={closeAddVideoModal}
    >
      <div
        id="video-modal-card"
        className="w-full max-w-lg bg-[#0E1626] border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
              <Film className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-lg text-white">
              {editingVideo && editingVideo.id ? 'Editar Vídeo' : 'Novo Vídeo'}
            </h3>
          </div>
          <button
            onClick={closeAddVideoModal}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Nome do Vídeo */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Nome do Vídeo ou Post *
            </label>
            <input
              id="modal-video-title"
              type="text"
              required
              placeholder="Ex: Sala de Informática ou Carrossel Dicas"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              autoFocus
            />
          </div>

          {/* Tipo de Conteúdo */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-pink-400" />
              <span>Tipo de Conteúdo</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setContentType('video')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                  contentType === 'video'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-sm'
                    : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Vídeo / Reels</span>
              </button>
              <button
                type="button"
                onClick={() => setContentType('carousel')}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 ${
                  contentType === 'carousel'
                    ? 'bg-pink-600/20 border-pink-500 text-pink-300 shadow-sm'
                    : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Carrossel</span>
              </button>
            </div>
          </div>

          {/* Cliente / Projeto */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-blue-400" />
              <span>Cliente ou Categoria (Opcional)</span>
            </label>
            <input
              id="modal-video-client"
              type="text"
              placeholder="Ex: Instituto Mix, Studio Zen..."
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Data & Horário */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-purple-400" />
                <span>Data</span>
              </label>
              <input
                id="modal-video-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Horário</span>
              </label>
              <input
                id="modal-video-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Status Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Status do Vídeo
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'gravando', label: 'Gravando', color: 'hover:border-blue-500' },
                { id: 'editando', label: 'Editando', color: 'hover:border-purple-500' },
                { id: 'entregue', label: 'Entregue', color: 'hover:border-emerald-500' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatus(st.id as VideoStatus)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold transition-all border ${
                    status === st.id
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/30'
                      : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Thumbnail Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>Capa visual (Opcional)</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {sampleThumbnails.map((t, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setThumbnailUrl(t.url)}
                  className={`relative overflow-hidden h-14 rounded-xl border transition-all ${
                    thumbnailUrl === t.url
                      ? 'border-blue-500 ring-2 ring-blue-500'
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={t.url} alt={t.label} className="w-full h-full object-cover" />
                  {thumbnailUrl === t.url && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Notas / Observações */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Observações / Detalhes (Opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Levar microfone de lapela e lente 24-70mm..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none transition-colors"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={closeAddVideoModal}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-600/30 transition-all active:scale-95"
            >
              {editingVideo && editingVideo.id ? 'Salvar Alterações' : 'Criar Vídeo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

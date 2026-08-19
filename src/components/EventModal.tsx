import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Star, Video, Scissors, PackageCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventType } from '../types';

export const EventModal: React.FC = () => {
  const {
    isAddEventOpen,
    closeAddEventModal,
    editingEvent,
    selectedCalendarDate,
    addEvent,
    updateEvent,
  } = useApp();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-08-18');
  const [time, setTime] = useState('10:00');
  const [type, setType] = useState<EventType>('compromisso');
  const [isStarred, setIsStarred] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingEvent) {
      setTitle(editingEvent.title || '');
      setDate(editingEvent.date || selectedCalendarDate || '2026-08-18');
      setTime(editingEvent.time || '10:00');
      setType(editingEvent.type || 'compromisso');
      setIsStarred(!!editingEvent.isStarred);
      setNotes(editingEvent.notes || '');
    } else {
      setTitle('');
      setDate(selectedCalendarDate || '2026-08-18');
      setTime('10:00');
      setType('compromisso');
      setIsStarred(false);
      setNotes('');
    }
  }, [editingEvent, selectedCalendarDate, isAddEventOpen]);

  if (!isAddEventOpen) return null;

  const eventTypes: { id: EventType; label: string; icon: React.ElementType }[] = [
    { id: 'gravacao', label: 'Gravação', icon: Video },
    { id: 'edicao', label: 'Edição', icon: Scissors },
    { id: 'entrega', label: 'Entrega', icon: PackageCheck },
    { id: 'compromisso', label: 'Compromisso', icon: Calendar },
    { id: 'comemorativa', label: 'Data Especial', icon: Star },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingEvent && editingEvent.id) {
      updateEvent(editingEvent.id, {
        title: title.trim(),
        date,
        time: time.trim() || undefined,
        type,
        isStarred,
        notes: notes.trim() || undefined,
      });
    } else {
      addEvent({
        title: title.trim(),
        date,
        time: time.trim() || undefined,
        type,
        isStarred: type === 'comemorativa' ? true : isStarred,
        notes: notes.trim() || undefined,
      });
    }

    closeAddEventModal();
  };

  return (
    <div
      id="event-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={closeAddEventModal}
    >
      <div
        id="event-modal-card"
        className="w-full max-w-md bg-[#0E1626] border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-lg text-white">
              {editingEvent && editingEvent.id ? 'Editar Evento' : 'Novo Compromisso / Data'}
            </h3>
          </div>
          <button
            onClick={closeAddEventModal}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Título */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Título do Compromisso / Data *
            </label>
            <input
              id="modal-event-title"
              type="text"
              required
              placeholder="Ex: Gravação Instituto Mix ou Dia do Estudante"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
              autoFocus
            />
          </div>

          {/* Tipo de Evento */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Tipo de Evento
            </label>
            <div className="grid grid-cols-2 gap-2">
              {eventTypes.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setType(t.id)}
                    className={`p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-all border ${
                      type === t.id
                        ? 'bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/30'
                        : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Data & Horário */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-purple-400" />
                <span>Data *</span>
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Horário</span>
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          {/* Observações */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Detalhes / Lembrete (Opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Levar equipamentos, confirmar pauta..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none transition-colors"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={closeAddEventModal}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-purple-600/30 transition-all active:scale-95"
            >
              {editingEvent && editingEvent.id ? 'Salvar Alterações' : 'Salvar no Calendário'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

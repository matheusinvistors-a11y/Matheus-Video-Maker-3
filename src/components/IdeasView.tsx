import React, { useState } from 'react';
import { Lightbulb, Plus, Film, Trash2, Edit, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Idea } from '../types';

export const IdeasView: React.FC = () => {
  const {
    ideas,
    addIdea,
    updateIdea,
    deleteIdea,
    convertIdeaToVideo,
    searchQuery,
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    addIdea(inputText);
    setInputText('');
  };

  const handleStartEdit = (idea: Idea) => {
    setEditingId(idea.id);
    setEditText(idea.text);
  };

  const handleSaveEdit = (id: string) => {
    if (!editText.trim()) return;
    updateIdea(id, editText);
    setEditingId(null);
  };

  const filteredIdeas = ideas.filter((idea) => {
    if (!searchQuery) return true;
    return idea.text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const formatDate = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <div id="ideas-view" className="space-y-6 max-w-4xl mx-auto pb-28 md:pb-16 animate-in fade-in duration-150">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Banco de Ideias
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-1">
          "Vídeo mostrando a sala de informática" — anote ideias rápidas e transforme-as em vídeos com um clique.
        </p>
      </div>

      {/* Quick Input Bar */}
      <form
        id="idea-input-form"
        onSubmit={handleSubmit}
        className="p-2 md:p-3 bg-[#0E1626] border border-slate-800 rounded-2xl flex items-center gap-3 focus-within:border-amber-500/50 shadow-lg transition-colors"
      >
        <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
          <Lightbulb className="w-5 h-5" />
        </div>
        <input
          id="idea-input-text"
          type="text"
          placeholder='Escreva sua ideia de vídeo...'
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="flex-1 bg-transparent border-none text-sm md:text-base text-white placeholder-slate-500 focus:outline-none"
          autoFocus
        />
        <button
          id="btn-add-idea"
          type="submit"
          disabled={!inputText.trim()}
          className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs md:text-sm rounded-xl flex items-center gap-1.5 transition-all active:scale-95 shrink-0 shadow-md shadow-amber-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Anotar</span>
        </button>
      </form>

      {/* Ideas List */}
      <div className="space-y-3">
        {filteredIdeas.length === 0 ? (
          <div className="p-12 bg-[#0E1626] border border-slate-800 rounded-2xl text-center space-y-2">
            <p className="text-sm text-slate-400">
              Nenhuma ideia anotada ainda. Escreva acima o que vier na mente!
            </p>
          </div>
        ) : (
          filteredIdeas.map((idea) => {
            const isEditing = editingId === idea.id;

            return (
              <div
                key={idea.id}
                id={`idea-card-${idea.id}`}
                className="p-4 md:p-5 bg-[#0E1626] border border-slate-800/80 hover:border-slate-700 rounded-2xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-md"
              >
                {/* Text or Edit Mode */}
                <div className="flex-1 min-w-0">
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 bg-[#0A101D] px-3.5 py-2 border border-blue-500 rounded-xl text-sm text-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        onClick={() => handleSaveEdit(idea.id)}
                        className="p-2 bg-blue-600 rounded-xl text-white hover:bg-blue-500"
                        title="Salvar"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-base md:text-lg font-medium text-white leading-snug">
                        "{idea.text}"
                      </p>
                      <span className="text-xs text-slate-500 block">
                        Anotado em {formatDate(idea.createdAt)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                {!isEditing && (
                  <div className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    {/* Transform to video button */}
                    <button
                      id={`btn-transform-${idea.id}`}
                      onClick={() => convertIdeaToVideo(idea.id)}
                      className="px-3.5 py-2 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                      title="Criar vídeo a partir desta ideia"
                    >
                      <Film className="w-3.5 h-3.5" />
                      <span>Virar Vídeo 🎥</span>
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => handleStartEdit(idea)}
                      className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      title="Editar texto"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => deleteIdea(idea.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Excluir ideia"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { X, GraduationCap, User, Calendar, Clock, Sparkles, BookOpen, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CourseClass, WeekDay, ClassPeriod } from '../types';

export const ClassModal: React.FC = () => {
  const {
    isAddClassOpen,
    closeAddClassModal,
    editingClass,
    defaultDayForModal,
    defaultPeriodForModal,
    addClass,
    updateClass,
    deleteClass,
  } = useApp();

  const [courseName, setCourseName] = useState('');
  const [instructor, setInstructor] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState<WeekDay>('segunda');
  const [period, setPeriod] = useState<ClassPeriod>('manha');
  const [time, setTime] = useState('08:00 - 11:30');
  const [room, setRoom] = useState('');
  const [notes, setNotes] = useState('');

  // Suggestions for rapid selection
  const courseSuggestions = [
    'Barbearia',
    'Nail Designer',
    'Modelagem',
    'Informática',
    'Confeitaria',
    'Massagem',
    'Maquiagem',
    'Lash Designer',
    'Corte e Costura',
    'Cabeleireiro',
  ];

  const instructorSuggestions = [
    'Willian',
    'Fabiola',
    'Adriana',
    'Thiago',
    'Aldenice',
    'Auzeny',
    'Isabelle',
    'Tarcila',
    'Anny',
    'Silvio',
    'Rose',
    'Cristina',
    'Adailson',
  ];

  useEffect(() => {
    if (editingClass) {
      setCourseName(editingClass.courseName || '');
      setInstructor(editingClass.instructor || '');
      setDayOfWeek(editingClass.dayOfWeek || 'segunda');
      setPeriod(editingClass.period || 'manha');
      setTime(editingClass.time || (editingClass.period === 'manha' ? '08:00 - 11:30' : editingClass.period === 'tarde' ? '14:00 - 17:30' : '18:30 - 21:30'));
      setRoom(editingClass.room || '');
      setNotes(editingClass.notes || '');
    } else {
      setCourseName('');
      setInstructor('');
      const targetDay = defaultDayForModal || 'segunda';
      const targetPeriod = defaultPeriodForModal || 'manha';
      setDayOfWeek(targetDay);
      setPeriod(targetPeriod);
      setTime(targetPeriod === 'manha' ? '08:00 - 11:30' : targetPeriod === 'tarde' ? '14:00 - 17:30' : '18:30 - 21:30');
      setRoom('');
      setNotes('');
    }
  }, [editingClass, defaultDayForModal, defaultPeriodForModal, isAddClassOpen]);

  if (!isAddClassOpen) return null;

  const handlePeriodChange = (newPeriod: ClassPeriod) => {
    setPeriod(newPeriod);
    if (!editingClass) {
      if (newPeriod === 'manha') setTime('08:00 - 11:30');
      else if (newPeriod === 'tarde') setTime('14:00 - 17:30');
      else setTime('18:30 - 21:30');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName.trim() || !instructor.trim()) return;

    if (editingClass && editingClass.id) {
      updateClass(editingClass.id, {
        courseName: courseName.trim(),
        instructor: instructor.trim(),
        dayOfWeek,
        period,
        time: time.trim() || undefined,
        room: room.trim() || undefined,
        notes: notes.trim() || undefined,
      });
    } else {
      addClass({
        courseName: courseName.trim(),
        instructor: instructor.trim(),
        dayOfWeek,
        period,
        time: time.trim() || undefined,
        room: room.trim() || undefined,
        notes: notes.trim() || undefined,
      });
    }

    closeAddClassModal();
  };

  const handleDelete = () => {
    if (editingClass && editingClass.id) {
      if (window.confirm(`Deseja realmente remover a turma de ${editingClass.courseName} (${editingClass.instructor})?`)) {
        deleteClass(editingClass.id);
        closeAddClassModal();
      }
    }
  };

  const daysList: { id: WeekDay; label: string }[] = [
    { id: 'segunda', label: 'Segunda-feira' },
    { id: 'terca', label: 'Terça-feira' },
    { id: 'quarta', label: 'Quarta-feira' },
    { id: 'quinta', label: 'Quinta-feira' },
    { id: 'sexta', label: 'Sexta-feira' },
    { id: 'sabado', label: 'Sábado' },
    { id: 'domingo', label: 'Domingo' },
  ];

  return (
    <div
      id="class-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={closeAddClassModal}
    >
      <div
        id="class-modal-card"
        className="w-full max-w-lg bg-[#0E1626] border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg text-white">
                {editingClass ? 'Editar Turma / Aula' : 'Nova Turma / Aula'}
              </h3>
              <p className="text-xs text-slate-400">
                Grade de horários do Studio
              </p>
            </div>
          </div>
          <button
            onClick={closeAddClassModal}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Nome do Curso */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span>Curso / Disciplina *</span>
              <span className="text-[11px] text-blue-400 font-normal">Ex: Barbearia, Confeitaria</span>
            </label>
            <input
              id="modal-class-course"
              type="text"
              required
              placeholder="Ex: Barbearia, Nail Designer, Informática..."
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              autoFocus
            />

            {/* Sugestões rápidas de Cursos */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {courseSuggestions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCourseName(c)}
                  className={`text-[10px] px-2 py-0.5 rounded-lg border transition-colors ${
                    courseName === c
                      ? 'bg-blue-600/30 border-blue-500 text-blue-300 font-semibold'
                      : 'bg-[#060A12] border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Instrutor / Professor */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span>Instrutor(a) / Professor(a) *</span>
              </span>
            </label>
            <input
              id="modal-class-instructor"
              type="text"
              required
              placeholder="Ex: Willian, Fabiola, Thiago, Adriana..."
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />

            {/* Sugestões rápidas de Instrutores */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {instructorSuggestions.map((inst) => (
                <button
                  key={inst}
                  type="button"
                  onClick={() => setInstructor(inst)}
                  className={`text-[10px] px-2 py-0.5 rounded-lg border transition-colors ${
                    instructor === inst
                      ? 'bg-purple-600/30 border-purple-500 text-purple-300 font-semibold'
                      : 'bg-[#060A12] border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {inst}
                </button>
              ))}
            </div>
          </div>

          {/* Dia da Semana & Turno */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Dia da Semana *</span>
              </label>
              <select
                id="modal-class-day"
                value={dayOfWeek}
                onChange={(e) => setDayOfWeek(e.target.value as WeekDay)}
                className="w-full px-3 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                {daysList.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>Turno / Período *</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'manha', label: '🌅 Manhã' },
                  { id: 'tarde', label: '☀️ Tarde' },
                  { id: 'noite', label: '🌙 Noite' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePeriodChange(p.id as ClassPeriod)}
                    className={`py-2 px-1 text-[11px] rounded-xl font-semibold border transition-all text-center ${
                      period === p.id
                        ? 'bg-blue-600 border-blue-500 text-white shadow-sm'
                        : 'bg-[#0A101D] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Horário & Sala/Local */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Horário da Aula
              </label>
              <input
                type="text"
                placeholder="Ex: 08:00 - 11:30"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Sala / Ambiente (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: Sala 02, Laboratório, etc."
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Observações */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Observações / Materiais (Opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Turma avançada, trazer modelos, etc."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none transition-colors"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-3 flex items-center justify-between border-t border-slate-800">
            {editingClass ? (
              <button
                type="button"
                onClick={handleDelete}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Excluir Turma</span>
              </button>
            ) : (
              <div></div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeAddClassModal}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                id="btn-save-class"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-600/30 transition-all active:scale-95 flex items-center gap-1.5"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{editingClass ? 'Salvar Alterações' : 'Cadastrar Turma'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

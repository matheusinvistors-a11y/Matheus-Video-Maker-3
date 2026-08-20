import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Plus,
  Search,
  User,
  Clock,
  Calendar,
  Sparkles,
  Edit2,
  Trash2,
  RotateCcw,
  Sun,
  Sunrise,
  Moon,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CourseClass, WeekDay, ClassPeriod } from '../types';

export const ClassesView: React.FC = () => {
  const {
    classes,
    openAddClassModal,
    deleteClass,
    resetClassesToDefault,
  } = useApp();

  const [selectedDayFilter, setSelectedDayFilter] = useState<string>('all');
  const [selectedPeriodFilter, setSelectedPeriodFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const daysConfig: { id: WeekDay; label: string; short: string }[] = [
    { id: 'segunda', label: 'Segunda-feira', short: 'Seg' },
    { id: 'terca', label: 'Terça-feira', short: 'Ter' },
    { id: 'quarta', label: 'Quarta-feira', short: 'Qua' },
    { id: 'quinta', label: 'Quinta-feira', short: 'Qui' },
    { id: 'sexta', label: 'Sexta-feira', short: 'Sex' },
    { id: 'sabado', label: 'Sábado', short: 'Sáb' },
  ];

  const periodsConfig: { id: ClassPeriod; label: string; icon: React.ElementType; color: string; defaultTime: string }[] = [
    { id: 'manha', label: 'Manhã', icon: Sunrise, color: 'text-amber-400 bg-amber-500/10 border-amber-500/30', defaultTime: '08:00 - 11:30' },
    { id: 'tarde', label: 'Tarde', icon: Sun, color: 'text-orange-400 bg-orange-500/10 border-orange-500/30', defaultTime: '14:00 - 17:30' },
    { id: 'noite', label: 'Noite', icon: Moon, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30', defaultTime: '18:30 - 21:30' },
  ];

  // Current day of week for highlighting "Hoje"
  const currentDayIndex = new Date().getDay();
  const dayIndexMap: Record<number, WeekDay> = {
    1: 'segunda',
    2: 'terca',
    3: 'quarta',
    4: 'quinta',
    5: 'sexta',
    6: 'sabado',
    0: 'domingo',
  };
  const todayWeekDay = dayIndexMap[currentDayIndex];

  // Filtering
  const filteredClasses = useMemo(() => {
    return classes.filter((cls) => {
      const matchDay = selectedDayFilter === 'all' || cls.dayOfWeek === selectedDayFilter;
      const matchPeriod = selectedPeriodFilter === 'all' || cls.period === selectedPeriodFilter;
      const query = search.toLowerCase().trim();
      const matchSearch =
        !query ||
        cls.courseName.toLowerCase().includes(query) ||
        cls.instructor.toLowerCase().includes(query) ||
        (cls.notes && cls.notes.toLowerCase().includes(query)) ||
        (cls.room && cls.room.toLowerCase().includes(query));

      return matchDay && matchPeriod && matchSearch;
    });
  }, [classes, selectedDayFilter, selectedPeriodFilter, search]);

  // Statistics
  const totalClassesCount = classes.length;
  const uniqueInstructors = Array.from(new Set(classes.map((c) => c.instructor))).length;
  const uniqueCourses = Array.from(new Set(classes.map((c) => c.courseName))).length;
  const todayClassesCount = classes.filter((c) => c.dayOfWeek === todayWeekDay).length;

  const handleReset = () => {
    if (
      window.confirm(
        'Deseja restaurar a grade de turmas para o padrão inicial fornecido?'
      )
    ) {
      resetClassesToDefault();
    }
  };

  return (
    <div id="classes-view" className="space-y-6 pb-28 md:pb-16 animate-in fade-in duration-150">
      {/* Top Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">
              Grade de Aulas & Turmas
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-600/20 border border-blue-500/30 text-blue-400">
              {totalClassesCount} Turmas
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Horários semanais dos cursos, instrutores e turnos de atendimento
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReset}
            title="Restaurar grade padrão"
            className="px-3 py-2 bg-[#0E1626] hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restaurar Padrão</span>
          </button>

          <button
            id="btn-add-class"
            onClick={() => openAddClassModal()}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Turma</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
        <div className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800/80 shadow-md flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Total de Turmas
            </p>
            <p className="text-xl font-bold text-white leading-tight">{totalClassesCount}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800/80 shadow-md flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Instrutores
            </p>
            <p className="text-xl font-bold text-white leading-tight">{uniqueInstructors}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800/80 shadow-md flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Cursos Distintos
            </p>
            <p className="text-xl font-bold text-white leading-tight">{uniqueCourses}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800/80 shadow-md flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Turmas Hoje
            </p>
            <p className="text-xl font-bold text-white leading-tight">{todayClassesCount}</p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-[#0E1626] border border-slate-800/80 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por curso, professor (ex: Willian, Barbearia, Confeitaria)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Period Quick Filter */}
          <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto pb-1 md:pb-0">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Turno:</span>
            {[
              { id: 'all', label: 'Todos' },
              { id: 'manha', label: '🌅 Manhã' },
              { id: 'tarde', label: '☀️ Tarde' },
              { id: 'noite', label: '🌙 Noite' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPeriodFilter(p.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  selectedPeriodFilter === p.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-[#0A101D] border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-800/60">
          <span className="text-[11px] font-semibold text-slate-400 mr-1 shrink-0">Dia:</span>
          <button
            onClick={() => setSelectedDayFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              selectedDayFilter === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-sm'
                : 'bg-[#0A101D] border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Semana Completa
          </button>

          {daysConfig.map((d) => {
            const isToday = d.id === todayWeekDay;
            const countForDay = classes.filter((c) => c.dayOfWeek === d.id).length;
            const isSelected = selectedDayFilter === d.id;

            return (
              <button
                key={d.id}
                onClick={() => setSelectedDayFilter(d.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-[#0A101D] border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span>{d.label}</span>
                {isToday && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="Hoje"></span>
                )}
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {countForDay}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Week Days Schedule Grid */}
      <div className="space-y-6">
        {daysConfig
          .filter((d) => selectedDayFilter === 'all' || d.id === selectedDayFilter)
          .map((day) => {
            const dayClasses = filteredClasses.filter((c) => c.dayOfWeek === day.id);
            const isToday = day.id === todayWeekDay;

            return (
              <div
                key={day.id}
                id={`day-card-${day.id}`}
                className={`p-5 md:p-6 rounded-3xl bg-[#0E1626] border transition-all ${
                  isToday
                    ? 'border-blue-500/60 shadow-lg shadow-blue-500/10'
                    : 'border-slate-800/80'
                }`}
              >
                {/* Day Section Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-sm ${
                        isToday
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                          : 'bg-[#0A101D] border border-slate-800 text-slate-300'
                      }`}
                    >
                      {day.short}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-base md:text-lg text-white">
                          {day.label}
                        </h2>
                        {isToday && (
                          <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30">
                            Hoje
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">
                        {dayClasses.length === 1
                          ? '1 turma programada'
                          : `${dayClasses.length} turmas programadas`}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => openAddClassModal(undefined, day.id)}
                    className="px-3 py-1.5 bg-[#0A101D] hover:bg-[#15233D] border border-slate-800 hover:border-blue-500/40 text-blue-400 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Adicionar Turma</span>
                  </button>
                </div>

                {/* Periods Grid: Manhã, Tarde, Noite */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {periodsConfig
                    .filter(
                      (p) => selectedPeriodFilter === 'all' || p.id === selectedPeriodFilter
                    )
                    .map((period) => {
                      const PeriodIcon = period.icon;
                      const periodClasses = dayClasses.filter(
                        (c) => c.period === period.id
                      );

                      return (
                        <div
                          key={period.id}
                          className="p-4 rounded-2xl bg-[#0A101D] border border-slate-800/70 flex flex-col justify-between"
                        >
                          {/* Period Title */}
                          <div>
                            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-800/60">
                              <div className="flex items-center gap-2">
                                <span className={`p-1.5 rounded-lg ${period.color}`}>
                                  <PeriodIcon className="w-3.5 h-3.5" />
                                </span>
                                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-200">
                                  {period.label}
                                </h3>
                              </div>
                              <span className="text-[10px] text-slate-500 font-medium">
                                {period.defaultTime}
                              </span>
                            </div>

                            {/* Class Cards inside Period */}
                            <div className="space-y-2.5">
                              {periodClasses.length === 0 ? (
                                <div className="py-6 text-center space-y-2">
                                  <p className="text-xs text-slate-500">Sem turmas</p>
                                  <button
                                    onClick={() =>
                                      openAddClassModal(undefined, day.id, period.id)
                                    }
                                    className="text-[11px] font-semibold text-blue-400 hover:underline"
                                  >
                                    + Adicionar turma
                                  </button>
                                </div>
                              ) : (
                                periodClasses.map((cls) => (
                                  <div
                                    key={cls.id}
                                    className="p-3 rounded-xl bg-[#0E1626] border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between gap-2"
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <h4 className="font-bold text-xs md:text-sm text-white truncate">
                                          {cls.courseName}
                                        </h4>
                                        <div className="flex items-center gap-1.5 mt-1">
                                          <div className="w-4 h-4 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center text-[9px] font-bold">
                                            {cls.instructor[0]?.toUpperCase() || 'P'}
                                          </div>
                                          <span className="text-xs text-slate-300 font-medium truncate">
                                            {cls.instructor}
                                          </span>
                                        </div>
                                      </div>

                                      {/* Action Buttons */}
                                      <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 shrink-0">
                                        <button
                                          onClick={() => openAddClassModal(cls)}
                                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                                          title="Editar Turma"
                                        >
                                          <Edit2 className="w-3 h-3" />
                                        </button>
                                        <button
                                          onClick={() => {
                                            if (
                                              window.confirm(
                                                `Remover turma de ${cls.courseName} (${cls.instructor})?`
                                              )
                                            ) {
                                              deleteClass(cls.id);
                                            }
                                          }}
                                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                                          title="Excluir Turma"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </div>

                                    {/* Footer details: Time & Room */}
                                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/40">
                                      <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3 text-slate-500" />
                                        <span>{cls.time || period.defaultTime}</span>
                                      </span>
                                      {cls.room && (
                                        <span className="text-slate-400 truncate max-w-[100px]">
                                          📍 {cls.room}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>

                          {/* Quick Bottom Add inside Period */}
                          {periodClasses.length > 0 && (
                            <button
                              onClick={() =>
                                openAddClassModal(undefined, day.id, period.id)
                              }
                              className="w-full mt-3 py-1.5 bg-[#060A12] hover:bg-[#0E1626] border border-slate-800/80 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Adicionar outra</span>
                            </button>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

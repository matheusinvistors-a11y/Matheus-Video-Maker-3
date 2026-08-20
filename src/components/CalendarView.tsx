import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Star,
  Trash2,
  Calendar as CalendarIcon,
  Sparkles,
  Clock,
  GraduationCap,
  RotateCcw,
  Sun,
  Sunrise,
  Moon,
  Edit2,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventType, WeekDay } from '../types';

export const CalendarView: React.FC = () => {
  const {
    events,
    classes,
    openAddEventModal,
    openAddClassModal,
    deleteEvent,
    toggleStarEvent,
    resetEventsToDefault,
  } = useApp();

  // Current viewed month state: default to August 2026
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // 7 is August (0-indexed)
  const [selectedDay, setSelectedDay] = useState<string>('2026-08-18');
  const [filterType, setFilterType] = useState<string>('all');
  const [activeSideTab, setActiveSideTab] = useState<'events' | 'classes' | 'comms'>('events');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleGoToday = () => {
    setCurrentDate(new Date(2026, 7, 1));
    setSelectedDay('2026-08-18');
  };

  // Calendar calculations
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthTotalDays = new Date(year, month, 0).getDate();

  // Generate grid days
  const calendarCells: {
    dayNum: number;
    fullDate: string;
    isCurrentMonth: boolean;
  }[] = [];

  // Previous month fill
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const day = prevMonthTotalDays - i;
    const prevM = month === 0 ? 11 : month - 1;
    const prevY = month === 0 ? year - 1 : year;
    const padM = String(prevM + 1).padStart(2, '0');
    const padD = String(day).padStart(2, '0');
    calendarCells.push({
      dayNum: day,
      fullDate: `${prevY}-${padM}-${padD}`,
      isCurrentMonth: false,
    });
  }

  // Current month days
  for (let d = 1; d <= totalDaysInMonth; d++) {
    const padM = String(month + 1).padStart(2, '0');
    const padD = String(d).padStart(2, '0');
    calendarCells.push({
      dayNum: d,
      fullDate: `${year}-${padM}-${padD}`,
      isCurrentMonth: true,
    });
  }

  // Next month fill to complete 35 or 42 grid cells
  const remainingCells = 35 - calendarCells.length;
  const targetTotal = remainingCells < 0 ? 42 : 35;
  const nextMonthFill = targetTotal - calendarCells.length;
  for (let n = 1; n <= nextMonthFill; n++) {
    const nextM = month === 11 ? 0 : month + 1;
    const nextY = month === 11 ? year + 1 : year;
    const padM = String(nextM + 1).padStart(2, '0');
    const padD = String(n).padStart(2, '0');
    calendarCells.push({
      dayNum: n,
      fullDate: `${nextY}-${padM}-${padD}`,
      isCurrentMonth: false,
    });
  }

  // Helper to map date to dayOfWeek
  const getWeekdayFromDate = (dateStr: string): WeekDay => {
    const parts = dateStr.split('-').map(Number);
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    const dayIdx = dateObj.getDay();
    const map: Record<number, WeekDay> = {
      0: 'domingo',
      1: 'segunda',
      2: 'terca',
      3: 'quarta',
      4: 'quinta',
      5: 'sexta',
      6: 'sabado',
    };
    return map[dayIdx] || 'segunda';
  };

  const selectedWeekday = getWeekdayFromDate(selectedDay);
  const selectedWeekdayLabel: Record<WeekDay, string> = {
    segunda: 'Segunda-feira',
    terca: 'Terça-feira',
    quarta: 'Quarta-feira',
    quinta: 'Quinta-feira',
    sexta: 'Sexta-feira',
    sabado: 'Sábado',
    domingo: 'Domingo',
  };

  // Classes for the selected day
  const selectedDayClasses = classes.filter((c) => c.dayOfWeek === selectedWeekday);

  // Filter events
  const filteredEvents = events.filter((e) => {
    if (filterType === 'all') return true;
    return e.type === filterType;
  });

  const selectedDayEvents = events.filter((e) => e.date === selectedDay);

  // Commemorative dates list for the month
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  const monthCommemorative = events.filter(
    (e) => e.type === 'comemorativa' && e.date.startsWith(monthPrefix)
  );

  const getTypeStyle = (type: EventType) => {
    switch (type) {
      case 'gravacao':
        return {
          bg: 'bg-blue-600/20 border border-blue-500/30',
          text: 'text-blue-400',
          dot: 'bg-blue-500',
          label: 'Gravação',
        };
      case 'edicao':
        return {
          bg: 'bg-purple-600/20 border border-purple-500/30',
          text: 'text-purple-400',
          dot: 'bg-purple-500',
          label: 'Edição',
        };
      case 'entrega':
        return {
          bg: 'bg-emerald-600/20 border border-emerald-500/30',
          text: 'text-emerald-400',
          dot: 'bg-emerald-500',
          label: 'Entrega',
        };
      case 'comemorativa':
        return {
          bg: 'bg-amber-600/20 border border-amber-500/30',
          text: 'text-amber-400',
          dot: 'bg-amber-400',
          label: 'Data Especial',
        };
      case 'compromisso':
      default:
        return {
          bg: 'bg-slate-800 border border-slate-700',
          text: 'text-slate-300',
          dot: 'bg-slate-400',
          label: 'Compromisso',
        };
    }
  };

  const handleResetComms = () => {
    if (window.confirm('Deseja recarregar todas as datas comemorativas e feriados de 2026?')) {
      resetEventsToDefault();
    }
  };

  return (
    <div id="calendar-view" className="space-y-6 pb-28 md:pb-16 animate-in fade-in duration-150">
      {/* Top Controls: Month Selector, Filter Pills & Add Event */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Month Navigation */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#0E1626] border border-slate-800 rounded-2xl p-1 shadow-sm">
            <button
              id="cal-prev-month"
              onClick={handlePrevMonth}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Mês anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-white text-base md:text-lg px-3 min-w-[160px] text-center">
              {monthNames[month]} {year}
            </span>
            <button
              id="cal-next-month"
              onClick={handleNextMonth}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Próximo mês"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            id="cal-today-btn"
            onClick={handleGoToday}
            className="px-4 py-2 bg-[#0E1626] border border-slate-800 hover:border-slate-700 text-xs font-semibold rounded-xl text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Hoje
          </button>
        </div>

        {/* Filter Chips & Action */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'comemorativa', label: '⭐ Datas Comemorativas' },
            { id: 'gravacao', label: '🎥 Gravações' },
            { id: 'edicao', label: '✂️ Edições' },
            { id: 'entrega', label: '📤 Entregas' },
          ].map((chip) => (
            <button
              key={chip.id}
              onClick={() => setFilterType(chip.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filterType === chip.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-[#0E1626] border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {chip.label}
            </button>
          ))}

          <button
            id="cal-add-event-btn"
            onClick={() => openAddEventModal(undefined, selectedDay)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Evento</span>
          </button>
        </div>
      </div>

      {/* Main Grid + Sidebar Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid (2 Cols on lg) */}
        <div className="lg:col-span-2 p-5 md:p-6 bg-[#0E1626] border border-slate-800/80 rounded-3xl space-y-4 shadow-lg">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 text-center text-xs font-semibold text-slate-400 pb-3 border-b border-slate-800">
            <span>DOM</span>
            <span>SEG</span>
            <span>TER</span>
            <span>QUA</span>
            <span>QUI</span>
            <span>SEX</span>
            <span>SÁB</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {calendarCells.map((cell, idx) => {
              const isSelected = selectedDay === cell.fullDate;
              const isToday = cell.fullDate === '2026-08-18';
              const dayEvents = filteredEvents.filter((e) => e.date === cell.fullDate);
              const hasCommemorative = dayEvents.some((e) => e.type === 'comemorativa');
              const cellWeekday = getWeekdayFromDate(cell.fullDate);
              const cellClassesCount = classes.filter((c) => c.dayOfWeek === cellWeekday).length;

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedDay(cell.fullDate)}
                  className={`min-h-[85px] sm:min-h-[100px] p-2 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#15233D] border-blue-500 ring-2 ring-blue-500/30 shadow-md'
                      : isToday
                      ? 'bg-[#0F1E38] border-blue-500/50'
                      : cell.isCurrentMonth
                      ? 'bg-[#0A101D] border-slate-800/70 hover:border-slate-700'
                      : 'bg-[#080C14]/60 border-transparent text-slate-700 opacity-40'
                  }`}
                >
                  {/* Date number header */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs md:text-sm font-semibold ${
                        isSelected
                          ? 'text-blue-400 font-bold'
                          : isToday
                          ? 'text-blue-400 font-bold'
                          : cell.isCurrentMonth
                          ? 'text-slate-200'
                          : 'text-slate-600'
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    <div className="flex items-center gap-1">
                      {cellClassesCount > 0 && cell.isCurrentMonth && (
                        <span
                          className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                          title={`${cellClassesCount} turmas`}
                        ></span>
                      )}
                      {hasCommemorative && (
                        <span
                          className="w-2 h-2 bg-amber-400 rounded-full shadow-xs shadow-amber-400/50"
                          title="Data comemorativa"
                        ></span>
                      )}
                    </div>
                  </div>

                  {/* Event indicator badges / dots */}
                  <div className="space-y-1 mt-1 overflow-hidden">
                    {dayEvents.slice(0, 2).map((evt) => {
                      const style = getTypeStyle(evt.type);
                      return (
                        <div
                          key={evt.id}
                          className={`text-[9px] truncate px-1.5 py-0.5 rounded-md font-semibold ${style.bg} ${style.text}`}
                        >
                          {evt.type === 'comemorativa' ? `⭐ ${evt.title}` : evt.title}
                        </div>
                      );
                    })}
                    {dayEvents.length > 2 && (
                      <span className="text-[9px] text-slate-500 block text-right font-medium">
                        +{dayEvents.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Details + Commemorative Quick Glance (1 Col) */}
        <div className="space-y-6">
          {/* Day Details Box with Tabs: Eventos & Aulas */}
          <div className="p-5 md:p-6 bg-[#0E1626] border border-slate-800/80 rounded-3xl space-y-4 shadow-lg">
            <div className="flex items-baseline justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="font-bold text-base md:text-lg text-white">
                  {selectedDay === '2026-08-18' ? 'Hoje' : selectedWeekdayLabel[selectedWeekday]}
                </h3>
                <p className="text-xs text-blue-400 font-semibold mt-0.5">
                  {selectedDay.split('-').reverse().join('/')} • {selectedWeekdayLabel[selectedWeekday]}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  id="btn-day-add-event"
                  onClick={() => openAddEventModal(undefined, selectedDay)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Adicionar evento"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Toggle between Eventos / Compromissos e Aulas do Dia */}
            <div className="grid grid-cols-2 gap-1 bg-[#0A101D] p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveSideTab('events')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  activeSideTab === 'events'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Eventos ({selectedDayEvents.length})
              </button>
              <button
                onClick={() => setActiveSideTab('classes')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 ${
                  activeSideTab === 'classes'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Aulas ({selectedDayClasses.length})</span>
              </button>
            </div>

            {/* View: Eventos */}
            {activeSideTab === 'events' && (
              <div>
                {selectedDayEvents.length === 0 ? (
                  <div className="py-6 text-center space-y-2">
                    <p className="text-xs text-slate-500">
                      Nenhum evento ou entrega para este dia.
                    </p>
                    <button
                      onClick={() => openAddEventModal(undefined, selectedDay)}
                      className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
                    >
                      + Agendar compromisso
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-72 overflow-y-auto">
                    {selectedDayEvents.map((evt) => {
                      const style = getTypeStyle(evt.type);
                      return (
                        <div
                          key={evt.id}
                          className="p-3.5 rounded-2xl bg-[#0A101D] border border-slate-800/80 flex items-start justify-between gap-3 group hover:border-slate-700 transition-all"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${style.dot} mt-1 shrink-0`}
                            ></span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white truncate">
                                {evt.title}
                              </p>
                              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                                {evt.time && <span>🕒 {evt.time}</span>}
                                <span className="font-semibold text-[10px] uppercase">
                                  {style.label}
                                </span>
                              </div>
                              {evt.notes && (
                                <p className="text-[11px] text-slate-400 mt-1 italic">
                                  {evt.notes}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100">
                            {evt.type === 'comemorativa' ? (
                              <button
                                onClick={() => toggleStarEvent(evt.id)}
                                className="p-1.5 rounded-lg text-amber-400 hover:bg-slate-800"
                              >
                                <Star
                                  className={`w-3.5 h-3.5 ${
                                    evt.isStarred ? 'fill-amber-400' : ''
                                  }`}
                                />
                              </button>
                            ) : null}
                            <button
                              onClick={() => deleteEvent(evt.id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                              title="Remover"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* View: Aulas do Dia */}
            {activeSideTab === 'classes' && (
              <div className="space-y-3">
                {selectedDayClasses.length === 0 ? (
                  <div className="py-6 text-center space-y-2">
                    <p className="text-xs text-slate-500">
                      Não há turmas programadas para {selectedWeekdayLabel[selectedWeekday]}.
                    </p>
                    <button
                      onClick={() => openAddClassModal(undefined, selectedWeekday)}
                      className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer"
                    >
                      + Cadastrar turma neste dia
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {selectedDayClasses.map((cls) => {
                      const periodColor =
                        cls.period === 'manha'
                          ? 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                          : cls.period === 'tarde'
                          ? 'text-orange-400 bg-orange-500/10 border-orange-500/30'
                          : 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30';

                      const periodLabel =
                        cls.period === 'manha'
                          ? '🌅 Manhã'
                          : cls.period === 'tarde'
                          ? '☀️ Tarde'
                          : '🌙 Noite';

                      return (
                        <div
                          key={cls.id}
                          className="p-3 rounded-xl bg-[#0A101D] border border-slate-800 flex items-start justify-between gap-3 group hover:border-slate-700 transition-all"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${periodColor}`}
                              >
                                {periodLabel}
                              </span>
                              <h4 className="text-xs font-bold text-white truncate">
                                {cls.courseName}
                              </h4>
                            </div>
                            <p className="text-xs text-slate-300 font-medium mt-1">
                              Professor(a): <strong className="text-white">{cls.instructor}</strong>
                            </p>
                            {cls.time && (
                              <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                                <Clock className="w-3 h-3 text-slate-500" />
                                <span>{cls.time}</span>
                              </p>
                            )}
                          </div>

                          <button
                            onClick={() => openAddClassModal(cls)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors opacity-60 group-hover:opacity-100"
                            title="Editar Turma"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  onClick={() => openAddClassModal(undefined, selectedWeekday)}
                  className="w-full py-2 bg-[#0A101D] hover:bg-[#15233D] border border-slate-800 hover:border-blue-500/40 text-blue-400 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Adicionar turma em {selectedWeekdayLabel[selectedWeekday]}</span>
                </button>
              </div>
            )}
          </div>

          {/* Commemorative Dates Glance Card (Month List) */}
          <div className="p-5 md:p-6 bg-[#0E1626] border border-slate-800/80 rounded-3xl space-y-4 shadow-lg">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-sm md:text-base text-white">
                  {monthNames[month]} — Datas Comemorativas
                </h3>
              </div>
              <button
                onClick={handleResetComms}
                title="Sincronizar datas comemorativas de 2026"
                className="text-[11px] text-slate-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Restaurar</span>
              </button>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto">
              {monthCommemorative.length === 0 ? (
                <div className="py-4 text-center space-y-2">
                  <p className="text-xs text-slate-500">
                    Nenhuma data comemorativa cadastrada para este mês.
                  </p>
                  <button
                    onClick={handleResetComms}
                    className="text-xs text-amber-400 hover:underline font-semibold"
                  >
                    Carregar datas de 2026
                  </button>
                </div>
              ) : (
                monthCommemorative.map((c) => {
                  const day = c.date.split('-')[2];
                  return (
                    <div
                      key={c.id}
                      onClick={() => setSelectedDay(c.date)}
                      className="p-2.5 rounded-xl bg-[#0A101D] border border-slate-800 hover:border-amber-500/40 flex items-center justify-between gap-3 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-amber-400 text-sm w-6">
                          {day}
                        </span>
                        <span className="text-xs font-medium text-slate-200">
                          {c.title}
                        </span>
                      </div>
                      <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                    </div>
                  );
                })
              )}
            </div>

            <button
              onClick={() =>
                openAddEventModal({
                  id: '',
                  title: '',
                  date: `${year}-${String(month + 1).padStart(2, '0')}-01`,
                  type: 'comemorativa',
                  isStarred: true,
                })
              }
              className="w-full py-2.5 bg-[#0A101D] hover:bg-[#15233D] border border-slate-800 hover:border-amber-500/40 text-amber-400 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Adicionar data comemorativa</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

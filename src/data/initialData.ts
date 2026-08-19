import { Video, CalendarEvent, Idea, UserSettings } from '../types';

export const initialSettings: UserSettings = {
  name: 'Matheus',
  role: 'Videomaker',
  theme: 'dark',
  workHours: '08h às 14h',
  workDays: 'Segunda a sexta',
  greetingMessage: 'Vamos produzir hoje?',
  waterGoalMl: 2000,
};

export const initialVideos: Video[] = [];

export const initialEvents: CalendarEvent[] = [
  // Datas Comemorativas Oficiais (Inspirações para gravações de vídeos)
  {
    id: 'com-1',
    title: 'Dia do Estudante',
    date: '2026-08-11',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Ótima data para reels de escolas, cursos e estudantes.',
  },
  {
    id: 'com-2',
    title: 'Adesão do Pará',
    date: '2026-08-15',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-3',
    title: 'Dia Mundial da Fotografia',
    date: '2026-08-19',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Ideal para post de bastidores e equipamentos de vídeo/foto.',
  },
  {
    id: 'com-4',
    title: 'Dia do Folclore',
    date: '2026-08-22',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-5',
    title: 'Dia do Soldado',
    date: '2026-08-25',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-6',
    title: 'Dia do Nutricionista',
    date: '2026-08-31',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Vídeos para clínicas e profissionais de saúde.',
  },
  {
    id: 'com-7',
    title: 'Dia da Independência do Brasil',
    date: '2026-09-07',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-8',
    title: 'Dia do Cliente',
    date: '2026-09-15',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Campanhas promocionais e depoimentos.',
  },
];

export const initialIdeas: Idea[] = [];


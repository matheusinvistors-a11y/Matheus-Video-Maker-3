export type VideoStatus = 'a_fazer' | 'gravando' | 'editando' | 'concluido';

export interface Video {
  id: string;
  title: string;
  client?: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  status: VideoStatus;
  thumbnailUrl?: string;
  notes?: string;
  createdAt: string;
}

export type EventType = 'gravacao' | 'edicao' | 'entrega' | 'compromisso' | 'comemorativa';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  type: EventType;
  videoId?: string;
  isStarred?: boolean;
  notes?: string;
}

export interface Idea {
  id: string;
  text: string;
  createdAt: string;
  convertedToVideoId?: string;
}

export interface UserSettings {
  name: string;
  role: string;
  theme: 'dark' | 'light';
  workHours: string;
  workDays: string;
  greetingMessage: string;
  waterGoalMl?: number; // e.g. 2000
}

export interface WaterLog {
  currentMl: number;
  goalMl: number;
  lastLoggedAt?: string;
  history: { id: string; amount: number; time: string }[];
}

export type ActiveTab = 'inicio' | 'calendario' | 'videos' | 'ideias' | 'configuracoes';

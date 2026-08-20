export type VideoStatus = 'gravando' | 'editando' | 'entregue' | 'a_fazer' | 'concluido';

export interface Video {
  id: string;
  title: string;
  client?: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  status: VideoStatus;
  thumbnailUrl?: string;
  notes?: string;
  contentType?: 'video' | 'carousel' | 'reels' | 'story';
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

export type WeekDay = 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado' | 'domingo';
export type ClassPeriod = 'manha' | 'tarde' | 'noite';

export interface CourseClass {
  id: string;
  courseName: string; // ex: "Barbearia", "Nail Designer", "Confeitaria"
  instructor: string; // ex: "Willian", "Adriana", "Thiago"
  dayOfWeek: WeekDay; // 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado' | 'domingo'
  period: ClassPeriod; // 'manha' | 'tarde' | 'noite'
  time?: string; // ex: "08:00 - 11:30"
  room?: string; // ex: "Sala 1", "Laboratório"
  notes?: string;
  createdAt?: string;
}

export type ActiveTab = 'inicio' | 'calendario' | 'aulas' | 'videos' | 'ideias' | 'configuracoes';

export type InstagramPeriod = '7d' | '30d' | '90d';

export interface InstagramProfile {
  id: string;
  username: string;
  name?: string;
  profilePictureUrl?: string;
  followersCount: number;
  followsCount?: number;
  mediaCount: number;
  accountType?: string;
  category?: string;
  bio?: string;
}

export interface InstagramMetric {
  value: number | null;
  available: boolean;
  label?: string;
  notes?: string;
}

export interface InstagramReelItem {
  id: string;
  caption?: string;
  timestamp: string;
  permalink?: string;
  thumbnailUrl?: string;
  plays: number | null;
  reach: number | null;
  likes: number | null;
  comments: number | null;
  shares: number | null;
  saves: number | null;
}

export interface InstagramEvolutionPoint {
  date: string;
  reach: number | null;
  views: number | null;
  interactions: number | null;
  likes: number | null;
}

export interface InstagramData {
  connected: boolean;
  profile: InstagramProfile | null;
  period: InstagramPeriod;
  lastUpdated: string | null;
  autoSyncDaily?: boolean;
  dailySync?: {
    status: string;
    frequency: string;
    lastSync: string;
    todayGrowth: string;
  };
  metrics: {
    followers: InstagramMetric;
    reach: InstagramMetric;
    views: InstagramMetric;
    likes: InstagramMetric;
    comments: InstagramMetric;
    shares: InstagramMetric;
    saves: InstagramMetric;
    reels: {
      totalPlays: InstagramMetric;
      averagePlays: InstagramMetric;
      totalReelsCount: InstagramMetric;
      items: InstagramReelItem[];
    };
  };
  evolution: InstagramEvolutionPoint[];
  error?: string | null;
}


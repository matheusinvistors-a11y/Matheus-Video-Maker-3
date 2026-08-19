import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Video, CalendarEvent, Idea, UserSettings, ActiveTab, VideoStatus, WaterLog } from '../types';
import { initialVideos, initialEvents, initialIdeas, initialSettings } from '../data/initialData';

interface AppContextType {
  videos: Video[];
  events: CalendarEvent[];
  ideas: Idea[];
  settings: UserSettings;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Water tracker
  waterLog: WaterLog;
  addWater: (amountMl: number) => void;
  removeWaterLog: (id: string) => void;
  resetWaterDay: () => void;
  setWaterGoal: (goalMl: number) => void;

  // Video actions
  addVideo: (video: Omit<Video, 'id' | 'createdAt'>) => Video;
  updateVideo: (id: string, updates: Partial<Video>) => void;
  deleteVideo: (id: string) => void;
  advanceVideoStatus: (id: string) => void;
  setVideoStatus: (id: string, status: VideoStatus) => void;
  
  // Event actions
  addEvent: (event: Omit<CalendarEvent, 'id'>) => CalendarEvent;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  toggleStarEvent: (id: string) => void;
  
  // Idea actions
  addIdea: (text: string) => Idea;
  updateIdea: (id: string, text: string) => void;
  deleteIdea: (id: string) => void;
  convertIdeaToVideo: (id: string) => void;
  
  // Settings actions
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  resetAllData: () => void;
  
  // Modals state
  editingVideo: Video | null;
  isAddVideoOpen: boolean;
  openAddVideoModal: (videoToEdit?: Video) => void;
  closeAddVideoModal: () => void;
  
  editingEvent: CalendarEvent | null;
  selectedCalendarDate: string | null;
  isAddEventOpen: boolean;
  openAddEventModal: (eventToEdit?: CalendarEvent, defaultDate?: string) => void;
  closeAddEventModal: () => void;
  
  isQuickAddOpen: boolean;
  setIsQuickAddOpen: (open: boolean) => void;
  
  // Computed stats
  stats: {
    toRecord: number;
    toEdit: number;
    completed: number;
    toDeliver: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  VIDEOS: 'mc_sistemas_videos_v1',
  EVENTS: 'mc_sistemas_events_v1',
  IDEAS: 'mc_sistemas_ideas_v1',
  SETTINGS: 'mc_sistemas_settings_v1',
  WATER: 'mc_sistemas_water_v1',
};

const initialWaterLog: WaterLog = {
  currentMl: 0,
  goalMl: 2000,
  history: [],
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [videos, setVideos] = useState<Video[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VIDEOS);
      return saved ? JSON.parse(saved) : initialVideos;
    } catch {
      return initialVideos;
    }
  });

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EVENTS);
      return saved ? JSON.parse(saved) : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  const [ideas, setIdeas] = useState<Idea[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.IDEAS);
      return saved ? JSON.parse(saved) : initialIdeas;
    } catch {
      return initialIdeas;
    }
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : initialSettings;
    } catch {
      return initialSettings;
    }
  });

  const [waterLog, setWaterLog] = useState<WaterLog>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WATER);
      return saved ? JSON.parse(saved) : initialWaterLog;
    } catch {
      return initialWaterLog;
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('inicio');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false);

  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string | null>(null);
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);

  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.IDEAS, JSON.stringify(ideas));
  }, [ideas]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WATER, JSON.stringify(waterLog));
  }, [waterLog]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    // Apply theme to document root
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [settings]);

  // Water Actions
  const addWater = (amountMl: number) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newEntry = {
      id: `w-${Date.now()}`,
      amount: amountMl,
      time: timeStr,
    };

    setWaterLog(prev => {
      const newTotal = prev.currentMl + amountMl;
      const reachedGoal = prev.currentMl < prev.goalMl && newTotal >= prev.goalMl;
      
      if (reachedGoal) {
        try {
          confetti({
            particleCount: 70,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#38BDF8', '#3B82F6', '#60A5FA', '#93C5FD'],
          });
        } catch {
          // fallback
        }
      }

      return {
        ...prev,
        currentMl: newTotal,
        lastLoggedAt: timeStr,
        history: [newEntry, ...prev.history],
      };
    });
  };

  const removeWaterLog = (id: string) => {
    setWaterLog(prev => {
      const item = prev.history.find(h => h.id === id);
      if (!item) return prev;
      return {
        ...prev,
        currentMl: Math.max(0, prev.currentMl - item.amount),
        history: prev.history.filter(h => h.id !== id),
      };
    });
  };

  const resetWaterDay = () => {
    setWaterLog(prev => ({
      ...prev,
      currentMl: 0,
      history: [],
      lastLoggedAt: undefined,
    }));
  };

  const setWaterGoal = (goalMl: number) => {
    setWaterLog(prev => ({ ...prev, goalMl }));
    setSettings(prev => ({ ...prev, waterGoalMl: goalMl }));
  };

  // Video operations
  const addVideo = (data: Omit<Video, 'id' | 'createdAt'>): Video => {
    const newVideo: Video = {
      ...data,
      id: `vid-${Date.now()}`,
      createdAt: new Date().toISOString(),
      thumbnailUrl: data.thumbnailUrl || 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&auto=format&fit=crop&q=80',
    };
    setVideos(prev => [newVideo, ...prev]);

    // Also auto-create a calendar event if date is set
    if (newVideo.date) {
      const eventType = newVideo.status === 'editando' ? 'edicao' : 'gravacao';
      const newEvent: CalendarEvent = {
        id: `evt-${Date.now()}`,
        title: `${newVideo.status === 'editando' ? 'Editar' : 'Gravar'} - ${newVideo.title}`,
        date: newVideo.date,
        time: newVideo.time || '10:00',
        type: eventType,
        videoId: newVideo.id,
      };
      setEvents(prev => [...prev, newEvent]);
    }

    return newVideo;
  };

  const updateVideo = (id: string, updates: Partial<Video>) => {
    setVideos(prev =>
      prev.map(v => (v.id === id ? { ...v, ...updates } : v))
    );
  };

  const deleteVideo = (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));
    // Remove linked event if exists
    setEvents(prev => prev.filter(e => e.videoId !== id));
  };

  const nextStatusMap: Record<VideoStatus, VideoStatus> = {
    a_fazer: 'gravando',
    gravando: 'editando',
    editando: 'concluido',
    concluido: 'a_fazer',
  };

  const advanceVideoStatus = (id: string) => {
    setVideos(prev =>
      prev.map(v => {
        if (v.id === id) {
          const next = nextStatusMap[v.status];
          return { ...v, status: next };
        }
        return v;
      })
    );
  };

  const setVideoStatus = (id: string, status: VideoStatus) => {
    setVideos(prev =>
      prev.map(v => (v.id === id ? { ...v, status } : v))
    );
  };

  // Event operations
  const addEvent = (data: Omit<CalendarEvent, 'id'>): CalendarEvent => {
    const newEvent: CalendarEvent = {
      ...data,
      id: `evt-${Date.now()}`,
    };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  };

  const updateEvent = (id: string, updates: Partial<CalendarEvent>) => {
    setEvents(prev =>
      prev.map(e => (e.id === id ? { ...e, ...updates } : e))
    );
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const toggleStarEvent = (id: string) => {
    setEvents(prev =>
      prev.map(e => (e.id === id ? { ...e, isStarred: !e.isStarred } : e))
    );
  };

  // Idea operations
  const addIdea = (text: string): Idea => {
    const trimmed = text.trim();
    if (!trimmed) return {} as Idea;
    const newIdea: Idea = {
      id: `idea-${Date.now()}`,
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    setIdeas(prev => [newIdea, ...prev]);
    return newIdea;
  };

  const updateIdea = (id: string, text: string) => {
    setIdeas(prev =>
      prev.map(i => (i.id === id ? { ...i, text: text.trim() } : i))
    );
  };

  const deleteIdea = (id: string) => {
    setIdeas(prev => prev.filter(i => i.id !== id));
  };

  const convertIdeaToVideo = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (!idea) return;
    
    // Open add video modal pre-filled with this idea's text
    openAddVideoModal({
      id: '',
      title: idea.text,
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      status: 'a_fazer',
      createdAt: new Date().toISOString(),
      client: '',
      notes: `Convertido da ideia: "${idea.text}"`,
    });
    
    // Mark idea as converted
    setIdeas(prev =>
      prev.map(i => (i.id === id ? { ...i, convertedToVideoId: 'pending' } : i))
    );
  };

  // Settings
  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetAllData = () => {
    setVideos(initialVideos);
    setEvents(initialEvents);
    setIdeas(initialIdeas);
    setSettings(initialSettings);
    setWaterLog(initialWaterLog);
  };

  // Modal helpers
  const openAddVideoModal = (videoToEdit?: Video) => {
    setEditingVideo(videoToEdit || null);
    setIsAddVideoOpen(true);
  };

  const closeAddVideoModal = () => {
    setEditingVideo(null);
    setIsAddVideoOpen(false);
  };

  const openAddEventModal = (eventToEdit?: CalendarEvent, defaultDate?: string) => {
    setEditingEvent(eventToEdit || null);
    setSelectedCalendarDate(defaultDate || null);
    setIsAddEventOpen(true);
  };

  const closeAddEventModal = () => {
    setEditingEvent(null);
    setSelectedCalendarDate(null);
    setIsAddEventOpen(false);
  };

  // Calculated Stats
  const stats = {
    toRecord: videos.filter(v => v.status === 'a_fazer' || v.status === 'gravando').length,
    toEdit: videos.filter(v => v.status === 'editando').length,
    completed: videos.filter(v => v.status === 'concluido').length,
    toDeliver: events.filter(e => e.type === 'entrega').length,
  };

  return (
    <AppContext.Provider
      value={{
        videos,
        events,
        ideas,
        settings,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        waterLog,
        addWater,
        removeWaterLog,
        resetWaterDay,
        setWaterGoal,
        addVideo,
        updateVideo,
        deleteVideo,
        advanceVideoStatus,
        setVideoStatus,
        addEvent,
        updateEvent,
        deleteEvent,
        toggleStarEvent,
        addIdea,
        updateIdea,
        deleteIdea,
        convertIdeaToVideo,
        updateSettings,
        resetAllData,
        editingVideo,
        isAddVideoOpen,
        openAddVideoModal,
        closeAddVideoModal,
        editingEvent,
        selectedCalendarDate,
        isAddEventOpen,
        openAddEventModal,
        closeAddEventModal,
        isQuickAddOpen,
        setIsQuickAddOpen,
        stats,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

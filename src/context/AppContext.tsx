import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  updateDoc,
} from 'firebase/firestore';
import { onAuthStateChanged, User, signInWithPopup, signOut as fbSignOut } from 'firebase/auth';
import { db, auth, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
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

  // Cloud sync & auth
  currentUser: User | null;
  isCloudSynced: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;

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
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isCloudSynced, setIsCloudSynced] = useState<boolean>(true);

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

  // Monitor Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Real-time Firestore Sync for Videos
  useEffect(() => {
    const unsubVideos = onSnapshot(
      collection(db, 'videos'),
      (snapshot) => {
        if (!snapshot.empty) {
          const cloudVideos: Video[] = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...(docSnap.data() as Omit<Video, 'id'>),
          }));
          setVideos(cloudVideos);
          localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(cloudVideos));
        }
        setIsCloudSynced(true);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'videos');
        setIsCloudSynced(false);
      }
    );

    // Real-time Firestore Sync for Events
    const unsubEvents = onSnapshot(
      collection(db, 'events'),
      (snapshot) => {
        if (!snapshot.empty) {
          const cloudEvents: CalendarEvent[] = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...(docSnap.data() as Omit<CalendarEvent, 'id'>),
          }));
          setEvents(cloudEvents);
          localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(cloudEvents));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'events');
      }
    );

    // Real-time Firestore Sync for Ideas
    const unsubIdeas = onSnapshot(
      collection(db, 'ideas'),
      (snapshot) => {
        if (!snapshot.empty) {
          const cloudIdeas: Idea[] = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...(docSnap.data() as Omit<Idea, 'id'>),
          }));
          setIdeas(cloudIdeas);
          localStorage.setItem(STORAGE_KEYS.IDEAS, JSON.stringify(cloudIdeas));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'ideas');
      }
    );

    // Real-time Firestore Sync for Water Log (singleton doc)
    const unsubWater = onSnapshot(
      doc(db, 'waterLogs', 'today'),
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as WaterLog;
          setWaterLog(data);
          localStorage.setItem(STORAGE_KEYS.WATER, JSON.stringify(data));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'waterLogs/today');
      }
    );

    // Real-time Firestore Sync for User Settings (singleton doc)
    const unsubSettings = onSnapshot(
      doc(db, 'userSettings', 'main'),
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as UserSettings;
          setSettings(data);
          localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'userSettings/main');
      }
    );

    return () => {
      unsubVideos();
      unsubEvents();
      unsubIdeas();
      unsubWater();
      unsubSettings();
    };
  }, []);

  // Sync with LocalStorage as backup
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
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [settings]);

  // Auth actions
  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Sign-in error:', err);
    }
  };

  const signOut = async () => {
    try {
      await fbSignOut(auth);
    } catch (err) {
      console.error('Sign-out error:', err);
    }
  };

  // Water Actions
  const addWater = async (amountMl: number) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newEntry = {
      id: `w-${Date.now()}`,
      amount: amountMl,
      time: timeStr,
    };

    const newTotal = waterLog.currentMl + amountMl;
    const reachedGoal = waterLog.currentMl < waterLog.goalMl && newTotal >= waterLog.goalMl;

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

    const updatedLog: WaterLog = {
      ...waterLog,
      currentMl: newTotal,
      lastLoggedAt: timeStr,
      history: [newEntry, ...waterLog.history],
    };

    setWaterLog(updatedLog);

    try {
      await setDoc(doc(db, 'waterLogs', 'today'), updatedLog);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'waterLogs/today');
    }
  };

  const removeWaterLog = async (id: string) => {
    const item = waterLog.history.find((h) => h.id === id);
    if (!item) return;

    const updatedLog: WaterLog = {
      ...waterLog,
      currentMl: Math.max(0, waterLog.currentMl - item.amount),
      history: waterLog.history.filter((h) => h.id !== id),
    };

    setWaterLog(updatedLog);

    try {
      await setDoc(doc(db, 'waterLogs', 'today'), updatedLog);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'waterLogs/today');
    }
  };

  const resetWaterDay = async () => {
    const updatedLog: WaterLog = {
      ...waterLog,
      currentMl: 0,
      history: [],
      lastLoggedAt: undefined,
    };

    setWaterLog(updatedLog);

    try {
      await setDoc(doc(db, 'waterLogs', 'today'), updatedLog);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'waterLogs/today');
    }
  };

  const setWaterGoal = async (goalMl: number) => {
    const updatedLog = { ...waterLog, goalMl };
    setWaterLog(updatedLog);
    setSettings((prev) => ({ ...prev, waterGoalMl: goalMl }));

    try {
      await setDoc(doc(db, 'waterLogs', 'today'), updatedLog);
      await setDoc(doc(db, 'userSettings', 'main'), { ...settings, waterGoalMl: goalMl }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'waterLogs/today');
    }
  };

  // Video operations
  const addVideo = (data: Omit<Video, 'id' | 'createdAt'>): Video => {
    const videoId = `vid-${Date.now()}`;
    const newVideo: Video = {
      ...data,
      id: videoId,
      createdAt: new Date().toISOString(),
      thumbnailUrl:
        data.thumbnailUrl ||
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&auto=format&fit=crop&q=80',
    };

    setVideos((prev) => [newVideo, ...prev]);

    // Save to Firestore
    setDoc(doc(db, 'videos', videoId), newVideo).catch((err) =>
      handleFirestoreError(err, OperationType.CREATE, `videos/${videoId}`)
    );

    // Auto-create calendar event if date is present
    if (newVideo.date) {
      const eventType = newVideo.status === 'editando' ? 'edicao' : 'gravacao';
      const eventId = `evt-${Date.now()}`;
      const newEvent: CalendarEvent = {
        id: eventId,
        title: `${newVideo.status === 'editando' ? 'Editar' : 'Gravar'} - ${newVideo.title}`,
        date: newVideo.date,
        time: newVideo.time || '10:00',
        type: eventType,
        videoId: newVideo.id,
      };
      setEvents((prev) => [...prev, newEvent]);
      setDoc(doc(db, 'events', eventId), newEvent).catch((err) =>
        handleFirestoreError(err, OperationType.CREATE, `events/${eventId}`)
      );
    }

    return newVideo;
  };

  const updateVideo = (id: string, updates: Partial<Video>) => {
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, ...updates } : v)));

    updateDoc(doc(db, 'videos', id), updates).catch((err) =>
      handleFirestoreError(err, OperationType.UPDATE, `videos/${id}`)
    );
  };

  const deleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    setEvents((prev) => prev.filter((e) => e.videoId !== id));

    deleteDoc(doc(db, 'videos', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `videos/${id}`)
    );
  };

  const nextStatusMap: Record<VideoStatus, VideoStatus> = {
    a_fazer: 'gravando',
    gravando: 'editando',
    editando: 'concluido',
    concluido: 'a_fazer',
  };

  const advanceVideoStatus = (id: string) => {
    const video = videos.find((v) => v.id === id);
    if (!video) return;
    const next = nextStatusMap[video.status];
    updateVideo(id, { status: next });
  };

  const setVideoStatus = (id: string, status: VideoStatus) => {
    updateVideo(id, { status });
  };

  // Event operations
  const addEvent = (data: Omit<CalendarEvent, 'id'>): CalendarEvent => {
    const eventId = `evt-${Date.now()}`;
    const newEvent: CalendarEvent = {
      ...data,
      id: eventId,
    };

    setEvents((prev) => [...prev, newEvent]);

    setDoc(doc(db, 'events', eventId), newEvent).catch((err) =>
      handleFirestoreError(err, OperationType.CREATE, `events/${eventId}`)
    );

    return newEvent;
  };

  const updateEvent = (id: string, updates: Partial<CalendarEvent>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));

    updateDoc(doc(db, 'events', id), updates).catch((err) =>
      handleFirestoreError(err, OperationType.UPDATE, `events/${id}`)
    );
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));

    deleteDoc(doc(db, 'events', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `events/${id}`)
    );
  };

  const toggleStarEvent = (id: string) => {
    const event = events.find((e) => e.id === id);
    if (!event) return;
    updateEvent(id, { isStarred: !event.isStarred });
  };

  // Idea operations
  const addIdea = (text: string): Idea => {
    const trimmed = text.trim();
    if (!trimmed) return {} as Idea;
    const ideaId = `idea-${Date.now()}`;
    const newIdea: Idea = {
      id: ideaId,
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    setIdeas((prev) => [newIdea, ...prev]);

    setDoc(doc(db, 'ideas', ideaId), newIdea).catch((err) =>
      handleFirestoreError(err, OperationType.CREATE, `ideas/${ideaId}`)
    );

    return newIdea;
  };

  const updateIdea = (id: string, text: string) => {
    const trimmed = text.trim();
    setIdeas((prev) => prev.map((i) => (i.id === id ? { ...i, text: trimmed } : i)));

    updateDoc(doc(db, 'ideas', id), { text: trimmed }).catch((err) =>
      handleFirestoreError(err, OperationType.UPDATE, `ideas/${id}`)
    );
  };

  const deleteIdea = (id: string) => {
    setIdeas((prev) => prev.filter((i) => i.id !== id));

    deleteDoc(doc(db, 'ideas', id)).catch((err) =>
      handleFirestoreError(err, OperationType.DELETE, `ideas/${id}`)
    );
  };

  const convertIdeaToVideo = (id: string) => {
    const idea = ideas.find((i) => i.id === id);
    if (!idea) return;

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

    setIdeas((prev) =>
      prev.map((i) => (i.id === id ? { ...i, convertedToVideoId: 'pending' } : i))
    );

    updateDoc(doc(db, 'ideas', id), { convertedToVideoId: 'pending' }).catch((err) =>
      handleFirestoreError(err, OperationType.UPDATE, `ideas/${id}`)
    );
  };

  // Settings
  const updateSettings = (newSettings: Partial<UserSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);

    setDoc(doc(db, 'userSettings', 'main'), updated, { merge: true }).catch((err) =>
      handleFirestoreError(err, OperationType.WRITE, 'userSettings/main')
    );
  };

  const resetAllData = () => {
    setVideos(initialVideos);
    setEvents(initialEvents);
    setIdeas(initialIdeas);
    setSettings(initialSettings);
    setWaterLog(initialWaterLog);

    setDoc(doc(db, 'waterLogs', 'today'), initialWaterLog).catch((err) =>
      handleFirestoreError(err, OperationType.WRITE, 'waterLogs/today')
    );
    setDoc(doc(db, 'userSettings', 'main'), initialSettings).catch((err) =>
      handleFirestoreError(err, OperationType.WRITE, 'userSettings/main')
    );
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
    toRecord: videos.filter((v) => v.status === 'a_fazer' || v.status === 'gravando').length,
    toEdit: videos.filter((v) => v.status === 'editando').length,
    completed: videos.filter((v) => v.status === 'concluido').length,
    toDeliver: events.filter((e) => e.type === 'entrega').length,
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
        currentUser,
        isCloudSynced,
        signInWithGoogle,
        signOut,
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

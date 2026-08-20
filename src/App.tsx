import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { HomeView } from './components/HomeView';
import { ClassesView } from './components/ClassesView';
import { CalendarView } from './components/CalendarView';
import { VideosView } from './components/VideosView';
import { IdeasView } from './components/IdeasView';
import { InstagramView } from './components/InstagramView';
import { SettingsView } from './components/SettingsView';
import { VideoModal } from './components/VideoModal';
import { EventModal } from './components/EventModal';
import { ClassModal } from './components/ClassModal';
import { QuickAddModal } from './components/QuickAddModal';
import { Home, Calendar, Film, Lightbulb, Instagram, Settings, GraduationCap, X } from 'lucide-react';
import { ActiveTab } from './types';

const MainLayout: React.FC = () => {
  const { activeTab, setActiveTab, settings, classes } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string; icon: React.ElementType; badge?: number | string }[] = [
    { id: 'inicio', label: 'Início', icon: Home },
    { id: 'aulas', label: 'Aulas & Turmas', icon: GraduationCap, badge: classes.length },
    { id: 'calendario', label: 'Calendário', icon: Calendar },
    { id: 'videos', label: 'Vídeos', icon: Film },
    { id: 'ideias', label: 'Ideias', icon: Lightbulb },
    { id: 'instagram', label: 'Instagram', icon: Instagram },
    { id: 'configuracoes', label: 'Configurações', icon: Settings },
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case 'inicio':
        return <HomeView />;
      case 'aulas':
        return <ClassesView />;
      case 'calendario':
        return <CalendarView />;
      case 'videos':
        return <VideosView />;
      case 'ideias':
        return <IdeasView />;
      case 'instagram':
        return <InstagramView />;
      case 'configuracoes':
        return <SettingsView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div
      id="app-root"
      className="min-h-screen w-full bg-[#080C14] text-slate-100 flex flex-col md:flex-row antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden"
    >
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Slide-over Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-drawer-backdrop"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm md:hidden flex"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            id="mobile-drawer-content"
            className="w-72 bg-[#060A12] h-full p-6 flex flex-col justify-between border-r border-slate-800 shadow-2xl animate-in slide-in-from-left duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl overflow-hidden bg-[#0A101D] border border-blue-500/30 flex items-center justify-center shrink-0 shadow-md">
                    <img
                      src="https://res.cloudinary.com/ddviowryg/image/upload/v1787059115/ChatGPT_Image_18_de_ago._de_2026_10_08_22_mtbpss.png"
                      alt="MC Sistemas"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h2 className="font-extrabold text-sm text-white tracking-tight">MC SISTEMAS</h2>
                    <p className="text-xs text-blue-400 font-medium">Studio</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav */}
              <nav className="space-y-1.5 pt-2">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/30'
                          : 'text-slate-400 hover:text-white hover:bg-[#0E1626]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Profile Info */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0F1E38] border-2 border-blue-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                {settings.name ? settings.name[0].toUpperCase() : 'M'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {settings.name || 'Matheus'}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {settings.role || 'Videomaker'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-[#080C14]">
        <Header onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />

        <main className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 py-6 w-full max-w-full">
          {renderActiveView()}
        </main>
      </div>

      {/* Mobile Bottom Bar */}
      <MobileNav onOpenQuickAdd={() => setIsQuickAddOpen(true)} />

      {/* Modals */}
      <VideoModal />
      <EventModal />
      <ClassModal />
      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

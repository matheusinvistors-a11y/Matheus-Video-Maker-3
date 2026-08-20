import React from 'react';
import {
  Home,
  Calendar,
  Film,
  Lightbulb,
  Instagram,
  Settings,
  GraduationCap,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, settings, videos, ideas, classes, instagramData } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.ElementType; badge?: number | string }[] = [
    { id: 'inicio', label: 'Início', icon: Home },
    { id: 'aulas', label: 'Aulas & Turmas', icon: GraduationCap, badge: classes.length },
    { id: 'calendario', label: 'Calendário', icon: Calendar },
    { id: 'videos', label: 'Vídeos', icon: Film, badge: videos.filter(v => v.status !== 'concluido' && v.status !== 'entregue').length },
    { id: 'ideias', label: 'Ideias', icon: Lightbulb, badge: ideas.length },
    { id: 'instagram', label: 'Instagram', icon: Instagram, badge: instagramData.connected ? 'OK' : undefined },
  ];

  return (
    <aside
      id="main-sidebar"
      className="hidden md:flex flex-col w-64 bg-[#060A12] border-r border-[#121927] p-5 select-none shrink-0 min-h-screen justify-between"
    >
      {/* Top Section */}
      <div className="space-y-8">
        {/* Brand Header */}
        <div
          className="flex items-center gap-3 cursor-pointer px-2 py-1"
          onClick={() => setActiveTab('inicio')}
        >
          {/* Custom MC Sistemas Logo */}
          <div className="relative w-10 h-10 rounded-2xl overflow-hidden bg-[#0A101D] border border-blue-500/30 flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/20">
            <img
              src="https://res.cloudinary.com/ddviowryg/image/upload/v1787059115/ChatGPT_Image_18_de_ago._de_2026_10_08_22_mtbpss.png"
              alt="MC Sistemas"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="font-extrabold text-base text-white tracking-tight leading-tight">
              MC SISTEMAS
            </h1>
            <p className="text-xs text-blue-400 font-medium">Studio</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-[#0E1626]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (typeof item.badge === 'number' ? item.badge > 0 : Boolean(item.badge)) && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#182338] text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="space-y-3 pt-6 border-t border-[#121927]">
        {/* Settings button */}
        <button
          id="nav-item-configuracoes"
          onClick={() => setActiveTab('configuracoes')}
          className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'configuracoes'
              ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-[#0E1626]'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Configurações</span>
        </button>

        {/* Profile Card */}
        <div
          id="user-profile-pill"
          onClick={() => setActiveTab('configuracoes')}
          className="flex items-center justify-between p-2.5 rounded-2xl bg-[#0A101D] border border-[#162033] hover:border-slate-700 cursor-pointer transition-all"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#0F1E38] border-2 border-blue-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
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
          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
        </div>
      </div>
    </aside>
  );
};

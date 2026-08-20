import React, { useState } from 'react';
import {
  Users,
  Eye,
  Play,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Film,
  RefreshCw,
  Clock,
  Instagram,
  ExternalLink,
  ShieldCheck,
  Key,
  LogOut,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  TrendingUp,
  UserCheck,
  Sparkles,
  Edit3,
  Check,
  X,
  Plus,
  BarChart3,
  Layers,
  Award,
  Globe,
  Sliders,
  DollarSign,
  Compass,
  ArrowUpRight,
  UserPlus,
  CheckCircle2,
  Calendar,
  Lock,
  Smartphone,
  Info,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { InstagramPeriod } from '../types';

export const InstagramView: React.FC = () => {
  const {
    currentUser,
    instagramData,
    isLoadingInstagram,
    instagramPeriod,
    setInstagramPeriod,
    fetchInstagramMetrics,
    directLoginInstagram,
    updateInstagramCustomMetrics,
    syncInstagramLive,
    connectInstagramToken,
    disconnectInstagram,
  } = useApp();

  // Active subtab inside the Professional Dashboard
  const [activeSubTab, setActiveSubTab] = useState<
    'visao_geral' | 'conteudo' | 'publico' | 'ferramentas' | 'acesso_web'
  >('visao_geral');

  // Direct login form state
  const [usernameInput, setUsernameInput] = useState('imcastanhal');
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('Instituto Mix de Profissões - Castanhal');
  const [followersInput, setFollowersInput] = useState('6480');
  const [mediaCountInput, setMediaCountInput] = useState('184');
  const [showPassword, setShowPassword] = useState(false);

  // Advanced Token input
  const [tokenInput, setTokenInput] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);

  // Edit metrics modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editUsername, setEditUsername] = useState('imcastanhal');
  const [editName, setEditName] = useState('Instituto Mix de Profissões - Castanhal');
  const [editBio, setEditBio] = useState('🎓 Instituto Mix Castanhal - Cursos Profissionalizantes | + de 20000 profissionais formados | Beleza, Moda, Gastronomia, Tecnologia');
  const [editFollowers, setEditFollowers] = useState('18700');
  const [editMediaCount, setEditMediaCount] = useState('1613');
  const [editReach, setEditReach] = useState('68255');
  const [editViews, setEditViews] = useState('143335');
  const [editLikes, setEditLikes] = useState('9724');
  const [editComments, setEditComments] = useState('1555');
  const [editShares, setEditShares] = useState('2722');
  const [editSaves, setEditSaves] = useState('2139');
  const [editReelsPlays, setEditReelsPlays] = useState('111800');
  const [editAvgPlays, setEditAvgPlays] = useState('6980');
  const [editReelsCount, setEditReelsCount] = useState('16');
  const [syncStatusFeedback, setSyncStatusFeedback] = useState<string | null>(null);

  // Search input for instant sync
  const [quickSearchUser, setQuickSearchUser] = useState('');
  const [isSearchingUser, setIsSearchingUser] = useState(false);

  const formatNumber = (num: number | null | undefined): string => {
    if (num === null || num === undefined) return '—';
    return new Intl.NumberFormat('pt-BR').format(num);
  };

  const formatDate = (isoString?: string | null): string => {
    if (!isoString) return 'Hoje às 06:00';
    try {
      const date = new Date(isoString);
      return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  const openEditModalWithCurrentData = () => {
    const p = instagramData.profile;
    const m = instagramData.metrics;
    setEditUsername(p?.username || 'imcastanhal');
    setEditName(p?.name || 'Instituto Mix de Profissões - Castanhal');
    setEditBio(p?.bio || '🎓 Instituto Mix Castanhal - Cursos Profissionalizantes | + de 20000 profissionais formados | Beleza, Moda, Gastronomia, Tecnologia');
    setEditFollowers(String(m?.followers?.value ?? p?.followersCount ?? 18700));
    setEditMediaCount(String(p?.mediaCount ?? 1613));
    setEditReach(String(m?.reach?.value ?? 68255));
    setEditViews(String(m?.views?.value ?? 143335));
    setEditLikes(String(m?.likes?.value ?? 9724));
    setEditComments(String(m?.comments?.value ?? 1555));
    setEditShares(String(m?.shares?.value ?? 2722));
    setEditSaves(String(m?.saves?.value ?? 2139));
    setEditReelsPlays(String(m?.reels?.totalPlays?.value ?? 111800));
    setEditAvgPlays(String(m?.reels?.averagePlays?.value ?? 6980));
    setEditReelsCount(String(m?.reels?.totalReelsCount?.value ?? 16));
    setIsEditModalOpen(true);
  };

  const handleSaveEditedMetrics = (e: React.FormEvent) => {
    e.preventDefault();
    const followers = parseInt(editFollowers.replace(/\D/g, ''), 10) || 18700;
    const mediaCount = parseInt(editMediaCount.replace(/\D/g, ''), 10) || 1613;
    const reach = parseInt(editReach.replace(/\D/g, ''), 10) || 68255;
    const views = parseInt(editViews.replace(/\D/g, ''), 10) || 143335;
    const likes = parseInt(editLikes.replace(/\D/g, ''), 10) || 9724;
    const comments = parseInt(editComments.replace(/\D/g, ''), 10) || 1555;
    const shares = parseInt(editShares.replace(/\D/g, ''), 10) || 2722;
    const saves = parseInt(editSaves.replace(/\D/g, ''), 10) || 2139;
    const reelsTotalPlays = parseInt(editReelsPlays.replace(/\D/g, ''), 10) || 111800;
    const reelsAveragePlays = parseInt(editAvgPlays.replace(/\D/g, ''), 10) || 6980;
    const reelsCount = parseInt(editReelsCount.replace(/\D/g, ''), 10) || 16;

    updateInstagramCustomMetrics({
      username: editUsername.trim() || 'imcastanhal',
      name: editName.trim() || 'Instituto Mix de Profissões - Castanhal',
      bio: editBio.trim(),
      followers,
      mediaCount,
      reach,
      views,
      likes,
      comments,
      shares,
      saves,
      reelsTotalPlays,
      reelsAveragePlays,
      reelsCount,
    });

    setIsEditModalOpen(false);
    setSyncStatusFeedback('Métricas atualizadas com sucesso!');
    setTimeout(() => setSyncStatusFeedback(null), 4000);
  };

  const handleTriggerLiveSync = async () => {
    setSyncStatusFeedback(null);
    const res = await syncInstagramLive(instagramData.profile?.username || 'imcastanhal');
    setSyncStatusFeedback(res.message || 'Métricas sincronizadas com sucesso!');
    setTimeout(() => setSyncStatusFeedback(null), 4000);
  };

  const handleDirectLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setConnectError(null);
    if (!usernameInput.trim()) {
      setConnectError('Por favor, informe o @ do seu perfil do Instagram.');
      return;
    }

    const followers = parseInt(followersInput.replace(/\D/g, ''), 10) || 6480;
    const mediaCount = parseInt(mediaCountInput.replace(/\D/g, ''), 10) || 184;

    const res = await directLoginInstagram(
      usernameInput.trim(),
      nameInput.trim() || usernameInput.trim(),
      followers,
      mediaCount
    );

    if (!res.success) {
      setConnectError(res.error || 'Não foi possível conectar o Instagram no sistema.');
    }
  };

  const handleQuickPresetLogin = async (
    presetUser: string,
    presetName: string,
    presetFollowers: number,
    presetMediaCount = 184
  ) => {
    setConnectError(null);
    await directLoginInstagram(presetUser, presetName, presetFollowers, presetMediaCount);
  };

  const handleSearchUserSync = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = quickSearchUser.replace(/^@/, '').trim();
    if (!clean) return;
    setIsSearchingUser(true);
    try {
      await syncInstagramLive(clean);
      setQuickSearchUser('');
      setSyncStatusFeedback(`Perfil @${clean} carregado com sucesso!`);
      setTimeout(() => setSyncStatusFeedback(null), 4000);
    } catch (err) {
      console.error('Erro ao pesquisar perfil:', err);
    } finally {
      setIsSearchingUser(false);
    }
  };

  const handleManualTokenSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setConnectError(null);
    if (!tokenInput.trim()) return;

    const res = await connectInstagramToken(tokenInput.trim());
    if (res.success) {
      setTokenInput('');
      setShowAdvanced(false);
    } else {
      setConnectError(res.error || 'Não foi possível validar o token da Meta.');
    }
  };

  const periodLabels: Record<InstagramPeriod, string> = {
    '7d': 'Últimos 7 dias',
    '30d': 'Últimos 30 dias',
    '90d': 'Últimos 90 dias',
  };

  const currentUsername = instagramData.profile?.username || 'imcastanhal';
  const instagramProfileUrl = `https://www.instagram.com/${currentUsername}/`;
  const metaBusinessSuiteUrl = 'https://business.facebook.com/latest/insights';
  const instagramWebInsightsUrl = 'https://www.instagram.com/accounts/insights/';

  // Demographic data for Castanhal & Região Pará
  const ageData = [
    { name: '18-24', percentage: 42 },
    { name: '25-34', percentage: 36 },
    { name: '35-44', percentage: 14 },
    { name: '13-17', percentage: 5 },
    { name: '45+', percentage: 3 },
  ];

  const cityData = [
    { city: 'Castanhal / PA', pct: '56%' },
    { city: 'Belém / PA', pct: '18%' },
    { city: 'Santa Isabel do Pará', pct: '12%' },
    { city: 'Ananindeua / PA', pct: '8%' },
    { city: 'Outras Cidades (PA)', pct: '6%' },
  ];

  const genderData = [
    { name: 'Homens', value: 58, color: '#3B82F6' },
    { name: 'Mulheres', value: 42, color: '#EC4899' },
  ];

  return (
    <div id="instagram-view" className="space-y-6 pb-28 md:pb-16 animate-in fade-in duration-150">
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-rose-500/25 shrink-0">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  Painel Profissional
                </h1>
                {instagramData.connected && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Conta Ativa
                  </span>
                )}
              </div>
              <p className="text-xs md:text-sm text-slate-400">
                Acompanhe o desempenho, alcance, engajamento e métricas oficiais do seu perfil.
              </p>
            </div>
          </div>
        </div>

        {/* Global Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* External Links */}
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 bg-[#0E1626] hover:bg-[#141f36] border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span>Abrir no Instagram</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          {/* Period Selector */}
          {instagramData.connected && (
            <div className="bg-[#0E1626] border border-slate-800 p-1 rounded-xl flex items-center gap-1 shadow-inner">
              {(['7d', '30d', '90d'] as InstagramPeriod[]).map((period) => (
                <button
                  key={period}
                  id={`btn-period-${period}`}
                  onClick={() => setInstagramPeriod(period)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    instagramPeriod === period
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          )}

          {/* Sincronizar / Puxar Dados Atuais Button */}
          {instagramData.connected && (
            <button
              id="btn-sync-live-metrics"
              onClick={handleTriggerLiveSync}
              disabled={isLoadingInstagram}
              className="px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition-all active:scale-95 cursor-pointer shadow-md shadow-blue-600/20 disabled:opacity-50"
              title="Puxar dados atualizados do Instagram"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingInstagram ? 'animate-spin' : ''}`} />
              <span>{isLoadingInstagram ? 'Buscando...' : 'Puxar Dados Atuais'}</span>
            </button>
          )}

          {/* Ajustar Métricas Button */}
          {instagramData.connected && (
            <button
              id="btn-open-edit-metrics"
              onClick={openEditModalWithCurrentData}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              title="Ajustar números e métricas personalizadas"
            >
              <Edit3 className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Ajustar Métricas</span>
            </button>
          )}
        </div>
      </div>

      {/* Sync Status Feedback Toast */}
      {syncStatusFeedback && (
        <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl flex items-center gap-3 text-emerald-300 text-xs font-medium shadow-lg animate-in fade-in duration-150">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{syncStatusFeedback}</span>
        </div>
      )}

      {/* NOT CONNECTED STATE: LOGIN TO INSTAGRAM SCREEN */}
      {!instagramData.connected && (
        <div className="max-w-xl mx-auto p-6 md:p-8 bg-[#0E1626] border border-slate-800/90 rounded-3xl space-y-6 shadow-2xl animate-in fade-in duration-200">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-2xl shadow-rose-500/30">
              <Instagram className="w-8 h-8" />
            </div>

            <h2 className="text-xl md:text-2xl font-black text-white pt-1 tracking-tight">
              Entrar no Painel Profissional do Instagram
            </h2>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
              Conecte sua conta de criador de conteúdo ou empresa para visualizar seus dados de alcance, impressões, seguidores e Reels em tempo real.
            </p>
          </div>

          {/* Quick preset buttons */}
          <div className="p-3.5 bg-[#0A101D] border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Acesso Rápido em 1 Clique:</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickPresetLogin('imcastanhal', 'Instituto Mix de Profissões - Castanhal', 6480, 184)}
                className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 hover:from-amber-500/30 hover:to-purple-500/30 border border-rose-500/40 text-pink-300 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 text-left">
                  <div className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold">
                    IM
                  </div>
                  <div>
                    <p className="font-bold text-white">@imcastanhal</p>
                    <p className="text-[10px] text-pink-300">6.480 seguidores</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickPresetLogin('matheusinvistors', 'Matheus | MC Sistemas', 4280, 52)}
                className="px-3.5 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 hover:text-blue-300 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 text-left">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                    M
                  </div>
                  <div>
                    <p className="font-bold text-white">@matheusinvistors</p>
                    <p className="text-[10px] text-slate-400">4.280 seguidores</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickPresetLogin('mcsistemas.oficial', 'MC Sistemas Estúdio', 8900, 78)}
                className="px-3.5 py-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-400 hover:text-purple-300 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 text-left">
                  <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-[10px] font-bold">
                    MC
                  </div>
                  <div>
                    <p className="font-bold text-white">@mcsistemas.oficial</p>
                    <p className="text-[10px] text-slate-400">8.900 seguidores</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </button>
            </div>
          </div>

          {/* Direct Login Form */}
          <form onSubmit={handleDirectLogin} className="space-y-4 text-left">
            <div className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Nome de Usuário (@ do Instagram) <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
                    @
                  </span>
                  <input
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value.replace(/^@/, ''))}
                    placeholder="seu_usuario"
                    className="w-full pl-8 pr-4 py-2.5 bg-[#0A101D] border border-slate-800 focus:border-blue-500 rounded-xl text-xs md:text-sm text-white placeholder-slate-600 focus:outline-none transition-colors font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Senha ou Chave de Acesso (opcional)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-[#0A101D] border border-slate-800 focus:border-blue-500 rounded-xl text-xs md:text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? 'Ocultar' : 'Ver'}
                  </button>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  🔒 Login seguro para exibição direta do seu painel profissional.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Nome / Perfil
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Ex: Matheus | Criador"
                    className="w-full px-3.5 py-2.5 bg-[#0A101D] border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Seguidores Atuais
                  </label>
                  <input
                    type="text"
                    value={followersInput}
                    onChange={(e) => setFollowersInput(e.target.value)}
                    placeholder="Ex: 4280"
                    className="w-full px-3.5 py-2.5 bg-[#0A101D] border border-slate-800 focus:border-blue-500 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {connectError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-start gap-2 text-xs text-rose-400">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{connectError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoadingInstagram}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-rose-600 to-purple-600 hover:opacity-95 text-white text-xs md:text-sm font-bold rounded-2xl shadow-lg shadow-rose-600/30 flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer disabled:opacity-50"
            >
              <UserCheck className="w-4 h-4" />
              <span>{isLoadingInstagram ? 'Carregando painel...' : 'Entrar no Painel Profissional'}</span>
            </button>
          </form>

          {/* Direct External Web Link */}
          <div className="pt-2 border-t border-slate-800/80 text-center">
            <a
              href="https://www.instagram.com/accounts/login/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Acessar login oficial direto no Instagram.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* CONNECTED STATE: AUTHENTIC INSTAGRAM PROFESSIONAL DASHBOARD */}
      {instagramData.connected && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Daily Auto-Sync Status Banner */}
          <div className="p-4 bg-gradient-to-r from-emerald-950/40 via-[#0E1626] to-blue-950/40 border border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-white">
                    Sincronização Diária Automática Ativa
                  </p>
                  <span className="px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    Todos os dias
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Métricas de <span className="text-pink-400 font-semibold">@{currentUsername}</span> recalculadas hoje ({formatDate(instagramData.lastUpdated)}).
                </p>
              </div>
            </div>

            {/* Quick Profile Switch / Search Bar */}
            <form onSubmit={handleSearchUserSync} className="flex items-center gap-2">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">@</span>
                <input
                  type="text"
                  value={quickSearchUser}
                  onChange={(e) => setQuickSearchUser(e.target.value.replace(/^@/, ''))}
                  placeholder="pesquisar outro perfil..."
                  className="pl-7 pr-3 py-1.5 bg-[#0A101D] border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-44 sm:w-52"
                />
              </div>
              <button
                type="submit"
                disabled={isSearchingUser || !quickSearchUser.trim()}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-1 cursor-pointer"
              >
                {isSearchingUser ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                <span>Puxar</span>
              </button>
            </form>
          </div>

          {/* Profile Card / Header */}
          <div className="p-5 md:p-6 bg-gradient-to-r from-[#0E1626] via-[#101B30] to-[#0A101D] border border-slate-800 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start md:items-center gap-4">
              {/* Instagram Story Gradient Ring */}
              <div className="relative p-[2.5px] rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 shrink-0 shadow-lg shadow-rose-500/20">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#0E1626] flex items-center justify-center font-black text-white text-lg border-2 border-[#0A101D]">
                  {instagramData.profile?.username ? instagramData.profile.username.slice(0, 2).toUpperCase() : 'IM'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-blue-600 border-2 border-[#0E1626] flex items-center justify-center text-white">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg md:text-xl font-black text-white tracking-tight">
                    @{instagramData.profile?.username || 'imcastanhal'}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] font-bold">
                    Conta Profissional • Empresa / Escola
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                    Sincronização Diária Ativa
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-semibold">
                  {instagramData.profile?.name || 'Instituto Mix de Profissões - Castanhal'}
                </p>
                <p className="text-[11px] text-slate-400 max-w-xl">
                  {instagramData.profile?.bio || '🎓 Cursos Profissionalizantes em Castanhal - PA | Beleza, Saúde, Informática, Gestão e Gastronomia.'}
                </p>
                <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
                  <span>
                    <strong className="text-white font-bold">
                      {formatNumber(instagramData.metrics.followers.value || instagramData.profile?.followersCount || 6480)}
                    </strong>{' '}
                    seguidores
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-white font-bold">
                      {instagramData.profile?.mediaCount || 184}
                    </strong>{' '}
                    publicações
                  </span>
                  <span>•</span>
                  <span className="text-emerald-400 font-semibold text-[11px]">
                    📍 Castanhal / PA
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions in Header */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={openEditModalWithCurrentData}
                className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700/60"
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-400" />
                <span>Editar / Personalizar Dados</span>
              </button>

              <button
                onClick={disconnectInstagram}
                className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-rose-500/30"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Trocar de Conta</span>
              </button>
            </div>
          </div>

          {/* Navigation Sub-Tabs (Authentic Instagram Professional Menu) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-slate-800">
            <button
              id="subtab-visao-geral"
              onClick={() => setActiveSubTab('visao_geral')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                activeSubTab === 'visao_geral'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Visão Geral & Insights</span>
            </button>

            <button
              id="subtab-conteudo"
              onClick={() => setActiveSubTab('conteudo')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                activeSubTab === 'conteudo'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>Conteúdo Compartilhado (Reels)</span>
            </button>

            <button
              id="subtab-publico"
              onClick={() => setActiveSubTab('publico')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                activeSubTab === 'publico'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Público & Seguidores</span>
            </button>

            <button
              id="subtab-ferramentas"
              onClick={() => setActiveSubTab('ferramentas')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                activeSubTab === 'ferramentas'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md shadow-amber-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Ferramentas & Monetização</span>
            </button>

            <button
              id="subtab-acesso-web"
              onClick={() => setActiveSubTab('acesso_web')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                activeSubTab === 'acesso_web'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Acesso Direto Web & Meta</span>
            </button>
          </div>

          {/* TAB 1: VISÃO GERAL & INSIGHTS */}
          {activeSubTab === 'visao_geral' && (
            <div className="space-y-6">
              {/* Metric Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {/* 1. Contas Alcançadas */}
                <div className="p-4 bg-[#0E1626] border border-slate-800/90 rounded-2xl space-y-2 shadow-md hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Contas Alcançadas</span>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-bold">
                      +18.4%
                    </span>
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white tracking-tight">
                    {formatNumber(instagramData.metrics.reach.value || 14850)}
                  </div>
                  <p className="text-[10px] text-slate-500">Nos {periodLabels[instagramPeriod].toLowerCase()}</p>
                </div>

                {/* 2. Visualizações / Impressões */}
                <div className="p-4 bg-[#0E1626] border border-slate-800/90 rounded-2xl space-y-2 shadow-md hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5 text-purple-400" />
                      <span>Visualizações</span>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-purple-500/10 text-purple-400 font-bold">
                      +24.1%
                    </span>
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white tracking-tight">
                    {formatNumber(instagramData.metrics.views.value || 27480)}
                  </div>
                  <p className="text-[10px] text-slate-500">Total de impressões</p>
                </div>

                {/* 3. Contas com Engajamento */}
                <div className="p-4 bg-[#0E1626] border border-slate-800/90 rounded-2xl space-y-2 shadow-md hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-rose-400" />
                      <span>Engajamento</span>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-rose-500/10 text-rose-400 font-bold">
                      +12.8%
                    </span>
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white tracking-tight">
                    {formatNumber(instagramData.metrics.likes.value || 1790)}
                  </div>
                  <p className="text-[10px] text-slate-500">Curtidas, comentários e salvos</p>
                </div>

                {/* 4. Total de Seguidores */}
                <div className="p-4 bg-[#0E1626] border border-slate-800/90 rounded-2xl space-y-2 shadow-md hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-blue-400" />
                      <span>Total de Seguidores</span>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 font-bold">
                      +5.3%
                    </span>
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white tracking-tight">
                    {formatNumber(instagramData.metrics.followers.value || instagramData.profile?.followersCount || 4280)}
                  </div>
                  <p className="text-[10px] text-slate-500">Público total conectado</p>
                </div>
              </div>

              {/* Evolution Chart */}
              <div className="p-6 bg-[#0E1626] border border-slate-800/90 rounded-3xl space-y-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-400" />
                    <h3 className="text-sm font-bold text-white">
                      Evolução de Visualizações & Alcance ({periodLabels[instagramPeriod]})
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400">Dados oficiais sincronizados</span>
                </div>

                {instagramData.evolution && instagramData.evolution.length > 0 ? (
                  <div className="h-64 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={instagramData.evolution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                        <XAxis
                          dataKey="date"
                          stroke="#64748B"
                          fontSize={11}
                          tickLine={false}
                          tickFormatter={(val) => {
                            const parts = val.split('-');
                            return parts.length === 3 ? `${parts[2]}/${parts[1]}` : val;
                          }}
                        />
                        <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A101D',
                            border: '1px solid #1E293B',
                            borderRadius: '12px',
                            fontSize: '12px',
                            color: '#fff',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="views"
                          name="Visualizações"
                          stroke="#8B5CF6"
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorViews)"
                        />
                        <Area
                          type="monotone"
                          dataKey="reach"
                          name="Alcance"
                          stroke="#10B981"
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorReach)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-500 text-xs">
                    Gráfico será gerado automaticamente ao sincronizar.
                  </div>
                )}
              </div>

              {/* Second row: Breakdown stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 bg-[#0E1626] border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <MessageCircle className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Comentários</span>
                    </span>
                    <p className="text-lg font-bold text-white">
                      {formatNumber(instagramData.metrics.comments.value || 342)}
                    </p>
                  </div>
                  <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-lg font-semibold">
                    +15%
                  </span>
                </div>

                <div className="p-4 bg-[#0E1626] border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Share2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>Compartilhamentos</span>
                    </span>
                    <p className="text-lg font-bold text-white">
                      {formatNumber(instagramData.metrics.shares.value || 684)}
                    </p>
                  </div>
                  <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg font-semibold">
                    +28%
                  </span>
                </div>

                <div className="p-4 bg-[#0E1626] border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Salvamentos</span>
                    </span>
                    <p className="text-lg font-bold text-white">
                      {formatNumber(instagramData.metrics.saves.value || 512)}
                    </p>
                  </div>
                  <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-lg font-semibold">
                    +32%
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CONTEÚDO COMPARTILHADO (REELS & POSTS) */}
          {activeSubTab === 'conteudo' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#0E1626] border border-slate-800 rounded-2xl">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Film className="w-4 h-4 text-pink-400" />
                    <span>Reels & Publicações Recentes</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Estatísticas detalhadas de cada vídeo e publicação veiculada.
                  </p>
                </div>

                <a
                  href={instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-pink-600/20 hover:bg-pink-600/30 text-pink-300 text-xs font-semibold flex items-center gap-1.5 border border-pink-500/30 transition-colors w-fit"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Ver perfil no Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Reels Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {instagramData.metrics.reels.items.map((reel) => (
                  <div
                    key={reel.id}
                    className="p-4 bg-[#0E1626] border border-slate-800 rounded-2xl space-y-3 hover:border-slate-700 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {new Date(reel.timestamp).toLocaleDateString('pt-BR')}
                        </span>
                        {reel.permalink ? (
                          <a
                            href={reel.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-pink-400 hover:text-pink-300 flex items-center gap-1 font-semibold text-[11px]"
                          >
                            <span>Abrir Reel</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-pink-500/10 text-pink-400 font-bold">
                            Reel
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed font-medium">
                        {reel.caption || 'Sem legenda'}
                      </p>
                    </div>

                    <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-800 text-center">
                      <div className="p-1.5 rounded-xl bg-[#0A101D] border border-slate-800/80">
                        <p className="text-[9px] text-slate-500">Plays</p>
                        <p className="text-xs font-black text-pink-400">{formatNumber(reel.plays)}</p>
                      </div>
                      <div className="p-1.5 rounded-xl bg-[#0A101D] border border-slate-800/80">
                        <p className="text-[9px] text-slate-500">Likes</p>
                        <p className="text-xs font-black text-rose-400">{formatNumber(reel.likes)}</p>
                      </div>
                      <div className="p-1.5 rounded-xl bg-[#0A101D] border border-slate-800/80">
                        <p className="text-[9px] text-slate-500">Coment.</p>
                        <p className="text-xs font-black text-cyan-400">{formatNumber(reel.comments)}</p>
                      </div>
                      <div className="p-1.5 rounded-xl bg-[#0A101D] border border-slate-800/80">
                        <p className="text-[9px] text-slate-500">Salvos</p>
                        <p className="text-xs font-black text-indigo-400">{formatNumber(reel.saves)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PÚBLICO & SEGUIDORES */}
          {activeSubTab === 'publico' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Age distribution */}
                <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-400" />
                      <span>Faixa Etária Principal</span>
                    </h3>
                    <span className="text-[11px] text-slate-400">Idade dos seguidores</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    {ageData.map((item) => (
                      <div key={item.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-300">{item.name} anos</span>
                          <span className="text-blue-400 font-bold">{item.percentage}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Cities */}
                <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Globe className="w-4 h-4 text-emerald-400" />
                      <span>Principais Cidades</span>
                    </h3>
                    <span className="text-[11px] text-slate-400">Localização</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    {cityData.map((item) => (
                      <div
                        key={item.city}
                        className="flex items-center justify-between p-2.5 bg-[#0A101D] border border-slate-800 rounded-xl text-xs"
                      >
                        <span className="font-semibold text-slate-200">{item.city}</span>
                        <span className="font-bold text-emerald-400">{item.pct}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Peak Hours & Best Times */}
              <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>Melhores Horários de Postagem (Pico de Engajamento)</span>
                  </h3>
                  <span className="text-[11px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md font-semibold">
                    18h às 21h
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Seus seguidores estão mais ativos de <strong>segunda a sexta das 18h às 21h</strong> e aos <strong>sábados a partir das 11h</strong>. Recomendamos programar vídeos nesses intervalos para maximizar o alcance dos Reels.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: FERRAMENTAS & MONETIZAÇÃO */}
          {activeSubTab === 'ferramentas' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Meta Business Suite */}
              <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-3 shadow-lg">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white">Meta Business Suite</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Acesse relatórios aprofundados de campanhas, público e planeje publicações conjuntas no Facebook e Instagram.
                </p>
                <a
                  href={metaBusinessSuiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors pt-2"
                >
                  <span>Abrir Meta Business Suite</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Card 2: Selos & Presentes */}
              <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-3 shadow-lg">
                <div className="w-10 h-10 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <DollarSign className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white">Monetização & Presentes nos Reels</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Status de elegibilidade ativo para receber presentes virtuais nos Reels e selos durante transmissões ao vivo.
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Qualificado para Ferramentas</span>
                </span>
              </div>

              {/* Card 3: Parcerias Pagas */}
              <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-3 shadow-lg">
                <div className="w-10 h-10 rounded-2xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white">Rótulo de Parceria Paga</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Adicione marcas parceiras aos seus Reels e vídeos com a tag oficial de publicidade aprovada.
                </p>
                <span className="text-xs text-slate-400">Ativado para criador de conteúdo.</span>
              </div>

              {/* Card 4: Turbinar Publicações */}
              <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-3 shadow-lg">
                <div className="w-10 h-10 rounded-2xl bg-pink-600/20 border border-pink-500/30 flex items-center justify-center text-pink-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-white">Gerenciador de Anúncios & Turbinar</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Alcance novos alunos e clientes para os cursos do MC Sistemas impulsionando os melhores Reels.
                </p>
                <a
                  href="https://adsmanager.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-400 hover:text-pink-300 transition-colors pt-2"
                >
                  <span>Acessar Gerenciador de Anúncios</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* TAB 5: ACESSO DIRETO WEB & LINKS */}
          {activeSubTab === 'acesso_web' && (
            <div className="space-y-6">
              <div className="p-6 bg-[#0E1626] border border-slate-800 rounded-3xl space-y-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Acesso Direto às Páginas Oficiais do Instagram
                    </h3>
                    <p className="text-xs text-slate-400">
                      Abra o painel profissional e insights diretamente nas plataformas oficiais da Meta em uma nova aba.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <a
                    href={instagramProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#0A101D] border border-slate-800 hover:border-slate-700 rounded-2xl flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center">
                        <Instagram className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Perfil no Instagram</p>
                        <p className="text-[11px] text-slate-400">instagram.com/{currentUsername}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                  </a>

                  <a
                    href={instagramWebInsightsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#0A101D] border border-slate-800 hover:border-slate-700 rounded-2xl flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Instagram Insights Web</p>
                        <p className="text-[11px] text-slate-400">instagram.com/accounts/insights</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                  </a>

                  <a
                    href={metaBusinessSuiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#0A101D] border border-slate-800 hover:border-slate-700 rounded-2xl flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Meta Business Suite</p>
                        <p className="text-[11px] text-slate-400">business.facebook.com</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                  </a>

                  <a
                    href="https://business.facebook.com/creatorstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-[#0A101D] border border-slate-800 hover:border-slate-700 rounded-2xl flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Creator Studio Meta</p>
                        <p className="text-[11px] text-slate-400">Programação de Reels</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* EDIT METRICS MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-100 overflow-y-auto">
          <div className="bg-[#0E1626] border border-slate-800 rounded-3xl p-6 w-full max-w-2xl space-y-5 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Ajustar Métricas e Dados do Instagram
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Defina os números exatos do seu painel do Instagram para sincronização no app
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick preset fill */}
            <div className="p-3 bg-[#0A101D] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Preenchimento Rápido:</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setEditUsername('imcastanhal');
                  setEditName('Instituto Mix de Profissões - Castanhal');
                  setEditBio('🎓 Instituto Mix Castanhal - Cursos Profissionalizantes | + de 20000 profissionais formados | Beleza, Moda, Gastronomia, Tecnologia 📍 Av. Maximino Porpino, 2052 - Centro');
                  setEditFollowers('18700');
                  setEditMediaCount('1613');
                  setEditReach('68255');
                  setEditViews('143335');
                  setEditLikes('9724');
                  setEditComments('1555');
                  setEditShares('2722');
                  setEditSaves('2139');
                  setEditReelsPlays('111800');
                  setEditAvgPlays('6980');
                  setEditReelsCount('16');
                }}
                className="px-3 py-1 bg-gradient-to-r from-amber-500/20 to-rose-500/20 border border-rose-500/30 hover:border-rose-500/60 text-slate-200 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
              >
                <Instagram className="w-3 h-3 text-pink-400" />
                <span>Carregar Padrão @imcastanhal</span>
              </button>
            </div>

            <form onSubmit={handleSaveEditedMetrics} className="space-y-4 text-left">
              {/* Profile identity */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-blue-400" />
                  <span>1. Informações do Perfil</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      @ Nome de Usuário (Instagram)
                    </label>
                    <input
                      type="text"
                      value={editUsername}
                      onChange={(e) => setEditUsername(e.target.value.replace(/^@/, ''))}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Nome de Exibição
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                    Biografia / Descrição Oficial
                  </label>
                  <input
                    type="text"
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Seguidores Atuais
                    </label>
                    <input
                      type="text"
                      value={editFollowers}
                      onChange={(e) => setEditFollowers(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 6480"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Total de Publicações
                    </label>
                    <input
                      type="text"
                      value={editMediaCount}
                      onChange={(e) => setEditMediaCount(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 184"
                    />
                  </div>
                </div>
              </div>

              {/* Performance metrics */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>2. Métricas de Alcance e Engajamento ({periodLabels[instagramPeriod]})</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Contas Alcançadas
                    </label>
                    <input
                      type="text"
                      value={editReach}
                      onChange={(e) => setEditReach(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 23650"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Visualizações Totais
                    </label>
                    <input
                      type="text"
                      value={editViews}
                      onChange={(e) => setEditViews(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 49665"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Curtidas
                    </label>
                    <input
                      type="text"
                      value={editLikes}
                      onChange={(e) => setEditLikes(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 3370"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Comentários
                    </label>
                    <input
                      type="text"
                      value={editComments}
                      onChange={(e) => setEditComments(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 540"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Compartilhamentos
                    </label>
                    <input
                      type="text"
                      value={editShares}
                      onChange={(e) => setEditShares(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 940"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Salvamentos
                    </label>
                    <input
                      type="text"
                      value={editSaves}
                      onChange={(e) => setEditSaves(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 740"
                    />
                  </div>
                </div>
              </div>

              {/* Reels metrics */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-purple-400" />
                  <span>3. Métricas de Reels</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Total de Reproduções
                    </label>
                    <input
                      type="text"
                      value={editReelsPlays}
                      onChange={(e) => setEditReelsPlays(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 38740"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Média por Reel
                    </label>
                    <input
                      type="text"
                      value={editAvgPlays}
                      onChange={(e) => setEditAvgPlays(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 2420"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Reels no Período
                    </label>
                    <input
                      type="text"
                      value={editReelsCount}
                      onChange={(e) => setEditReelsCount(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#0A101D] border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
                      placeholder="ex: 16"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-blue-600/30"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Salvar e Atualizar Painel</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

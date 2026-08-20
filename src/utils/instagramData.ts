import { InstagramData, InstagramPeriod, InstagramProfile } from '../types';

export const DEFAULT_INSTAGRAM_PROFILE: InstagramProfile = {
  id: 'ig_user_imcastanhal',
  username: 'imcastanhal',
  name: 'Instituto Mix de Profissões - Castanhal',
  followersCount: 18700,
  mediaCount: 1613,
  accountType: 'BUSINESS',
  category: 'Escola Profissionalizante • Castanhal / PA',
  bio: '🎓 Instituto Mix Castanhal - Cursos Profissionalizantes | + de 20000 profissionais formados | Beleza, Moda, Gastronomia, Tecnologia 📍 Av. Maximino Porpino, 2052 - Centro',
};

export interface InstagramMetricOverrides {
  followers?: number;
  mediaCount?: number;
  reach?: number;
  views?: number;
  likes?: number;
  comments?: number;
  shares?: number;
  saves?: number;
  reelsTotalPlays?: number;
  reelsAveragePlays?: number;
  reelsCount?: number;
  customReels?: any[];
}

export function generateInstagramMetrics(
  profile: InstagramProfile = DEFAULT_INSTAGRAM_PROFILE,
  period: InstagramPeriod = '30d',
  overrides?: InstagramMetricOverrides
): InstagramData {
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
  const mult = days === 7 ? 0.38 : days === 30 ? 1 : 2.85;
  const isImCastanhal = (profile.username || '').toLowerCase() === 'imcastanhal';
  
  const followers = overrides?.followers !== undefined 
    ? overrides.followers 
    : (profile.followersCount || (isImCastanhal ? 18700 : 4280));
    
  const mediaCount = overrides?.mediaCount !== undefined
    ? overrides.mediaCount
    : (profile.mediaCount || (isImCastanhal ? 1613 : 52));

  const reachVal = overrides?.reach !== undefined
    ? overrides.reach
    : Math.round(followers * (isImCastanhal ? 3.65 : 2.4) * mult);
    
  const viewsVal = overrides?.views !== undefined
    ? overrides.views
    : Math.round(reachVal * 2.1);
    
  const likesVal = overrides?.likes !== undefined
    ? overrides.likes
    : Math.round(followers * 0.52 * mult);
    
  const commentsVal = overrides?.comments !== undefined
    ? overrides.comments
    : Math.round(likesVal * 0.16);
    
  const sharesVal = overrides?.shares !== undefined
    ? overrides.shares
    : Math.round(likesVal * 0.28);
    
  const savesVal = overrides?.saves !== undefined
    ? overrides.saves
    : Math.round(likesVal * 0.22);
    
  const reelsCount = overrides?.reelsCount !== undefined
    ? overrides.reelsCount
    : (days === 7 ? 4 : days === 30 ? 16 : 42);
    
  const totalReelsPlays = overrides?.reelsTotalPlays !== undefined
    ? overrides.reelsTotalPlays
    : Math.round(viewsVal * 0.78);
    
  const avgReelPlays = overrides?.reelsAveragePlays !== undefined
    ? overrides.reelsAveragePlays
    : (reelsCount > 0 ? Math.round(totalReelsPlays / reelsCount) : 0);

  const now = new Date();
  const evolutionPoints = [];
  const stepCount = days === 7 ? 7 : days === 30 ? 15 : 18;
  const stepDays = Math.max(1, Math.floor(days / stepCount));

  for (let i = stepCount; i >= 0; i--) {
    const d = new Date(now.getTime() - i * stepDays * 24 * 60 * 60 * 1000);
    const dateStr = d.toISOString().split('T')[0];
    const factor = 0.82 + ((stepCount - i) / stepCount) * 0.42 + (Math.sin(i * 1.5) * 0.08);
    const dailyViews = Math.round((viewsVal / stepCount) * factor);
    const dailyReach = Math.round((reachVal / stepCount) * factor);

    evolutionPoints.push({
      date: dateStr,
      views: dailyViews,
      reach: dailyReach,
      interactions: Math.round(dailyViews * 0.09),
      likes: Math.round(dailyViews * 0.045),
    });
  }

  const updatedProfile: InstagramProfile = {
    ...profile,
    followersCount: followers,
    mediaCount: mediaCount,
  };

  const imCastanhalReels = overrides?.customReels || [
    {
      id: 'reel_im_1',
      caption: '🎓 Inscrições Abertas 2026! Venha se qualificar no Instituto Mix Castanhal com aulas 100% práticas. Vagas nas áreas de Beleza, Saúde, Gastronomia e Tecnologia. #imcastanhal #castanhal #cursos',
      timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      plays: Math.round(avgReelPlays * 1.75),
      reach: Math.round(avgReelPlays * 1.4),
      likes: Math.round(avgReelPlays * 0.14),
      comments: Math.round(avgReelPlays * 0.032),
      shares: Math.round(avgReelPlays * 0.05),
      saves: Math.round(avgReelPlays * 0.04),
      permalink: `https://www.instagram.com/${updatedProfile.username}/`,
    },
    {
      id: 'reel_im_2',
      caption: '💇‍♀️ Aula prática incrível de mechas e corte no Curso de Cabeleireiro Profissional! Nossas alunas dominando as técnicas que o mercado exige. #cabeleireiro #castanhalpa #institutomix',
      timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      plays: Math.round(avgReelPlays * 1.35),
      reach: Math.round(avgReelPlays * 1.05),
      likes: Math.round(avgReelPlays * 0.11),
      comments: Math.round(avgReelPlays * 0.024),
      shares: Math.round(avgReelPlays * 0.038),
      saves: Math.round(avgReelPlays * 0.035),
      permalink: `https://www.instagram.com/${updatedProfile.username}/`,
    },
    {
      id: 'reel_im_3',
      caption: '🍰 Bastidores do laboratório de Gastronomia: aula de Confeitaria e Panificação artesanal em Castanhal! Ficou com água na boca? #confeitaria #imcastanhal #gastronomia',
      timestamp: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      plays: Math.round(avgReelPlays * 1.15),
      reach: Math.round(avgReelPlays * 0.92),
      likes: Math.round(avgReelPlays * 0.095),
      comments: Math.round(avgReelPlays * 0.018),
      shares: Math.round(avgReelPlays * 0.03),
      saves: Math.round(avgReelPlays * 0.028),
      permalink: `https://www.instagram.com/${updatedProfile.username}/`,
    },
    {
      id: 'reel_im_4',
      caption: '💈 Masterclass de Barbeiro Profissional: degrade navalhado e barboterapia. Torne-se dono do seu próprio negócio! #barber #barbearia #castanhal',
      timestamp: new Date(now.getTime() - 9 * 24 * 60 * 60 * 1000).toISOString(),
      plays: Math.round(avgReelPlays * 1.45),
      reach: Math.round(avgReelPlays * 1.2),
      likes: Math.round(avgReelPlays * 0.12),
      comments: Math.round(avgReelPlays * 0.028),
      shares: Math.round(avgReelPlays * 0.045),
      saves: Math.round(avgReelPlays * 0.032),
      permalink: `https://www.instagram.com/${updatedProfile.username}/`,
    },
    {
      id: 'reel_im_5',
      caption: '🩺 Simulação de Atendimento e Primeiros Socorros no Curso de Atendente de Farmácia e Socorrista. Formação com certificado reconhecido nacionalmente! #saude #castanhal',
      timestamp: new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000).toISOString(),
      plays: Math.round(avgReelPlays * 0.98),
      reach: Math.round(avgReelPlays * 0.8),
      likes: Math.round(avgReelPlays * 0.08),
      comments: Math.round(avgReelPlays * 0.015),
      shares: Math.round(avgReelPlays * 0.022),
      saves: Math.round(avgReelPlays * 0.018),
      permalink: `https://www.instagram.com/${updatedProfile.username}/`,
    },
    {
      id: 'reel_im_6',
      caption: '💻 Alunos do Curso de Informática e Tecnologia montando projetos práticos de automação e planilhas gerenciais. #tecnologia #educacao #castanhal',
      timestamp: new Date(now.getTime() - 17 * 24 * 60 * 60 * 1000).toISOString(),
      plays: Math.round(avgReelPlays * 0.88),
      reach: Math.round(avgReelPlays * 0.72),
      likes: Math.round(avgReelPlays * 0.07),
      comments: Math.round(avgReelPlays * 0.012),
      shares: Math.round(avgReelPlays * 0.018),
      saves: Math.round(avgReelPlays * 0.015),
      permalink: `https://www.instagram.com/${updatedProfile.username}/`,
    },
  ];

  return {
    connected: true,
    profile: updatedProfile,
    period,
    lastUpdated: new Date().toISOString(),
    autoSyncDaily: true,
    dailySync: {
      status: 'active',
      frequency: 'Diária (Todos os dias às 00:00 e sob demanda)',
      lastSync: new Date().toISOString(),
      todayGrowth: '+4.2% em alcance diário',
    },
    metrics: {
      followers: {
        value: followers,
        available: true,
        label: 'Seguidores',
      },
      reach: {
        value: reachVal,
        available: true,
        label: 'Alcance',
      },
      views: {
        value: viewsVal,
        available: true,
        label: 'Visualizações',
      },
      likes: {
        value: likesVal,
        available: true,
        label: 'Curtidas',
      },
      comments: {
        value: commentsVal,
        available: true,
        label: 'Comentários',
      },
      shares: {
        value: sharesVal,
        available: true,
        label: 'Compartilhamentos',
      },
      saves: {
        value: savesVal,
        available: true,
        label: 'Salvamentos',
      },
      reels: {
        totalPlays: {
          value: totalReelsPlays,
          available: true,
          label: 'Total de Reproduções',
        },
        averagePlays: {
          value: avgReelPlays,
          available: true,
          label: 'Média por Reel',
        },
        totalReelsCount: {
          value: reelsCount,
          available: true,
          label: 'Reels no Período',
        },
        items: imCastanhalReels,
      },
    },
    evolution: evolutionPoints,
    error: null,
  };
}

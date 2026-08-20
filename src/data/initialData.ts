import { Video, CalendarEvent, Idea, UserSettings, CourseClass } from '../types';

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

export const initialClasses: CourseClass[] = [
  // SEGUNDA - MANHÃ
  {
    id: 'cls-seg-m1',
    courseName: 'Barbearia',
    instructor: 'Willian',
    dayOfWeek: 'segunda',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-seg-m2',
    courseName: 'Nail Designer',
    instructor: 'Fabiola',
    dayOfWeek: 'segunda',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-seg-m3',
    courseName: 'Modelagem',
    instructor: 'Adriana',
    dayOfWeek: 'segunda',
    period: 'manha',
    time: '08:00 - 11:30',
  },

  // SEGUNDA - TARDE
  {
    id: 'cls-seg-t1',
    courseName: 'Informática',
    instructor: 'Thiago',
    dayOfWeek: 'segunda',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-seg-t2',
    courseName: 'Confeitaria',
    instructor: 'Aldenice',
    dayOfWeek: 'segunda',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-seg-t3',
    courseName: 'Massagem',
    instructor: 'Auzeny',
    dayOfWeek: 'segunda',
    period: 'tarde',
    time: '14:00 - 17:30',
  },

  // TERÇA - MANHÃ
  {
    id: 'cls-ter-m1',
    courseName: 'Maquiagem',
    instructor: 'Isabelle',
    dayOfWeek: 'terca',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-ter-m2',
    courseName: 'Nail Designer',
    instructor: 'Tarcila',
    dayOfWeek: 'terca',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-ter-m3',
    courseName: 'Corte e Costura',
    instructor: 'Adriana',
    dayOfWeek: 'terca',
    period: 'manha',
    time: '08:00 - 11:30',
  },

  // TERÇA - TARDE
  {
    id: 'cls-ter-t1',
    courseName: 'Lash Designer',
    instructor: 'Anny',
    dayOfWeek: 'terca',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-ter-t2',
    courseName: 'Nail Designer',
    instructor: 'Fabíola',
    dayOfWeek: 'terca',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-ter-t3',
    courseName: 'Informática',
    instructor: 'Thiago',
    dayOfWeek: 'terca',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-ter-t4',
    courseName: 'Corte e Costura',
    instructor: 'Silvio',
    dayOfWeek: 'terca',
    period: 'tarde',
    time: '14:00 - 17:30',
  },

  // QUARTA - MANHÃ
  {
    id: 'cls-qua-m1',
    courseName: 'Cabeleireiro',
    instructor: 'Rose',
    dayOfWeek: 'quarta',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-qua-m2',
    courseName: 'Lash Designer',
    instructor: 'Anny',
    dayOfWeek: 'quarta',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-qua-m3',
    courseName: 'Massagem',
    instructor: 'Auzeny',
    dayOfWeek: 'quarta',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-qua-m4',
    courseName: 'Corte e Costura',
    instructor: 'Adriana',
    dayOfWeek: 'quarta',
    period: 'manha',
    time: '08:00 - 11:30',
  },

  // QUARTA - TARDE
  {
    id: 'cls-qua-t1',
    courseName: 'Corte e Costura',
    instructor: 'Silvio',
    dayOfWeek: 'quarta',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-qua-t2',
    courseName: 'Nail Designer',
    instructor: 'Tarcila',
    dayOfWeek: 'quarta',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-qua-t3',
    courseName: 'Lash Designer',
    instructor: 'Anny',
    dayOfWeek: 'quarta',
    period: 'tarde',
    time: '14:00 - 17:30',
  },

  // QUARTA - NOITE
  {
    id: 'cls-qua-n1',
    courseName: 'Massagem',
    instructor: 'Auzeny',
    dayOfWeek: 'quarta',
    period: 'noite',
    time: '18:30 - 21:30',
  },
  {
    id: 'cls-qua-n2',
    courseName: 'Barbearia',
    instructor: 'Willian',
    dayOfWeek: 'quarta',
    period: 'noite',
    time: '18:30 - 21:30',
  },
  {
    id: 'cls-qua-n3',
    courseName: 'Confeitaria',
    instructor: 'Cristina',
    dayOfWeek: 'quarta',
    period: 'noite',
    time: '18:30 - 21:30',
  },
  {
    id: 'cls-qua-n4',
    courseName: 'Barbearia',
    instructor: 'Adailson',
    dayOfWeek: 'quarta',
    period: 'noite',
    time: '18:30 - 21:30',
  },

  // QUINTA - MANHÃ
  {
    id: 'cls-qui-m1',
    courseName: 'Confeitaria',
    instructor: 'Cristina',
    dayOfWeek: 'quinta',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-qui-m2',
    courseName: 'Barbearia',
    instructor: 'Adailson',
    dayOfWeek: 'quinta',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-qui-m3',
    courseName: 'Lash Designer',
    instructor: 'Anny',
    dayOfWeek: 'quinta',
    period: 'manha',
    time: '08:00 - 11:30',
  },

  // QUINTA - TARDE
  {
    id: 'cls-qui-t1',
    courseName: 'Confeitaria',
    instructor: 'Cristina',
    dayOfWeek: 'quinta',
    period: 'tarde',
    time: '14:00 - 17:30',
  },

  // QUINTA - NOITE
  {
    id: 'cls-qui-n1',
    courseName: 'Informática',
    instructor: 'Thiago',
    dayOfWeek: 'quinta',
    period: 'noite',
    time: '18:30 - 21:30',
  },

  // SEXTA - MANHÃ
  {
    id: 'cls-sex-m1',
    courseName: 'Confeitaria',
    instructor: 'Aldenice',
    dayOfWeek: 'sexta',
    period: 'manha',
    time: '08:00 - 11:30',
  },

  // SÁBADO - MANHÃ
  {
    id: 'cls-sab-m1',
    courseName: 'Massagem',
    instructor: 'Auzeny',
    dayOfWeek: 'sabado',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-sab-m2',
    courseName: 'Informática',
    instructor: 'Thiago',
    dayOfWeek: 'sabado',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-sab-m3',
    courseName: 'Corte e Costura',
    instructor: 'Adriana',
    dayOfWeek: 'sabado',
    period: 'manha',
    time: '08:00 - 11:30',
  },
  {
    id: 'cls-sab-m4',
    courseName: 'Confeitaria',
    instructor: 'Cristina',
    dayOfWeek: 'sabado',
    period: 'manha',
    time: '08:00 - 11:30',
  },

  // SÁBADO - TARDE
  {
    id: 'cls-sab-t1',
    courseName: 'Confeitaria',
    instructor: 'Cristina',
    dayOfWeek: 'sabado',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-sab-t2',
    courseName: 'Massagem',
    instructor: 'Auzeny',
    dayOfWeek: 'sabado',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
  {
    id: 'cls-sab-t3',
    courseName: 'Corte e Costura',
    instructor: 'Adriana',
    dayOfWeek: 'sabado',
    period: 'tarde',
    time: '14:00 - 17:30',
  },
];

export const initialEvents: CalendarEvent[] = [
  // JANEIRO 2026
  {
    id: 'com-jan-1',
    title: 'Ano Novo / Confraternização Universal',
    date: '2026-01-01',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Metas de ano novo, planejamento de vídeos.',
  },
  {
    id: 'com-jan-2',
    title: 'Dia do Fotógrafo / Dia do Cabeleireiro',
    date: '2026-01-08',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Excelente para homenagear profissionais da beleza e foto.',
  },
  {
    id: 'com-jan-3',
    title: 'Dia do Confeiteiro',
    date: '2026-01-29',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Reels e vídeos dinâmicos de receitas e confeitaria.',
  },

  // FEVEREIRO 2026
  {
    id: 'com-fev-1',
    title: 'Carnaval',
    date: '2026-02-17',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Ações promocionais temáticas e penteados de carnaval.',
  },
  {
    id: 'com-fev-2',
    title: 'Dia do Barbeiro',
    date: '2026-02-28',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Vídeos de técnicas de corte, navalhado e barbearia.',
  },

  // MARÇO 2026
  {
    id: 'com-mar-1',
    title: 'Dia Internacional da Mulher',
    date: '2026-03-08',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Campanhas especiais, beleza e empoderamento.',
  },
  {
    id: 'com-mar-2',
    title: 'Dia da Costureira',
    date: '2026-03-12',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Modelagem, corte & costura e moda.',
  },
  {
    id: 'com-mar-3',
    title: 'Dia do Consumidor',
    date: '2026-03-15',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Promoções e ofertas imperdíveis.',
  },

  // ABRIL 2026
  {
    id: 'com-abr-1',
    title: 'Páscoa',
    date: '2026-04-05',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Campanhas de confeitaria, chocolates e cursos.',
  },
  {
    id: 'com-abr-2',
    title: 'Tiradentes',
    date: '2026-04-21',
    type: 'comemorativa',
    isStarred: true,
  },

  // MAIO 2026
  {
    id: 'com-mai-1',
    title: 'Dia do Trabalhador',
    date: '2026-05-01',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Profissões e capacitação profissional.',
  },
  {
    id: 'com-mai-2',
    title: 'Dia das Mães',
    date: '2026-05-10',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Uma das datas mais fortes para vendas e conteúdo.',
  },
  {
    id: 'com-mai-3',
    title: 'Dia do Massoterapeuta',
    date: '2026-05-25',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Massagem, relaxamento e bem-estar.',
  },

  // JUNHO 2026
  {
    id: 'com-jun-1',
    title: 'Dia dos Namorados',
    date: '2026-06-12',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Presentes, estética e campanhas românticas.',
  },
  {
    id: 'com-jun-2',
    title: 'Dia de São João / Festas Juninas',
    date: '2026-06-24',
    type: 'comemorativa',
    isStarred: true,
  },

  // JULHO 2026
  {
    id: 'com-jul-1',
    title: 'Dia do Comerciante',
    date: '2026-07-16',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-jul-2',
    title: 'Dia do Manicure / Pedicure',
    date: '2026-07-14',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Unhas perfeitas, nail art e tendências.',
  },

  // AGOSTO 2026
  {
    id: 'com-ago-1',
    title: 'Dia dos Pais',
    date: '2026-08-09',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Cortes masculinos, barbearia e presentes.',
  },
  {
    id: 'com-ago-2',
    title: 'Dia do Estudante',
    date: '2026-08-11',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Ótima data para reels de escolas, cursos e estudantes.',
  },
  {
    id: 'com-ago-3',
    title: 'Adesão do Pará',
    date: '2026-08-15',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-ago-4',
    title: 'Dia Mundial da Fotografia',
    date: '2026-08-19',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Ideal para post de bastidores e equipamentos de vídeo/foto.',
  },
  {
    id: 'com-ago-5',
    title: 'Dia do Folclore',
    date: '2026-08-22',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-ago-6',
    title: 'Dia do Soldado',
    date: '2026-08-25',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-ago-7',
    title: 'Dia do Nutricionista',
    date: '2026-08-31',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Vídeos para clínicas e profissionais de saúde.',
  },

  // SETEMBRO 2026
  {
    id: 'com-set-1',
    title: 'Dia da Independência do Brasil',
    date: '2026-09-07',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-set-2',
    title: 'Dia do Cliente',
    date: '2026-09-15',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Campanhas promocionais, gratidão e depoimentos.',
  },
  {
    id: 'com-set-3',
    title: 'Dia do Maquiador',
    date: '2026-09-21',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Make-up artística, beleza e tendências.',
  },

  // OUTUBRO 2026
  {
    id: 'com-out-1',
    title: 'Dia das Crianças / N. Sra. Aparecida',
    date: '2026-10-12',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-out-2',
    title: 'Dia dos Professores',
    date: '2026-10-15',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Homenagens a instrutores e educadores.',
  },
  {
    id: 'com-out-3',
    title: 'Dia do Profissional de Informática',
    date: '2026-10-19',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-out-4',
    title: 'Halloween',
    date: '2026-10-31',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Makes temáticas, doces e fantasias.',
  },

  // NOVEMBRO 2026
  {
    id: 'com-nov-1',
    title: 'Finados',
    date: '2026-11-02',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-nov-2',
    title: 'Proclamação da República',
    date: '2026-11-15',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-nov-3',
    title: 'Dia da Consciência Negra',
    date: '2026-11-20',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-nov-4',
    title: 'Black Friday',
    date: '2026-11-27',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Super promoções e megaprodução de vídeos de ofertas.',
  },

  // DEZEMBRO 2026
  {
    id: 'com-dez-1',
    title: 'Dia do Esteticista',
    date: '2026-12-12',
    type: 'comemorativa',
    isStarred: true,
  },
  {
    id: 'com-dez-2',
    title: 'Véspera de Natal & Natal',
    date: '2026-12-25',
    type: 'comemorativa',
    isStarred: true,
    notes: 'Mensagens natalinas e retrospectivas.',
  },
  {
    id: 'com-dez-3',
    title: 'Véspera de Ano Novo / Réveillon',
    date: '2026-12-31',
    type: 'comemorativa',
    isStarred: true,
  },
];

export const initialIdeas: Idea[] = [];


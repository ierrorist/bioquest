import { AchievementDefinition, DemoLearner } from '../types/bioquest';

export const DEMO_LEARNERS: DemoLearner[] = [
  {
    id: 'demo-1',
    name: { en: 'Dr. Mina Rahimi (Demo)', fa: 'مینا رحیمی (آزمایشی)' },
    track: { en: 'IBO Gold Cohort', fa: 'دوره المپیاد زیست‌شناسی' },
    weeklyXp: 340,
    totalXp: 1280,
    streakDays: 14,
    accuracy: 94,
    isDemo: true,
  },
  {
    id: 'demo-2',
    name: { en: 'Lucas Lindqvist (Demo)', fa: 'لوکاس لیندکوئیست (آزمایشی)' },
    track: { en: 'Cell & Genetics', fa: 'سلولی و ژنتیک' },
    weeklyXp: 265,
    totalXp: 940,
    streakDays: 9,
    accuracy: 89,
    isDemo: true,
  },
  {
    id: 'demo-3',
    name: { en: 'Sora Takahashi (Demo)', fa: 'سورا تاکاهاشی (آزمایشی)' },
    track: { en: 'Physiology Track', fa: 'گرایش فیزیولوژی' },
    weeklyXp: 190,
    totalXp: 610,
    streakDays: 6,
    accuracy: 86,
    isDemo: true,
  },
  {
    id: 'demo-4',
    name: { en: 'Amirhossein Kiani (Demo)', fa: 'امیرحسین کیانی (آزمایشی)' },
    track: { en: 'Ecology & Botany', fa: 'بوم‌شناسی و گیاهی' },
    weeklyXp: 120,
    totalXp: 390,
    streakDays: 4,
    accuracy: 82,
    isDemo: true,
  },
  {
    id: 'demo-5',
    name: { en: 'Elena Novak (Demo)', fa: 'النا نواک (آزمایشی)' },
    track: { en: 'Foundations', fa: 'مبانی المپیاد' },
    weeklyXp: 55,
    totalXp: 145,
    streakDays: 2,
    accuracy: 78,
    isDemo: true,
  },
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-lesson',
    title: { en: 'First Microscope Focus', fa: 'نخستین گام در آزمایشگاه' },
    description: {
      en: 'Complete your first interactive biology lesson.',
      fa: 'نخستین درس تعاملی زیست‌شناسی را با موفقیت تکمیل کنید.',
    },
    xpBonus: 25,
    iconKey: 'microscope',
    isUnlocked: (p) => p.completedLessonIds.length >= 1,
  },
  {
    id: 'cell-master',
    title: { en: 'Cellular Bioenergetics', fa: 'متخصص انرژی سلولی' },
    description: {
      en: 'Finish both Cell Biology lessons.',
      fa: 'هر دو درس زیست‌شناسی سلولی را به پایان برسانید.',
    },
    xpBonus: 40,
    iconKey: 'award',
    isUnlocked: (p) =>
      p.completedLessonIds.includes('cell-1') && p.completedLessonIds.includes('cell-2'),
  },
  {
    id: 'genetics-decoder',
    title: { en: 'Helix Decoder', fa: 'رمزگشای ژنوم' },
    description: {
      en: 'Complete both Genetics lessons.',
      fa: 'هر دو درس ژنتیک مولکولی و جمعیت را تکمیل کنید.',
    },
    xpBonus: 40,
    iconKey: 'dna',
    isUnlocked: (p) =>
      p.completedLessonIds.includes('gen-1') && p.completedLessonIds.includes('gen-2'),
  },
  {
    id: 'quiz-pioneer',
    title: { en: 'Olympiad Precision', fa: 'دقت المپیادی' },
    description: {
      en: 'Score 75% or higher on any module or daily quiz.',
      fa: 'در یکی از آزمون‌های فصل یا روزانه نمره ۷۵٪ یا بالاتر کسب کنید.',
    },
    xpBonus: 50,
    iconKey: 'trophy',
    isUnlocked: (p) => Object.values(p.quizBestScores).some((score) => score >= 75),
  },
  {
    id: 'xp-milestone',
    title: { en: 'Centurion Scholar', fa: 'پژوهشگر صدامتیازی' },
    description: {
      en: 'Reach 150 total XP across lessons and quizzes.',
      fa: 'مجموع امتیاز خود را به ۱۵۰ برسانید.',
    },
    xpBonus: 30,
    iconKey: 'flame',
    isUnlocked: (p) => p.xp >= 150,
  },
  {
    id: 'all-tracks-explorer',
    title: { en: 'Five-Discipline Explorer', fa: 'کاوشگر پنج شاخه زیست' },
    description: {
      en: 'Complete at least one lesson or quiz in 3 different courses.',
      fa: 'حداقل یک درس یا آزمون را در ۳ دوره مختلف به پایان برسانید.',
    },
    xpBonus: 60,
    iconKey: 'leaf',
    isUnlocked: (p) => {
      const touched = new Set<string>();
      p.completedLessonIds.forEach((id) => {
        if (id.startsWith('cell-')) touched.add('cell-biology');
        if (id.startsWith('gen-')) touched.add('genetics');
        if (id.startsWith('eco-')) touched.add('ecology');
        if (id.startsWith('ani-')) touched.add('animal-physiology');
        if (id.startsWith('plt-')) touched.add('plant-physiology');
        if (id.startsWith('bio-')) touched.add('biochemistry');
        if (id.startsWith('cmg-')) touched.add('classical-molecular-genetics');
        if (id.startsWith('evo-')) touched.add('evolution-systematics');
      });
      Object.keys(p.quizBestScores).forEach((k) => {
        if (k !== 'daily-mix') touched.add(k);
      });
      return touched.size >= 3;
    },
  },
];

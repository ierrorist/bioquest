import { Language } from '../types/bioquest';

interface TranslationDictionary {
  appName: string;
  nav: {
    home: string;
    courses: string;
    leaderboard: string;
    profile: string;
    dailyQuiz: string;
  };
  home: {
    greeting: string;
    subtitle: string;
    level: string;
    xpLabel: string;
    streakLabel: string;
    daysUnit: string;
    accuracyLabel: string;
    dailyMissionTitle: string;
    dailyMissionDesc: string;
    dailyMissionClaim: string;
    dailyMissionClaimed: string;
    continueLearning: string;
    startLesson: string;
    reviewLesson: string;
    nextUp: string;
    allLessonsDone: string;
    takeDailyChallenge: string;
    curriculumTitle: string;
    viewAllCourses: string;
    lessonsCount: string;
    completedCount: string;
    xpToNext: string;
  };
  tracks: {
    allAudiences: string;
    olympiadTitle: string;
    olympiadSubtitle: string;
    medicalTitle: string;
    medicalSubtitle: string;
    olympiadBadge: string;
    medicalBadge: string;
  };
  courses: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterInProgress: string;
    filterCompleted: string;
    backToCourses: string;
    lessonsSection: string;
    quizSectionTitle: string;
    quizSectionDesc: string;
    startQuiz: string;
    retakeQuiz: string;
    bestScore: string;
    notAttempted: string;
    completedLabel: string;
    startLabel: string;
    reviewLabel: string;
    minutesUnit: string;
    questionsUnit: string;
  };
  lesson: {
    stepOf: string;
    conceptLabel: string;
    questionLabel: string;
    keyTakeaway: string;
    checkAnswer: string;
    continueBtn: string;
    finishLesson: string;
    correctFeedback: string;
    incorrectFeedback: string;
    explanationTitle: string;
    completedTitle: string;
    completedSubtitle: string;
    xpEarned: string;
    accuracyScore: string;
    returnToCourse: string;
    exitLesson: string;
  };
  quiz: {
    dailyTitle: string;
    courseQuizTitle: string;
    questionOf: string;
    submitAnswer: string;
    nextQuestion: string;
    finishQuiz: string;
    correct: string;
    incorrect: string;
    summaryTitle: string;
    summarySubtitle: string;
    scoreLabel: string;
    xpEarnedLabel: string;
    newBestLabel: string;
    reviewAnswers: string;
    backToDashboard: string;
    tryAgain: string;
    exitQuiz: string;
  };
  leaderboard: {
    title: string;
    subtitle: string;
    demoBanner: string;
    weeklyTab: string;
    allTimeTab: string;
    rankCol: string;
    learnerCol: string;
    streakCol: string;
    accuracyCol: string;
    xpCol: string;
    youLabel: string;
    demoTag: string;
    yourStanding: string;
  };
  profile: {
    title: string;
    subtitle: string;
    editName: string;
    saveName: string;
    cancel: string;
    trackLabel: string;
    languageLabel: string;
    englishOption: string;
    persianOption: string;
    statsTitle: string;
    totalXp: string;
    lessonsDone: string;
    quizAccuracy: string;
    bestStreak: string;
    achievementsTitle: string;
    unlockedLabel: string;
    lockedLabel: string;
    resetTitle: string;
    resetDesc: string;
    resetBtn: string;
    resetConfirm: string;
    resetCancel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    appName: 'BioQuest',
    nav: {
      home: 'Home',
      courses: 'Courses',
      leaderboard: 'Leaderboard',
      profile: 'Profile',
      dailyQuiz: 'Daily Quiz',
    },
    home: {
      greeting: 'Welcome back',
      subtitle: 'Olympiad biology mastery, one concept at a time.',
      level: 'Level',
      xpLabel: 'Total XP',
      streakLabel: 'Day Streak',
      daysUnit: 'days',
      accuracyLabel: 'Accuracy',
      dailyMissionTitle: 'Daily Olympiad Mission',
      dailyMissionDesc: 'Earn 50 XP today from lessons or quizzes to claim a +25 XP bonus.',
      dailyMissionClaim: 'Claim +25 XP Bonus',
      dailyMissionClaimed: 'Mission Completed (+25 XP claimed)',
      continueLearning: 'Continue Learning',
      startLesson: 'Start Lesson',
      reviewLesson: 'Review Lesson',
      nextUp: 'Recommended Next Lesson',
      allLessonsDone: 'All current lessons completed. Challenge yourself with the Daily Mix Quiz.',
      takeDailyChallenge: 'Launch Daily Olympiad Mix',
      curriculumTitle: 'Olympiad Tracks',
      viewAllCourses: 'All Courses',
      lessonsCount: 'lessons',
      completedCount: 'done',
      xpToNext: 'XP to next level',
    },
    tracks: {
      allAudiences: 'All Tracks',
      olympiadTitle: 'Biology Olympiad Candidates',
      olympiadSubtitle: 'Structured IBO preparation across cellular, genetic, evolutionary, and organismal biology.',
      medicalTitle: 'Medical Students',
      medicalSubtitle: 'Pre-clinical foundations in biochemistry, classical & molecular genetics, cell biology, and human physiology.',
      olympiadBadge: 'Olympiad',
      medicalBadge: 'Medical',
    },
    courses: {
      title: 'Biology & Medical Curriculum',
      subtitle: 'Eight core disciplines tailored for Biology Olympiad preparation and pre-clinical Medical Sciences.',
      filterAll: 'All Tracks',
      filterInProgress: 'In Progress',
      filterCompleted: 'Completed',
      backToCourses: 'All Courses',
      lessonsSection: 'Interactive Lessons',
      quizSectionTitle: 'Module Assessment Quiz',
      quizSectionDesc: 'Test your conceptual precision and earn up to 80 XP with olympiad-style problems.',
      startQuiz: 'Start Module Quiz',
      retakeQuiz: 'Retake Quiz',
      bestScore: 'Best Score',
      notAttempted: 'Not attempted yet',
      completedLabel: 'Completed',
      startLabel: 'Start',
      reviewLabel: 'Review',
      minutesUnit: 'min',
      questionsUnit: 'questions',
    },
    lesson: {
      stepOf: 'Step',
      conceptLabel: 'Core Concept',
      questionLabel: 'Concept Check',
      keyTakeaway: 'Olympiad Key Takeaway',
      checkAnswer: 'Check Answer',
      continueBtn: 'Continue',
      finishLesson: 'Complete Lesson',
      correctFeedback: 'Correct!',
      incorrectFeedback: 'Not quite — review the mechanism below.',
      explanationTitle: 'Scientific Explanation',
      completedTitle: 'Lesson Complete',
      completedSubtitle: 'Your progress and XP have been saved locally.',
      xpEarned: 'XP Earned',
      accuracyScore: 'Accuracy',
      returnToCourse: 'Back to Course',
      exitLesson: 'Exit',
    },
    quiz: {
      dailyTitle: 'Daily Olympiad Mix',
      courseQuizTitle: 'Module Quiz',
      questionOf: 'Question',
      submitAnswer: 'Check Answer',
      nextQuestion: 'Next Question',
      finishQuiz: 'View Results',
      correct: 'Correct',
      incorrect: 'Incorrect',
      summaryTitle: 'Quiz Results',
      summarySubtitle: 'Detailed breakdown saved to your BioQuest profile.',
      scoreLabel: 'Final Score',
      xpEarnedLabel: 'XP Earned',
      newBestLabel: 'New Personal Best',
      reviewAnswers: 'Review Explanations',
      backToDashboard: 'Back to Home',
      tryAgain: 'Retry Quiz',
      exitQuiz: 'Exit',
    },
    leaderboard: {
      title: 'Olympiad Leaderboard',
      subtitle: 'Compare your live XP against clearly marked sample learners.',
      demoBanner: 'Sample Demo Standings: Competitors marked "Demo" are simulated profiles so you can benchmark your live progress.',
      weeklyTab: 'This Week',
      allTimeTab: 'All Time',
      rankCol: 'Rank',
      learnerCol: 'Learner',
      streakCol: 'Streak',
      accuracyCol: 'Accuracy',
      xpCol: 'XP',
      youLabel: 'You',
      demoTag: 'Demo',
      yourStanding: 'Your current standing',
    },
    profile: {
      title: 'Learner Profile',
      subtitle: 'Track your olympiad readiness, achievements, and interface language.',
      editName: 'Edit Name',
      saveName: 'Save',
      cancel: 'Cancel',
      trackLabel: 'Focus Track',
      languageLabel: 'Language & Layout',
      englishOption: 'English (LTR)',
      persianOption: 'فارسی (RTL)',
      statsTitle: 'Learning Statistics',
      totalXp: 'Total XP',
      lessonsDone: 'Lessons Completed',
      quizAccuracy: 'Overall Accuracy',
      bestStreak: 'Best Streak',
      achievementsTitle: 'Achievements',
      unlockedLabel: 'Unlocked',
      lockedLabel: 'Locked',
      resetTitle: 'Reset Local Progress',
      resetDesc: 'Clear all saved XP, lesson completions, and quiz scores from this browser.',
      resetBtn: 'Reset Progress',
      resetConfirm: 'Confirm Reset',
      resetCancel: 'Keep Progress',
    },
  },
  fa: {
    appName: 'BioQuest',
    nav: {
      home: 'خانه',
      courses: 'دوره‌ها',
      leaderboard: 'جدول امتیازات',
      profile: 'پروفایل',
      dailyQuiz: 'آزمون روزانه',
    },
    home: {
      greeting: 'خوش آمدید',
      subtitle: 'تسلط بر المپیاد زیست‌شناسی، گام به گام با مفاهیم عمیق.',
      level: 'سطح',
      xpLabel: 'امتیاز کل',
      streakLabel: 'زنجیره روزانه',
      daysUnit: 'روز',
      accuracyLabel: 'دقت پاسخ‌ها',
      dailyMissionTitle: 'ماموریت روزانه المپیاد',
      dailyMissionDesc: 'امروز ۵۰ امتیاز از درس‌ها یا آزمون‌ها کسب کنید تا ۲۵ امتیاز پاداش بگیرید.',
      dailyMissionClaim: 'دریافت ۲۵ امتیاز پاداش',
      dailyMissionClaimed: 'ماموریت تکمیل شد (پاداش دریافت شد)',
      continueLearning: 'ادامه یادگیری',
      startLesson: 'شروع درس',
      reviewLesson: 'مرور درس',
      nextUp: 'درس پیشنهادی بعدی',
      allLessonsDone: 'تمام درس‌های فعلی تکمیل شده‌اند. با آزمون ترکیبی روزانه خود را بسنجید.',
      takeDailyChallenge: 'شروع آزمون ترکیبی روزانه',
      curriculumTitle: 'مسیرهای المپیاد',
      viewAllCourses: 'همه دوره‌ها',
      lessonsCount: 'درس',
      completedCount: 'تکمیل‌شده',
      xpToNext: 'امتیاز تا سطح بعدی',
    },
    tracks: {
      allAudiences: 'هر دو بخش',
      olympiadTitle: 'بخش داوطلبان المپیاد زیست‌شناسی',
      olympiadSubtitle: 'آمادگی جامع مرحله اول، دوم و تیم ملی المپیاد در زیست‌شناسی سلولی، ژنتیک، تکامل و فیزیولوژی.',
      medicalTitle: 'بخش دانشجویان پزشکی',
      medicalSubtitle: 'مبانی علوم پایه پزشکی شامل بیوشیمی، ژنتیک کلاسیک و مولکولی، زیست‌شناسی سلولی و فیزیولوژی.',
      olympiadBadge: 'المپیاد',
      medicalBadge: 'پزشکی',
    },
    courses: {
      title: 'برنامه درسی المپیاد و علوم پایه پزشکی',
      subtitle: 'هشت سرفصل تخصصی برای داوطلبان المپیاد زیست‌شناسی و دانشجویان علوم پایه پزشکی.',
      filterAll: 'همه دوره‌ها',
      filterInProgress: 'در حال یادگیری',
      filterCompleted: 'تکمیل‌شده',
      backToCourses: 'بازگشت به دوره‌ها',
      lessonsSection: 'درس‌های تعاملی',
      quizSectionTitle: 'آزمون جامع فصل',
      quizSectionDesc: 'تسلط خود را با پرسش‌های تحلیلی المپیاد بسنجید و تا ۸۰ امتیاز بگیرید.',
      startQuiz: 'شروع آزمون فصل',
      retakeQuiz: 'تکرار آزمون',
      bestScore: 'بهترین نمره',
      notAttempted: 'هنوز شرکت نکرده‌اید',
      completedLabel: 'تکمیل‌شده',
      startLabel: 'شروع',
      reviewLabel: 'مرور',
      minutesUnit: 'دقیقه',
      questionsUnit: 'پرسش',
    },
    lesson: {
      stepOf: 'گام',
      conceptLabel: 'مفهوم کلیدی',
      questionLabel: 'سنجش مفهوم',
      keyTakeaway: 'نکته طلایی المپیاد',
      checkAnswer: 'بررسی پاسخ',
      continueBtn: 'ادامه',
      finishLesson: 'تکمیل درس',
      correctFeedback: 'پاسخ صحیح است!',
      incorrectFeedback: 'نادرست — سازوکار علمی زیر را بررسی کنید.',
      explanationTitle: 'تحلیل علمی',
      completedTitle: 'درس با موفقیت تکمیل شد',
      completedSubtitle: 'پیشرفت و امتیاز شما در حافظه مرورگر ذخیره شد.',
      xpEarned: 'امتیاز کسب‌شده',
      accuracyScore: 'دقت شما',
      returnToCourse: 'بازگشت به دوره',
      exitLesson: 'خروج',
    },
    quiz: {
      dailyTitle: 'آزمون ترکیبی روزانه',
      courseQuizTitle: 'آزمون فصل',
      questionOf: 'پرسش',
      submitAnswer: 'ثبت و بررسی',
      nextQuestion: 'پرسش بعدی',
      finishQuiz: 'مشاهده کارنامه',
      correct: 'صحیح',
      incorrect: 'نادرست',
      summaryTitle: 'نتیجه آزمون',
      summarySubtitle: 'عملکرد شما در پروفایل BioQuest ثبت شد.',
      scoreLabel: 'نمره نهایی',
      xpEarnedLabel: 'امتیاز کسب‌شده',
      newBestLabel: 'رکورد شخصی جدید',
      reviewAnswers: 'مرور پاسخ‌ها و تحلیل‌ها',
      backToDashboard: 'بازگشت به خانه',
      tryAgain: 'آزمون مجدد',
      exitQuiz: 'خروج',
    },
    leaderboard: {
      title: 'جدول رده‌بندی المپیاد',
      subtitle: 'امتیاز واقعی خود را با شرکت‌کنندگان نمونه آزمایشی مقایسه کنید.',
      demoBanner: 'جدول نمونه آزمایشی: رقبایی که برچسب «آزمایشی» دارند پروفایل‌های شبیه‌سازی‌شده برای مقایسه پیشرفت واقعی شما هستند.',
      weeklyTab: 'این هفته',
      allTimeTab: 'کل دوره',
      rankCol: 'رتبه',
      learnerCol: 'فراگیر',
      streakCol: 'زنجیره',
      accuracyCol: 'دقت',
      xpCol: 'امتیاز',
      youLabel: 'شما',
      demoTag: 'آزمایشی',
      yourStanding: 'جایگاه فعلی شما',
    },
    profile: {
      title: 'پروفایل فراگیر',
      subtitle: 'آمار یادگیری، دستاوردها و تنظیمات زبان رابط کاربری را مدیریت کنید.',
      editName: 'ویرایش نام',
      saveName: 'ذخیره',
      cancel: 'انصراف',
      trackLabel: 'گرایش المپیاد',
      languageLabel: 'زبان و جهت چیدمان',
      englishOption: 'English (چپ‌به‌راست)',
      persianOption: 'فارسی (راست‌به‌چپ)',
      statsTitle: 'آمار یادگیری',
      totalXp: 'امتیاز کل',
      lessonsDone: 'درس‌های تکمیل‌شده',
      quizAccuracy: 'میانگین دقت',
      bestStreak: 'بهترین زنجیره',
      achievementsTitle: 'دستاوردها',
      unlockedLabel: 'باز شده',
      lockedLabel: 'قفل',
      resetTitle: 'بازنشانی پیشرفت',
      resetDesc: 'حذف تمام امتیازها، درس‌های تکمیل‌شده و نمره‌های آزمون از این مرورگر.',
      resetBtn: 'بازنشانی اطلاعات',
      resetConfirm: 'تایید بازنشانی',
      resetCancel: 'انصراف',
    },
  },
};

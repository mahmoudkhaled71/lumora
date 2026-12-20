(function () {
  'use strict';

  const data = window.LUMORA_DATA;
  const app = document.getElementById('app');
  const STORAGE_KEY = 'lumora-study-v1';
  const PREF_KEY = 'lumora-preferences-v1';

  const copy = {
    en: {
      home: 'Home', materials: 'Materials', challenges: 'Challenges', arabic: 'العربية', english: 'English',
      primaryNavigation: 'Primary navigation', menu: 'Open menu', closeMenu: 'Close menu',
      heroEyebrow: 'A calmer way to study', heroTitle: 'Your space to study', heroHighlight: 'university subjects',
      heroDescription: 'Clear explanations, question banks, and theory-based practice in one place.', startStudying: 'Start studying',
      availableSubjects: 'Your study materials', browseMaterials: 'Browse materials', subjectCount: '2 subjects from your supplied files',
      noFictionalCourses: 'Only the subjects supported by the supplied question banks are included.',
      materialsTitle: 'Study materials', materialsIntro: 'Find the subject you want to work on.', searchSubjects: 'Search subjects…',
      noResults: 'No subjects match that search.', openSubject: 'Open subject', category: 'Category', sourceBank: 'Question bank',
      challengesTitle: 'Challenges', challengesIntro: 'Theory-based review drawn from your subject question banks.',
      points: 'Points', streak: 'Study streak', days: 'days', performanceLevel: 'Performance level',
      allChallenges: 'All', conceptReview: 'Concept review', practiceTest: 'Practice test', comprehensiveReview: 'Comprehensive review',
      startChallenge: 'Start challenge', fiveQuestions: '5 questions', tenQuestions: '10 questions', twentyQuestions: '20 questions',
      breadcrumbHome: 'Home', breadcrumbMaterials: 'Materials', content: 'Content & explanation', training: 'Training', exams: 'Exams', progress: 'Progress',
      subjectStats: 'Activity summary', trainingPoints: 'Training points', average: 'Average score', completed: 'Completed',
      sourceNote: 'About this source', sourceQuestions: 'Questions in this study set', searchContent: 'Search questions in this set…',
      sourceQuestion: 'Source question', sourcePage: 'PDF page', answerKey: 'Answer in supplied bank', sourceExplanation: 'Explanation in supplied bank',
      noExplanation: 'The supplied bank marks the answer but gives no separate explanation for this item.',
      promptOnly: 'Prompt only', noEssayAnswer: 'The supplied question bank does not include a solution for this prompt.',
      reviewSource: 'Review this source item', moreQuestions: 'Supplemental question sets', trueFalseReview: 'True or false review', essayPrompts: 'Essay prompts',
      selectStudySet: 'Study set', conceptMode: 'Concept training', comprehensiveMode: 'Comprehensive training',
      conceptDescription: 'Practice a short set from one lecture or study set.', comprehensiveDescription: 'Practice questions sampled across the complete subject bank.',
      chooseUnit: 'Choose a study set', beginTraining: 'Begin training', beginExam: 'Begin exam',
      trainingStartTitle: 'Ready to practise?', trainingStartText: 'Answers are checked as you go. Your result is saved when you finish.',
      question: 'Question', of: 'of', answered: 'answered', previous: 'Previous', next: 'Next', finishTraining: 'Finish training',
      answerNow: 'Choose an answer to get immediate feedback.', correct: 'Correct', notQuite: 'Not quite',
      sourceMarksCorrect: 'The supplied bank marks this answer as correct:', sourceMarksTrue: 'The supplied bank marks this statement as True.', sourceMarksFalse: 'The supplied bank marks this statement as False.',
      trainingComplete: 'Training complete', yourScore: 'Your score', correctAnswers: 'correct', pointsEarned: 'Points earned', retake: 'Try again',
      examsTitle: 'Exams', examsIntro: 'Take a theory-based unit exam or comprehensive exam. Answers are revealed after submission.',
      unitExam: 'Unit exam', comprehensiveExam: 'Comprehensive exam', chooseExamType: 'Choose an exam type',
      unitExamDescription: '10 questions from one study set.', comprehensiveExamDescription: '20 questions from across this subject.',
      examRules: 'Question and answer order are randomized. Your result is saved after you submit.',
      submitExam: 'Submit exam', examProgress: 'Exam progress', examSubmitted: 'Exam submitted', corrections: 'Answer review',
      unansweredWarning: 'Some questions are unanswered. Submit anyway?', performanceSummary: 'Performance summary',
      progressTitle: 'Your progress', progressIntro: 'Scores and completion are calculated from activities you finish in this browser.',
      completion: 'Overall completion', completedTraining: 'Training activities', completedExams: 'Completed exams',
      unitProgress: 'Study-set progress', bestScore: 'Best exam score', passRule: 'A set counts as complete after a unit exam score of 70% or higher.',
      latestResults: 'Latest results', achievements: 'Achievements', noActivityTitle: 'Your progress starts here',
      noActivityText: 'Finish a training activity or exam to see your results and achievements.',
      badgeFirstTraining: 'First training', badgeFirstExam: 'First exam', badgeStrongScore: '90% score', badgeAllUnits: 'All sets passed',
      earned: 'Earned', notEarned: 'Not earned yet', noAttempts: 'No attempts yet',
      noQuestionsFound: 'No questions match that search.', questionNumber: 'Question', correctAnswer: 'Correct answer', yourAnswer: 'Your answer',
      savedLocally: 'Activity is saved in this browser.', profile: 'Profile', localProfile: 'This device', profileInfo: 'Your activity and scores are stored locally in this browser.',
      noData: 'No activity recorded', starter: 'Getting started', developing: 'Developing', strong: 'Strong', excellent: 'Excellent',
      study: 'Study', sourceOrder: 'Questions shown in source order', launch: 'Open challenge',
      unit: 'Study set', score: 'Score', date: 'Date', mode: 'Activity',
      multipleChoice: 'Multiple choice', mcqShort: 'MCQ', trueFalseType: 'True / False',
      tenMinutes: '10 min', thirtyMinutes: '30 min', fortyFiveMinutes: '45 min',
    },
    ar: {
      home: 'الرئيسية', materials: 'المواد', challenges: 'التحديات', arabic: 'العربية', english: 'English',
      primaryNavigation: 'التنقل الرئيسي', menu: 'افتح القائمة', closeMenu: 'أغلق القائمة',
      heroEyebrow: 'مذاكرة أهدأ وأكثر تركيزاً', heroTitle: 'منصتك لمذاكرة', heroHighlight: 'المواد الجامعية',
      heroDescription: 'شرح واضح وبنوك أسئلة وتدريب نظري في مكان واحد.', startStudying: 'ابدأ المذاكرة',
      availableSubjects: 'المواد الدراسية', browseMaterials: 'تصفح المواد', subjectCount: 'مادتان من الملفات المرفقة',
      noFictionalCourses: 'تظهر هنا المواد التي تدعمها بنوك الأسئلة المرفقة فقط.',
      materialsTitle: 'المواد الدراسية', materialsIntro: 'اختر المادة التي تريد مذاكرتها.', searchSubjects: 'ابحث عن مادة…',
      noResults: 'لا توجد مواد تطابق البحث.', openSubject: 'افتح المادة', category: 'التصنيف', sourceBank: 'بنك أسئلة',
      challengesTitle: 'التحديات', challengesIntro: 'مراجعة نظرية مستندة إلى بنوك أسئلة المواد.',
      points: 'النقاط', streak: 'سلسلة المذاكرة', days: 'أيام', performanceLevel: 'مستوى الأداء',
      allChallenges: 'الكل', conceptReview: 'مراجعة مفاهيم', practiceTest: 'اختبار تدريبي', comprehensiveReview: 'مراجعة شاملة',
      startChallenge: 'ابدأ التحدي', fiveQuestions: '٥ أسئلة', tenQuestions: '١٠ أسئلة', twentyQuestions: '٢٠ سؤالاً',
      breadcrumbHome: 'الرئيسية', breadcrumbMaterials: 'المواد', content: 'المحتوى والشرح', training: 'التدريب', exams: 'الامتحانات', progress: 'التقدم',
      subjectStats: 'ملخص النشاط', trainingPoints: 'نقاط التدريب', average: 'متوسط الدرجات', completed: 'مكتمل',
      sourceNote: 'حول الملف المرفق', sourceQuestions: 'أسئلة في مجموعة المذاكرة', searchContent: 'ابحث في أسئلة المجموعة…',
      sourceQuestion: 'سؤال من المصدر', sourcePage: 'صفحة PDF', answerKey: 'الإجابة في الملف المرفق', sourceExplanation: 'الشرح في الملف المرفق',
      noExplanation: 'يحدد بنك الأسئلة الإجابة الصحيحة، لكنه لا يقدم شرحاً منفصلاً لهذا السؤال.',
      promptOnly: 'السؤال فقط', noEssayAnswer: 'لا يتضمن بنك الأسئلة المرفق حلاً لهذا السؤال.',
      reviewSource: 'راجع هذا السؤال في المصدر', moreQuestions: 'مجموعات أسئلة إضافية', trueFalseReview: 'مراجعة الصح والخطأ', essayPrompts: 'أسئلة مقالية',
      selectStudySet: 'مجموعة المذاكرة', conceptMode: 'تدريب المفاهيم', comprehensiveMode: 'تدريب شامل',
      conceptDescription: 'تدرّب على مجموعة قصيرة من محاضرة أو مجموعة مذاكرة واحدة.', comprehensiveDescription: 'تدرّب على أسئلة مختارة من بنك المادة كاملاً.',
      chooseUnit: 'اختر مجموعة مذاكرة', beginTraining: 'ابدأ التدريب', beginExam: 'ابدأ الامتحان',
      trainingStartTitle: 'هل أنت مستعد للتدريب؟', trainingStartText: 'تحصل على التحقق من الإجابة فوراً، ويُحفظ أداؤك عند الإنهاء.',
      question: 'السؤال', of: 'من', answered: 'تمت الإجابة', previous: 'السابق', next: 'التالي', finishTraining: 'أنهِ التدريب',
      answerNow: 'اختر إجابة للحصول على ملاحظات فورية.', correct: 'إجابة صحيحة', notQuite: 'ليست الإجابة الصحيحة',
      sourceMarksCorrect: 'الإجابة المحددة في الملف المرفق هي:', sourceMarksTrue: 'يحدد الملف المرفق العبارة بأنها صحيحة.', sourceMarksFalse: 'يحدد الملف المرفق العبارة بأنها خاطئة.',
      trainingComplete: 'اكتمل التدريب', yourScore: 'نتيجتك', correctAnswers: 'إجابة صحيحة', pointsEarned: 'النقاط المكتسبة', retake: 'حاول مرة أخرى',
      examsTitle: 'الامتحانات', examsIntro: 'قدّم امتحان وحدة أو امتحاناً شاملاً. تظهر الإجابات بعد التسليم.',
      unitExam: 'امتحان وحدة', comprehensiveExam: 'امتحان شامل', chooseExamType: 'اختر نوع الامتحان',
      unitExamDescription: '١٠ أسئلة من مجموعة مذاكرة واحدة.', comprehensiveExamDescription: '٢٠ سؤالاً من مختلف أجزاء المادة.',
      examRules: 'يُغيّر ترتيب الأسئلة والإجابات عشوائياً. تُحفظ النتيجة بعد التسليم.',
      submitExam: 'سلّم الامتحان', examProgress: 'تقدم الامتحان', examSubmitted: 'تم تسليم الامتحان', corrections: 'مراجعة الإجابات',
      unansweredWarning: 'هناك أسئلة بلا إجابة. هل تريد التسليم الآن؟', performanceSummary: 'ملخص الأداء',
      progressTitle: 'تقدمك', progressIntro: 'تُحسب الدرجات والإنجازات من الأنشطة التي تنهيها في هذا المتصفح.',
      completion: 'نسبة الإكمال', completedTraining: 'أنشطة التدريب', completedExams: 'الامتحانات المكتملة',
      unitProgress: 'تقدم مجموعات المذاكرة', bestScore: 'أفضل نتيجة امتحان', passRule: 'تكتمل المجموعة بعد الحصول على ٧٠٪ أو أكثر في امتحان الوحدة.',
      latestResults: 'أحدث النتائج', achievements: 'إنجازاتك', noActivityTitle: 'ابدأ بتسجيل تقدمك',
      noActivityText: 'أنه تدريباً أو امتحاناً لتظهر نتائجك وإنجازاتك هنا.',
      badgeFirstTraining: 'أول تدريب', badgeFirstExam: 'أول امتحان', badgeStrongScore: 'نتيجة ٩٠٪', badgeAllUnits: 'اجتياز كل المجموعات',
      earned: 'مكتسب', notEarned: 'لم يُكتسب بعد', noAttempts: 'لا توجد محاولات بعد',
      noQuestionsFound: 'لا توجد أسئلة تطابق البحث.', questionNumber: 'السؤال', correctAnswer: 'الإجابة الصحيحة', yourAnswer: 'إجابتك',
      savedLocally: 'يُحفظ النشاط في هذا المتصفح.', profile: 'الملف الشخصي', localProfile: 'هذا الجهاز', profileInfo: 'تُحفظ الأنشطة والنتائج محلياً في هذا المتصفح.',
      noData: 'لا يوجد نشاط مسجل', starter: 'في البداية', developing: 'قيد التطور', strong: 'جيد', excellent: 'ممتاز',
      study: 'مذاكرة', sourceOrder: 'الأسئلة مرتبة بحسب المصدر', launch: 'افتح التحدي',
      unit: 'مجموعة المذاكرة', score: 'النتيجة', date: 'التاريخ', mode: 'النشاط',
      multipleChoice: 'اختيار من متعدد', mcqShort: 'اختيار', trueFalseType: 'صح / خطأ',
      tenMinutes: '١٠ دقائق', thirtyMinutes: '٣٠ دقيقة', fortyFiveMinutes: '٤٥ دقيقة',
    },
  };

  const state = {
    view: 'home',
    subjectId: null,
    section: 'content',
    lang: loadJSON(PREF_KEY, {}).lang || 'ar',
    theme: loadJSON(PREF_KEY, {}).theme || 'light',
    materialSearch: '',
    contentSearch: '',
    contentUnitId: null,
    trainingMode: 'concept',
    trainingUnitId: null,
    trainingSession: null,
    examMode: 'unit',
    examUnitId: null,
    examSession: null,
    challengeFilter: 'all',
    profileOpen: false,
    menuOpen: false,
  };

  let progress = loadJSON(STORAGE_KEY, { subjects: {} });
  if (!progress || typeof progress !== 'object') progress = { subjects: {} };
  if (!progress.subjects) progress.subjects = {};

  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || 'null') || fallback; }
    catch (_) { return fallback; }
  }

  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  }

  function t(key) { return (copy[state.lang] && copy[state.lang][key]) || copy.en[key] || key; }
  function localized(value) { return value && typeof value === 'object' ? (value[state.lang] || value.en || '') : (value || ''); }
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
  function subjectById(id) { return data.subjects.find((subject) => subject.id === id) || data.subjects[0]; }
  function currentSubject() { return subjectById(state.subjectId); }
  function unitById(subject, id) { return subject.units.find((unit) => unit.id === id) || subject.units[0]; }
  function sourceQuestions(subject) { return subject.questions.filter((item) => item.type !== 'essay' && !item.reviewRequired && Number.isInteger(item.correctIndex)); }
  function subjectRecord(subjectId) { return progress.subjects[subjectId] || (progress.subjects[subjectId] = { activities: [] }); }
  function allActivities() { return Object.values(progress.subjects).flatMap((record) => record.activities || []); }
  function totalPoints() { return allActivities().reduce((total, item) => total + (item.points || 0), 0); }
  function subjectPoints(subjectId) { return (subjectRecord(subjectId).activities || []).reduce((total, item) => total + (item.points || 0), 0); }
  function percent(correct, total) { return total ? Math.round((correct / total) * 100) : 0; }
  function fmtDate(value) {
    if (!value) return '';
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar' : 'en', { dateStyle: 'medium' }).format(new Date(value));
  }
  function localizedNum(value) { return new Intl.NumberFormat(state.lang === 'ar' ? 'ar' : 'en').format(value); }
  function icon(name, size = 22) {
    const paths = {
      home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/><path d="M8 21v-6h8v6"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h8"/>',
      layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="m14.8 9.2 5.7-5.7"/>',
      trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/>',
      bars: '<path d="M4 20v-6h4v6M10 20V9h4v11M16 20V4h4v16"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      moon: '<path d="M20.8 13A8.5 8.5 0 0 1 11 3.2 8.5 8.5 0 1 0 20.8 13Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
      search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
      arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
      code: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m10 8-3 3 3 3m4-6 3 3-3 3M8 21h8m-4-4v4"/>',
      clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 9h8m-8 4h8m-8 4h5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      medal: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      bulb: '<path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.5 1 1.2 1 2.3h6c0-1.1.2-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
      cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5m4-2v6"/>',
      chevron: '<path d="m8 10 4 4 4-4"/>',
      play: '<path d="m8 5 11 7-11 7z"/>',
      bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
      spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/>',
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
  }

  function persistPreferences() {
    saveJSON(PREF_KEY, { lang: state.lang, theme: state.theme });
  }

  function setDocumentState() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.body.dataset.theme = state.theme;
    document.title = `Lumora | ${state.view === 'subject' ? localized(currentSubject().title) : t(state.view)}`;
  }

  function renderHeader() {
    const active = state.view === 'subject' ? 'materials' : state.view;
    return `<header class="topbar shell">
      <button class="brand" data-action="navigate" data-view="home" aria-label="Lumora — ${escapeHtml(t('home'))}"><span>LUMO<span class="brand-green">RA</span></span></button>
      <button class="menu-toggle" data-action="mobile-menu" aria-controls="site-navigation" aria-expanded="${state.menuOpen}" aria-label="${escapeHtml(t(state.menuOpen ? 'closeMenu' : 'menu'))}">${icon(state.menuOpen ? 'close' : 'menu', 22)}</button>
      <nav class="topnav${state.menuOpen ? ' is-open' : ''}" id="site-navigation" aria-label="${escapeHtml(t('primaryNavigation'))}">
        <div class="topnav-links">
        <button class="nav-link ${active === 'challenges' ? 'active' : ''}" data-action="navigate" data-view="challenges">${icon('trophy', 19)}<span>${escapeHtml(t('challenges'))}</span></button>
        <button class="nav-link ${active === 'materials' ? 'active' : ''}" data-action="navigate" data-view="materials">${icon('book', 19)}<span>${escapeHtml(t('materials'))}</span></button>
        <button class="nav-link ${active === 'home' ? 'active' : ''}" data-action="navigate" data-view="home">${icon('home', 18)}<span>${escapeHtml(t('home'))}</span></button>
        </div>
        <div class="topnav-controls">
        <span class="nav-divider" aria-hidden="true"></span>
        <div class="language-switch" role="group" aria-label="Language">
          <button class="${state.lang === 'ar' ? 'selected' : ''}" data-action="language" data-lang="ar">${escapeHtml(t('arabic'))}</button>
          <button class="${state.lang === 'en' ? 'selected' : ''}" data-action="language" data-lang="en">${escapeHtml(t('english'))}</button>
        </div>
        <button class="round-button" data-action="theme" aria-label="${state.theme === 'light' ? 'Dark mode' : 'Light mode'}" title="${state.theme === 'light' ? 'Dark mode' : 'Light mode'}">${icon(state.theme === 'light' ? 'moon' : 'sun', 20)}</button>
        <div class="profile-wrap">
          <button class="profile-button" data-action="profile" aria-label="${escapeHtml(t('profile'))}">${icon('user', 20)}</button>
          ${state.profileOpen ? `<div class="profile-popover"><b>${escapeHtml(t('localProfile'))}</b><span>${escapeHtml(t('profileInfo'))}</span><small>${icon('check', 14)} ${escapeHtml(t('savedLocally'))}</small></div>` : ''}
        </div>
        </div>
      </nav>
    </header>`;
  }

  function renderHome() {
    return `<main class="shell page home-page">
      <section class="hero glass-card">
        <div class="hero-art"><img src="public/assets/lumora-books-cutout.webp" width="768" height="512" alt="Graduation cap resting on two books" fetchpriority="high" decoding="async" /></div>
        <div class="hero-copy">
          <span class="eyebrow">${escapeHtml(t('heroEyebrow'))}</span>
          <h1>${escapeHtml(t('heroTitle'))}<br /><em>${escapeHtml(t('heroHighlight'))}</em></h1>
          <p>${escapeHtml(t('heroDescription'))}</p>
          <button class="button primary hero-cta" data-action="navigate" data-view="materials">${escapeHtml(t('startStudying'))}${icon(state.lang === 'ar' ? 'arrow' : 'arrow', 19)}</button>
        </div>
      </section>
      <section class="home-materials">
        <div class="section-heading"><div><span class="eyebrow">${escapeHtml(t('subjectCount'))}</span><h2>${escapeHtml(t('availableSubjects'))}</h2></div><button class="text-button" data-action="navigate" data-view="materials">${escapeHtml(t('browseMaterials'))}${icon('arrow', 17)}</button></div>
        <p class="quiet-note">${escapeHtml(t('noFictionalCourses'))}</p>
        <div class="subject-grid">${data.subjects.map((subject) => renderSubjectCard(subject)).join('')}</div>
      </section>
    </main>`;
  }

  function renderSubjectCard(subject) {
    return `<article class="subject-card glass-card">
      <div class="card-icon">${icon(subject.icon, 26)}</div>
      <div class="card-subject-meta"><span class="category-pill">${escapeHtml(localized(subject.category))}</span><span>${escapeHtml(t('sourceBank'))}</span></div>
      <h3>${escapeHtml(localized(subject.title))}</h3>
      <p>${escapeHtml(localized(subject.description))}</p>
      <div class="card-foot"><span>${icon('layers', 16)} ${localizedNum(subject.units.length)} ${escapeHtml(state.lang === 'ar' ? 'مجموعات' : 'study sets')}</span><button class="button primary small" data-action="open-subject" data-subject="${subject.id}">${escapeHtml(t('openSubject'))}${icon('arrow', 15)}</button></div>
    </article>`;
  }

  function renderMaterials() {
    return `<main class="shell page">
      <section class="page-title-row"><div><span class="eyebrow">LUMORA</span><h1>${escapeHtml(t('materialsTitle'))}</h1><p>${escapeHtml(t('materialsIntro'))}</p></div><div class="title-mark">${icon('book', 38)}</div></section>
      <div class="search-wrap glass-card">${icon('search', 21)}<input id="material-search" type="search" value="${escapeHtml(state.materialSearch)}" placeholder="${escapeHtml(t('searchSubjects'))}" aria-label="${escapeHtml(t('searchSubjects'))}" /></div>
      <section class="subject-grid materials-results">${renderMaterialCards()}</section>
    </main>`;
  }

  function renderMaterialCards() {
    const query = state.materialSearch.trim().toLocaleLowerCase();
    const matches = data.subjects.filter((subject) => [localized(subject.title), localized(subject.description), localized(subject.category), subject.source.label].join(' ').toLocaleLowerCase().includes(query));
    if (!matches.length) return `<div class="empty-card glass-card">${icon('search', 28)}<h3>${escapeHtml(t('noResults'))}</h3></div>`;
    return matches.map(renderSubjectCard).join('');
  }

  function performanceSummary(subjectId = null) {
    const activities = subjectId ? (subjectRecord(subjectId).activities || []) : allActivities();
    const correct = activities.reduce((sum, item) => sum + (item.correct || 0), 0);
    const total = activities.reduce((sum, item) => sum + (item.total || 0), 0);
    const avg = total ? percent(correct, total) : null;
    const level = avg == null ? 'starter' : avg >= 90 ? 'excellent' : avg >= 70 ? 'strong' : 'developing';
    return { activities, average: avg, level, training: activities.filter((item) => item.kind === 'training'), exams: activities.filter((item) => item.kind === 'exam') };
  }

  function activityLabel(activity, subject) {
    const base = activity.kind === 'exam'
      ? t(activity.mode === 'unit' ? 'unitExam' : 'comprehensiveExam')
      : t(activity.mode === 'concept' ? 'conceptMode' : 'comprehensiveMode');
    const unit = activity.unitId ? subject.units.find((item) => item.id === activity.unitId) : null;
    return unit ? `${base} · ${localized(unit.title)}` : base;
  }

  function calculateStreak() {
    const dates = [...new Set(allActivities().map((item) => new Date(item.at).toLocaleDateString('en-CA')))].sort().reverse();
    if (!dates.length) return 0;
    const today = new Date().toLocaleDateString('en-CA');
    const yesterdayDate = new Date(); yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toLocaleDateString('en-CA');
    if (dates[0] !== today && dates[0] !== yesterday) return 0;
    let count = 1;
    let expected = new Date(`${dates[0]}T12:00:00`);
    for (let index = 1; index < dates.length; index += 1) {
      expected.setDate(expected.getDate() - 1);
      if (dates[index] !== expected.toLocaleDateString('en-CA')) break;
      count += 1;
    }
    return count;
  }

  function renderChallenges() {
    const types = [
      { id: 'concept', title: 'conceptReview', icon: 'target', count: 'fiveQuestions', destination: 'training', mode: 'concept' },
      { id: 'test', title: 'practiceTest', icon: 'cap', count: 'tenQuestions', destination: 'exams', mode: 'unit' },
      { id: 'comprehensive', title: 'comprehensiveReview', icon: 'layers', count: 'twentyQuestions', destination: 'training', mode: 'comprehensive' },
    ];
    const visible = types.filter((item) => state.challengeFilter === 'all' || item.id === state.challengeFilter);
    const summary = performanceSummary();
    return `<main class="shell page">
      <section class="page-title-row"><div><span class="eyebrow">${escapeHtml(t('sourceBank'))}</span><h1>${escapeHtml(t('challengesTitle'))}</h1><p>${escapeHtml(t('challengesIntro'))}</p></div><div class="title-mark">${icon('trophy', 40)}</div></section>
      <section class="challenge-stats">
        <article class="stat-card glass-card">${icon('target', 27)}<div><span>${escapeHtml(t('performanceLevel'))}</span><strong>${escapeHtml(t(summary.level))}</strong></div></article>
        <article class="stat-card glass-card">${icon('spark', 27)}<div><span>${escapeHtml(t('points'))}</span><strong>${localizedNum(totalPoints())}</strong></div></article>
        <article class="stat-card glass-card">${icon('clock', 27)}<div><span>${escapeHtml(t('streak'))}</span><strong>${localizedNum(calculateStreak())} ${escapeHtml(t('days'))}</strong></div></article>
      </section>
      <div class="filter-row">${[['all','allChallenges'],['concept','conceptReview'],['test','practiceTest'],['comprehensive','comprehensiveReview']].map(([id,label]) => `<button class="filter-chip ${state.challengeFilter === id ? 'active' : ''}" data-action="challenge-filter" data-filter="${id}">${escapeHtml(t(label))}</button>`).join('')}</div>
      <section class="challenge-grid">${data.subjects.flatMap((subject) => visible.map((challenge) => renderChallengeCard(subject, challenge))).join('')}</section>
    </main>`;
  }

  function renderChallengeCard(subject, challenge) {
    return `<article class="challenge-card glass-card">
      <div class="challenge-card-top"><span class="challenge-icon">${icon(challenge.icon, 31)}</span><span class="category-pill">${escapeHtml(localized(subject.title))}</span></div>
      <h2>${escapeHtml(t(challenge.title))}</h2>
      <p>${escapeHtml(localized(subject.description))}</p>
      <div class="challenge-meta"><span>${icon('clipboard', 17)} ${escapeHtml(t(challenge.count))}</span><span>${icon('clock', 17)} ${escapeHtml(t(challenge.id === 'concept' ? 'tenMinutes' : challenge.id === 'test' ? 'thirtyMinutes' : 'fortyFiveMinutes'))}</span></div>
      <button class="button primary" data-action="launch-challenge" data-subject="${subject.id}" data-mode="${challenge.mode}" data-destination="${challenge.destination}">${escapeHtml(t('startChallenge'))}${icon('play', 17)}</button>
    </article>`;
  }

  function renderSubject(subject) {
    const summary = performanceSummary(subject.id);
    const unit = unitById(subject, state.contentUnitId || subject.units[0].id);
    const page = state.section === 'content' ? renderContent(subject, unit) : state.section === 'training' ? renderTraining(subject) : state.section === 'exams' ? renderExams(subject) : renderProgress(subject);
    return `<main class="shell page subject-page">
      <div class="breadcrumbs"><button data-action="navigate" data-view="home">${icon('home', 15)} ${escapeHtml(t('breadcrumbHome'))}</button><span>›</span><button data-action="navigate" data-view="materials">${escapeHtml(t('breadcrumbMaterials'))}</button><span>›</span><b>${escapeHtml(localized(subject.title))}</b></div>
      <section class="subject-heading"><div class="subject-heading-icon">${icon(subject.icon, 33)}</div><div class="subject-heading-copy"><h1>${escapeHtml(localized(subject.title))}<small>(${escapeHtml(subject.title.en)})</small></h1><p>${escapeHtml(localized(subject.description))}</p></div><div class="subject-mini-stats"><div>${icon('spark', 19)}<span>${escapeHtml(t('trainingPoints'))}</span><b>${localizedNum(subjectPoints(subject.id))}</b></div><div>${icon('target', 19)}<span>${escapeHtml(t('average'))}</span><b>${summary.average == null ? '—' : `${localizedNum(summary.average)}%`}</b></div></div></section>
      <div class="subject-layout">
        <aside class="subject-sidebar glass-card" aria-label="${escapeHtml(localized(subject.title))}">
          <div class="sidebar-subject">${icon(subject.icon, 27)}<strong>${escapeHtml(localized(subject.title))}</strong></div>
          ${[['content','book'],['training','target'],['exams','clipboard'],['progress','bars']].map(([section, iconName]) => `<button class="side-link ${state.section === section ? 'active' : ''}" data-action="subject-section" data-section="${section}">${icon(iconName, 22)}<span>${escapeHtml(t(section))}</span></button>`).join('')}
        </aside>
        <section class="subject-panel glass-card">${page}</section>
      </div>
    </main>`;
  }

  function renderContent(subject, unit) {
    const questions = subject.questions.filter((item) => item.unitId === unit.id);
    const supplementalTf = subject.id === 'data-engineering' ? subject.questions.filter((item) => item.type === 'boolean' && !item.unitId) : [];
    const essays = subject.questions.filter((item) => item.type === 'essay');
    return `<div class="panel-heading"><div><span class="eyebrow">${escapeHtml(t('content'))}</span><h2>${escapeHtml(localized(unit.title))}</h2><p>${escapeHtml(localized(unit.subtitle))}</p></div><span class="panel-count">${localizedNum(questions.length)} ${escapeHtml(t('sourceQuestions'))}</span></div>
      <div class="source-note">${icon('bulb', 20)}<div><strong>${escapeHtml(t('sourceNote'))}</strong><p>${escapeHtml(localized(subject.sourceNote))}</p></div></div>
      <div class="content-toolbar"><label class="select-label">${escapeHtml(t('chooseUnit'))}<select id="content-unit">${subject.units.map((item) => `<option value="${item.id}" ${item.id === unit.id ? 'selected' : ''}>${escapeHtml(localized(item.title))}</option>`).join('')}</select></label><div class="search-wrap compact">${icon('search', 18)}<input id="content-search" type="search" value="${escapeHtml(state.contentSearch)}" placeholder="${escapeHtml(t('searchContent'))}" aria-label="${escapeHtml(t('searchContent'))}" /></div></div>
      <div class="content-question-list">${renderContentQuestions(questions)}</div>
      ${supplementalTf.length ? `<details class="supplemental-card"><summary>${icon('clipboard', 19)}<span>${escapeHtml(t('trueFalseReview'))}</span><small>${localizedNum(supplementalTf.length)}</small>${icon('chevron', 17)}</summary><div class="content-question-list">${renderContentQuestions(supplementalTf)}</div></details>` : ''}
      ${essays.length ? `<details class="supplemental-card"><summary>${icon('book', 19)}<span>${escapeHtml(t('essayPrompts'))}</span><small>${localizedNum(essays.length)}</small>${icon('chevron', 17)}</summary><div class="content-question-list">${renderContentQuestions(essays)}</div></details>` : ''}`;
  }

  function renderContentQuestions(questions) {
    const query = state.contentSearch.trim().toLocaleLowerCase();
    const matches = questions.filter((item) => `${item.prompt} ${(item.options || []).join(' ')} ${item.explanation || ''}`.toLocaleLowerCase().includes(query));
    if (!matches.length) return `<div class="empty-inline">${escapeHtml(t('noQuestionsFound'))}</div>`;
    return matches.map((item, index) => {
      const answer = item.type === 'essay' ? '' : answerText(item, item.correctIndex);
      return `<details class="question-source-card ${item.reviewRequired ? 'needs-review' : ''}">
        <summary><span class="question-kind">${item.type === 'essay' ? escapeHtml(t('promptOnly')) : item.type === 'boolean' ? escapeHtml(t('trueFalseType')) : escapeHtml(t('mcqShort'))}</span><span class="question-source-prompt">${escapeHtml(item.prompt)}</span>${icon('chevron', 18)}</summary>
        <div class="question-source-body">
          ${item.options && item.options.length ? `<ol class="source-options" type="A">${item.options.map((option, optionIndex) => `<li class="${item.type !== 'essay' && optionIndex === item.correctIndex ? 'source-correct' : ''}">${escapeHtml(option)}</li>`).join('')}</ol>` : ''}
          ${item.reviewRequired ? `<div class="source-warning"><b>${escapeHtml(t('reviewSource'))}</b><p>${escapeHtml(item.reviewNote)}</p></div>` : ''}
          ${item.type === 'essay' ? `<p class="source-explanation">${escapeHtml(t('noEssayAnswer'))}</p>` : `<p class="answer-line"><b>${escapeHtml(t('answerKey'))}:</b> ${escapeHtml(answer)}</p>${item.explanation ? `<p class="source-explanation"><b>${escapeHtml(t('sourceExplanation'))}:</b> ${escapeHtml(item.explanation)}</p>` : `<p class="source-explanation">${escapeHtml(t('noExplanation'))}</p>`}`}
          <small>${escapeHtml(item.source)} · ${escapeHtml(t('sourcePage'))} ${localizedNum(item.page)}</small>
        </div>
      </details>`;
    }).join('');
  }

  function answerText(question, answerIndex) {
    if (!question || !Number.isInteger(answerIndex)) return '';
    if (question.type === 'boolean') return answerIndex === 0 ? 'True' : 'False';
    return question.options[answerIndex] || '';
  }

  function renderTraining(subject) {
    const unit = unitById(subject, state.trainingUnitId || subject.units[0].id);
    const session = state.trainingSession && state.trainingSession.subjectId === subject.id ? state.trainingSession : null;
    return `<div class="panel-heading"><div><span class="eyebrow">${escapeHtml(t('training'))}</span><h2>${escapeHtml(t('training'))}</h2><p>${escapeHtml(t('trainingStartText'))}</p></div><span class="panel-count">${localizedNum(subjectPoints(subject.id))} ${escapeHtml(t('points'))}</span></div>
      ${session ? renderTrainingSession(subject, session) : `<div class="mode-tabs"><button class="mode-tab ${state.trainingMode === 'concept' ? 'active' : ''}" data-action="training-mode" data-mode="concept">${icon('target', 18)} ${escapeHtml(t('conceptMode'))}</button><button class="mode-tab ${state.trainingMode === 'comprehensive' ? 'active' : ''}" data-action="training-mode" data-mode="comprehensive">${icon('layers', 18)} ${escapeHtml(t('comprehensiveMode'))}</button></div>
        <div class="training-intro"><div class="training-intro-icon">${icon(state.trainingMode === 'concept' ? 'target' : 'layers', 34)}</div><div><h3>${escapeHtml(state.trainingMode === 'concept' ? t('conceptMode') : t('comprehensiveMode'))}</h3><p>${escapeHtml(state.trainingMode === 'concept' ? t('conceptDescription') : t('comprehensiveDescription'))}</p></div></div>
        ${state.trainingMode === 'concept' ? `<label class="select-label training-unit-select">${escapeHtml(t('chooseUnit'))}<select id="training-unit">${subject.units.map((item) => `<option value="${item.id}" ${item.id === unit.id ? 'selected' : ''}>${escapeHtml(localized(item.title))}</option>`).join('')}</select></label>` : ''}
        <button class="button primary wide-button" data-action="start-training" data-mode="${state.trainingMode}" data-unit="${unit.id}">${escapeHtml(t('beginTraining'))}${icon('arrow', 18)}</button>`}`;
  }

  function renderTrainingSession(subject, session) {
    if (session.completed) return renderActivityResult(subject, session.activity, 'training');
    const question = session.questions[session.index];
    const selected = session.answers[session.index];
    const answeredCount = session.answers.filter((answer) => Number.isInteger(answer)).length;
    const q = question;
    return `<div class="session-top"><div><span class="eyebrow">${escapeHtml(session.mode === 'concept' ? t('conceptMode') : t('comprehensiveMode'))}</span><h3>${escapeHtml(session.unitTitle || localized(subject.title))}</h3></div><span class="progress-label">${localizedNum(answeredCount)} / ${localizedNum(session.questions.length)} ${escapeHtml(t('answered'))}</span></div>
      <div class="progress-track"><span style="width:${Math.round((answeredCount / session.questions.length) * 100)}%"></span></div>
      <div class="question-card"><div class="question-card-top"><span>${escapeHtml(t('question'))} ${localizedNum(session.index + 1)} ${escapeHtml(t('of'))} ${localizedNum(session.questions.length)}</span><span class="question-type-pill">${escapeHtml(t(q.type === 'boolean' ? 'trueFalseType' : 'multipleChoice'))}</span></div><h3>${escapeHtml(q.prompt)}</h3>
        <div class="answer-options">${q.options.map((option, optionIndex) => `<button class="answer-option ${selected === optionIndex ? (selected === q.correctIndex ? 'is-correct' : 'is-incorrect') : ''} ${selected !== undefined && optionIndex === q.correctIndex ? 'show-correct' : ''}" data-action="training-answer" data-index="${session.index}" data-choice="${optionIndex}"><span class="option-mark">${q.type === 'boolean' ? (optionIndex === 0 ? 'T' : 'F') : String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(option)}</span>${selected !== undefined && optionIndex === q.correctIndex ? icon('check', 17) : ''}</button>`).join('')}</div>
        ${selected !== undefined ? renderFeedback(q, selected) : `<div class="feedback waiting">${icon('bulb', 18)} ${escapeHtml(t('answerNow'))}</div>`}
        <div class="session-actions"><button class="button outline" data-action="training-prev" ${session.index === 0 ? 'disabled' : ''}>${icon(state.lang === 'ar' ? 'arrow' : 'arrow', 16)}${escapeHtml(t('previous'))}</button><div class="question-dots">${session.questions.map((_, index) => `<button class="question-dot ${index === session.index ? 'active' : ''} ${Number.isInteger(session.answers[index]) ? 'done' : ''}" data-action="training-nav" data-index="${index}" aria-label="${escapeHtml(t('question'))} ${localizedNum(index + 1)}"></button>`).join('')}</div>${session.index < session.questions.length - 1 ? `<button class="button primary" data-action="training-next">${escapeHtml(t('next'))}${icon('arrow', 16)}</button>` : `<button class="button primary" data-action="finish-training" ${answeredCount < session.questions.length ? 'disabled' : ''}>${escapeHtml(t('finishTraining'))}${icon('check', 16)}</button>`}</div>
      </div>`;
  }

  function renderFeedback(question, selected) {
    const isCorrect = selected === question.correctIndex;
    let body;
    if (question.type === 'boolean') body = question.correctIndex === 0 ? t('sourceMarksTrue') : t('sourceMarksFalse');
    else body = `${t('sourceMarksCorrect')} ${answerText(question, question.correctIndex)}`;
    return `<div class="feedback ${isCorrect ? 'success' : 'miss'}"><span class="feedback-mark">${icon(isCorrect ? 'check' : 'target', 18)}</span><div><b>${escapeHtml(t(isCorrect ? 'correct' : 'notQuite'))}</b><p>${escapeHtml(body)}</p>${question.explanation ? `<small>${escapeHtml(question.explanation)}</small>` : ''}</div></div>`;
  }

  function renderExams(subject) {
    const session = state.examSession && state.examSession.subjectId === subject.id ? state.examSession : null;
    const unit = unitById(subject, state.examUnitId || subject.units[0].id);
    return `<div class="panel-heading"><div><span class="eyebrow">${escapeHtml(t('exams'))}</span><h2>${escapeHtml(t('examsTitle'))}</h2><p>${escapeHtml(t('examsIntro'))}</p></div><span class="panel-count">${localizedNum(performanceSummary(subject.id).exams.length)} ${escapeHtml(t('completedExams'))}</span></div>
      ${session ? renderExamSession(subject, session) : `<div class="exam-choice-grid"><button class="exam-choice ${state.examMode === 'unit' ? 'active' : ''}" data-action="exam-mode" data-mode="unit"><span>${icon('clipboard', 28)}</span><b>${escapeHtml(t('unitExam'))}</b><small>${escapeHtml(t('unitExamDescription'))}</small></button><button class="exam-choice ${state.examMode === 'comprehensive' ? 'active' : ''}" data-action="exam-mode" data-mode="comprehensive"><span>${icon('layers', 28)}</span><b>${escapeHtml(t('comprehensiveExam'))}</b><small>${escapeHtml(t('comprehensiveExamDescription'))}</small></button></div>
        ${state.examMode === 'unit' ? `<label class="select-label training-unit-select">${escapeHtml(t('chooseUnit'))}<select id="exam-unit">${subject.units.map((item) => `<option value="${item.id}" ${item.id === unit.id ? 'selected' : ''}>${escapeHtml(localized(item.title))}</option>`).join('')}</select></label>` : ''}
        <div class="exam-rule-note">${icon('clock', 18)} ${escapeHtml(t('examRules'))}</div><button class="button primary wide-button" data-action="start-exam" data-mode="${state.examMode}" data-unit="${unit.id}">${escapeHtml(t('beginExam'))}${icon('arrow', 18)}</button>`}`;
  }

  function renderExamSession(subject, session) {
    if (session.submitted) return renderActivityResult(subject, session.activity, 'exam');
    const entry = session.questions[session.index];
    const question = subject.questions.find((item) => item.id === entry.id);
    const selected = session.answers[session.index];
    const answeredCount = session.answers.filter((answer) => Number.isInteger(answer)).length;
    const choices = entry.optionOrder;
    return `<div class="session-top"><div><span class="eyebrow">${escapeHtml(session.mode === 'unit' ? t('unitExam') : t('comprehensiveExam'))}</span><h3>${escapeHtml(session.unitTitle || localized(subject.title))}</h3></div><span class="progress-label">${localizedNum(answeredCount)} / ${localizedNum(session.questions.length)} ${escapeHtml(t('answered'))}</span></div>
      <div class="progress-track"><span style="width:${Math.round((answeredCount / session.questions.length) * 100)}%"></span></div>
      <div class="question-card exam-question"><div class="question-card-top"><span>${escapeHtml(t('question'))} ${localizedNum(session.index + 1)} ${escapeHtml(t('of'))} ${localizedNum(session.questions.length)}</span><span class="question-type-pill">${escapeHtml(t(question.type === 'boolean' ? 'trueFalseType' : 'multipleChoice'))}</span></div><h3>${escapeHtml(question.prompt)}</h3>
        <div class="answer-options">${choices.map((originalIndex, position) => `<button class="answer-option ${selected === originalIndex ? 'selected' : ''}" data-action="exam-answer" data-index="${session.index}" data-choice="${originalIndex}"><span class="option-mark">${question.type === 'boolean' ? (position === 0 ? 'T' : 'F') : String.fromCharCode(65 + position)}</span><span>${escapeHtml(question.options[originalIndex])}</span>${selected === originalIndex ? '<span class="selected-dot"></span>' : ''}</button>`).join('')}</div>
        <div class="exam-question-nav"><span>${escapeHtml(t('examProgress'))}</span><div>${session.questions.map((_, index) => `<button class="exam-number ${index === session.index ? 'active' : ''} ${Number.isInteger(session.answers[index]) ? 'answered' : ''}" data-action="exam-nav" data-index="${index}">${localizedNum(index + 1)}</button>`).join('')}</div></div>
        <div class="session-actions"><button class="button outline" data-action="exam-prev" ${session.index === 0 ? 'disabled' : ''}>${escapeHtml(t('previous'))}</button>${session.index < session.questions.length - 1 ? `<button class="button primary" data-action="exam-next">${escapeHtml(t('next'))}${icon('arrow', 16)}</button>` : `<button class="button primary" data-action="submit-exam">${escapeHtml(t('submitExam'))}${icon('check', 16)}</button>`}</div>
      </div>`;
  }

  function renderActivityResult(subject, activity, kind) {
    const pct = percent(activity.correct, activity.total);
    const session = kind === 'training' ? state.trainingSession : state.examSession;
    const questions = session && session.questions ? session.questions.map((item) => typeof item === 'string' ? subject.questions.find((q) => q.id === item) : subject.questions.find((q) => q.id === item.id)).filter(Boolean) : [];
    const answers = activity.answers || [];
    return `<section class="result-view"><div class="result-head"><div class="result-ring" style="--score:${pct}%"><span>${localizedNum(pct)}%</span></div><div><span class="eyebrow">${escapeHtml(t(kind === 'training' ? 'trainingComplete' : 'examSubmitted'))}</span><h2>${escapeHtml(t('yourScore'))}: ${localizedNum(activity.correct)} / ${localizedNum(activity.total)}</h2><p>${escapeHtml(t('pointsEarned'))}: <b>${localizedNum(activity.points)}</b></p></div></div>
      <div class="result-summary"><strong>${escapeHtml(t('performanceSummary'))}</strong><span>${localizedNum(activity.correct)} ${escapeHtml(t('correctAnswers'))} · ${escapeHtml(fmtDate(activity.at))}</span></div>
      <div class="answer-review"><h3>${escapeHtml(t('corrections'))}</h3>${questions.map((question, index) => {
        const record = answers[index];
        const selected = record ? record.selectedIndex : null;
        const correct = selected === question.correctIndex;
        return `<article class="review-row ${correct ? 'review-good' : 'review-bad'}"><div class="review-row-top"><span>${escapeHtml(t('question'))} ${localizedNum(index + 1)}</span><b>${escapeHtml(correct ? t('correct') : t('notQuite'))}</b></div><p>${escapeHtml(question.prompt)}</p><div class="review-answers"><span>${escapeHtml(t('yourAnswer'))}: ${escapeHtml(Number.isInteger(selected) ? answerText(question, selected) : '—')}</span><span>${escapeHtml(t('correctAnswer'))}: ${escapeHtml(answerText(question, question.correctIndex))}</span></div>${question.explanation ? `<small>${escapeHtml(question.explanation)}</small>` : ''}</article>`;
      }).join('')}</div>
      <button class="button primary" data-action="${kind === 'training' ? 'restart-training' : 'restart-exam'}">${escapeHtml(t('retake'))}${icon('arrow', 17)}</button>
    </section>`;
  }

  function renderProgress(subject) {
    const summary = performanceSummary(subject.id);
    const attempts = summary.activities;
    const completedSets = subject.units.filter((unit) => summary.exams.some((item) => item.unitId === unit.id && item.score >= 70)).length;
    const completion = subject.units.length ? percent(completedSets, subject.units.length) : 0;
    const latest = [...attempts].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 4);
    const best = attempts.length ? Math.max(...attempts.map((item) => item.score || 0)) : 0;
    const badges = [
      { key: 'badgeFirstTraining', icon: 'target', earned: summary.training.length > 0 },
      { key: 'badgeFirstExam', icon: 'clipboard', earned: summary.exams.length > 0 },
      { key: 'badgeStrongScore', icon: 'medal', earned: best >= 90 },
      { key: 'badgeAllUnits', icon: 'trophy', earned: completedSets === subject.units.length && subject.units.length > 0 },
    ];
    return `<div class="panel-heading"><div><span class="eyebrow">${escapeHtml(t('progress'))}</span><h2>${escapeHtml(t('progressTitle'))}</h2><p>${escapeHtml(t('progressIntro'))}</p></div><span class="panel-count">${localizedNum(completion)}% ${escapeHtml(t('completion'))}</span></div>
      ${attempts.length ? `<div class="progress-overview"><article class="completion-card"><div class="result-ring" style="--score:${completion}%"><span>${localizedNum(completion)}%</span></div><div><h3>${escapeHtml(t('completion'))}</h3><p>${localizedNum(completedSets)} / ${localizedNum(subject.units.length)} ${escapeHtml(t('unitProgress'))}</p></div></article><article class="stat-card compact-stat">${icon('target', 24)}<div><span>${escapeHtml(t('average'))}</span><strong>${summary.average == null ? '—' : `${localizedNum(summary.average)}%`}</strong></div></article><article class="stat-card compact-stat">${icon('spark', 24)}<div><span>${escapeHtml(t('trainingPoints'))}</span><strong>${localizedNum(subjectPoints(subject.id))}</strong></div></article></div>
        <div class="activity-counts"><div><span>${escapeHtml(t('completedTraining'))}</span><b>${localizedNum(summary.training.length)}</b></div><div><span>${escapeHtml(t('completedExams'))}</span><b>${localizedNum(summary.exams.length)}</b></div></div>
        <div class="progress-section"><div class="section-heading small-heading"><h3>${escapeHtml(t('unitProgress'))}</h3><span>${escapeHtml(t('passRule'))}</span></div>${subject.units.map((unit) => {
          const unitAttempts = summary.exams.filter((item) => item.unitId === unit.id);
          const bestScore = unitAttempts.length ? Math.max(...unitAttempts.map((item) => item.score || 0)) : 0;
          const passed = bestScore >= 70;
          return `<div class="unit-progress-row"><div><span>${escapeHtml(localized(unit.title))}</span><b>${unitAttempts.length ? `${localizedNum(bestScore)}%` : escapeHtml(t('noAttempts'))}</b></div><div class="progress-track"><span class="${passed ? 'olive' : ''}" style="width:${bestScore}%"></span></div></div>`;
        }).join('')}</div>
        <div class="progress-bottom"><section class="latest-results"><h3>${icon('clock', 19)} ${escapeHtml(t('latestResults'))}</h3>${latest.length ? latest.map((item) => `<div class="result-history-row"><span class="history-mark">${icon(item.kind === 'exam' ? 'clipboard' : 'target', 17)}</span><div><b>${escapeHtml(activityLabel(item, subject))}</b><small>${escapeHtml(fmtDate(item.at))}</small></div><strong>${localizedNum(item.score)}%</strong></div>`).join('') : `<p class="quiet-note">${escapeHtml(t('noAttempts'))}</p>`}</section><section class="badge-panel"><h3>${icon('trophy', 20)} ${escapeHtml(t('achievements'))}</h3><div class="badge-grid">${badges.map((badge) => `<div class="achievement ${badge.earned ? 'earned' : ''}"><span>${icon(badge.icon, 22)}</span><b>${escapeHtml(t(badge.key))}</b><small>${escapeHtml(t(badge.earned ? 'earned' : 'notEarned'))}</small></div>`).join('')}</div></section></div>`
        : `<div class="empty-state glass-inner">${icon('bars', 35)}<h3>${escapeHtml(t('noActivityTitle'))}</h3><p>${escapeHtml(t('noActivityText'))}</p><div><button class="button primary" data-action="subject-section" data-section="training">${escapeHtml(t('training'))}${icon('arrow', 16)}</button><button class="button outline" data-action="subject-section" data-section="exams">${escapeHtml(t('exams'))}${icon('arrow', 16)}</button></div></div>`}`;
  }

  function navigate(view) {
    state.view = view;
    state.profileOpen = false;
    state.menuOpen = false;
    if (view === 'subject' && !state.subjectId) state.subjectId = data.subjects[0].id;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSubject(subjectId, section = 'content') {
    const subject = subjectById(subjectId);
    state.subjectId = subject.id;
    state.view = 'subject';
    state.section = section;
    state.contentUnitId = state.contentUnitId && subject.units.some((item) => item.id === state.contentUnitId) ? state.contentUnitId : subject.units[0].id;
    state.trainingUnitId = state.trainingUnitId && subject.units.some((item) => item.id === state.trainingUnitId) ? state.trainingUnitId : subject.units[0].id;
    state.examUnitId = state.examUnitId && subject.units.some((item) => item.id === state.examUnitId) ? state.examUnitId : subject.units[0].id;
    state.trainingSession = null;
    state.examSession = null;
    state.profileOpen = false;
    state.menuOpen = false;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function shuffle(items) {
    const out = items.slice();
    for (let index = out.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [out[index], out[swap]] = [out[swap], out[index]];
    }
    return out;
  }

  function beginTraining(mode, unitId) {
    const subject = currentSubject();
    const unit = unitById(subject, unitId || state.trainingUnitId || subject.units[0].id);
    const pool = mode === 'concept' ? sourceQuestions(subject).filter((item) => item.unitId === unit.id) : sourceQuestions(subject);
    const limit = mode === 'concept' ? Math.min(5, pool.length) : Math.min(20, pool.length);
    const questions = shuffle(pool).slice(0, limit);
    state.trainingMode = mode;
    state.trainingUnitId = unit.id;
    state.trainingSession = { subjectId: subject.id, mode, unitId: mode === 'concept' ? unit.id : null, unitTitle: mode === 'concept' ? localized(unit.title) : null, questions, answers: [], index: 0, completed: false, activity: null };
    state.view = 'subject'; state.section = 'training';
    render();
  }

  function beginExam(mode, unitId) {
    const subject = currentSubject();
    const unit = unitById(subject, unitId || state.examUnitId || subject.units[0].id);
    let pool = mode === 'unit' ? sourceQuestions(subject).filter((item) => item.unitId === unit.id) : sourceQuestions(subject);
    const limit = mode === 'unit' ? Math.min(10, pool.length) : Math.min(20, pool.length);
    const previousAttempt = [...(subjectRecord(subject.id).activities || [])].reverse().find((item) =>
      item.kind === 'training' || (item.kind === 'exam' && item.mode === mode && item.unitId === (mode === 'unit' ? unit.id : null))
    );
    if (previousAttempt) {
      const previousIds = new Set((previousAttempt.answers || []).map((answer) => answer.questionId));
      const freshQuestions = pool.filter((item) => !previousIds.has(item.id));
      if (freshQuestions.length >= limit) pool = freshQuestions;
    }
    const questions = shuffle(pool).slice(0, limit).map((item) => ({ id: item.id, optionOrder: shuffle(item.options.map((_, index) => index)) }));
    state.examMode = mode;
    state.examUnitId = unit.id;
    state.examSession = { subjectId: subject.id, mode, unitId: mode === 'unit' ? unit.id : null, unitTitle: mode === 'unit' ? localized(unit.title) : null, questions, answers: [], index: 0, submitted: false, activity: null };
    state.view = 'subject'; state.section = 'exams';
    render();
  }

  function recordActivity(subject, kind, mode, unitId, questions, answers) {
    let correct = 0;
    const normalizedAnswers = questions.map((question, index) => {
      const answerIndex = answers[index];
      const isCorrect = answerIndex === question.correctIndex;
      if (isCorrect) correct += 1;
      return { questionId: question.id, selectedIndex: Number.isInteger(answerIndex) ? answerIndex : null, correct: isCorrect };
    });
    const score = percent(correct, questions.length);
    const points = correct * (kind === 'exam' ? 20 : 10);
    const unit = unitId ? unitById(subject, unitId) : null;
    const label = `${kind === 'exam' ? (mode === 'unit' ? t('unitExam') : t('comprehensiveExam')) : (mode === 'concept' ? t('conceptMode') : t('comprehensiveMode'))}${unit ? ` · ${localized(unit.title)}` : ''}`;
    const activity = { id: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`, kind, mode, unitId: unitId || null, label, correct, total: questions.length, score, points, at: new Date().toISOString(), answers: normalizedAnswers };
    const record = subjectRecord(subject.id);
    record.activities.push(activity);
    saveJSON(STORAGE_KEY, progress);
    return activity;
  }

  function launchChallenge(subjectId, mode, destination) {
    state.subjectId = subjectId;
    state.view = 'subject';
    state.profileOpen = false;
    const subject = currentSubject();
    if (destination === 'training') {
      state.section = 'training';
      state.trainingMode = mode;
      beginTraining(mode, subject.units[0].id);
    } else {
      state.section = 'exams';
      state.examMode = mode;
      beginExam(mode, subject.units[0].id);
    }
  }

  function render() {
    setDocumentState();
    const body = state.view === 'materials' ? renderMaterials() : state.view === 'challenges' ? renderChallenges() : state.view === 'subject' ? renderSubject(currentSubject()) : renderHome();
    app.innerHTML = `${renderHeader()}${body}<div class="sr-only" aria-live="polite" id="live-region"></div>`;
  }

  app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) {
      if (state.menuOpen && !event.target.closest('.topbar')) { state.menuOpen = false; render(); }
      return;
    }
    const action = button.dataset.action;
    if (action === 'mobile-menu') { state.menuOpen = !state.menuOpen; render(); app.querySelector('.menu-toggle')?.focus(); return; }
    if (action === 'navigate') return navigate(button.dataset.view);
    if (action === 'open-subject') return openSubject(button.dataset.subject);
    if (action === 'language') { const lang = button.dataset.lang; state.lang = lang; persistPreferences(); render(); app.querySelector(`[data-action="language"][data-lang="${lang}"]`)?.focus(); return; }
    if (action === 'theme') { state.theme = state.theme === 'light' ? 'dark' : 'light'; persistPreferences(); render(); app.querySelector('.round-button')?.focus(); return; }
    if (action === 'profile') { state.profileOpen = !state.profileOpen; render(); app.querySelector('.profile-button')?.focus(); return; }
    if (action === 'challenge-filter') { state.challengeFilter = button.dataset.filter; return render(); }
    if (action === 'launch-challenge') return launchChallenge(button.dataset.subject, button.dataset.mode, button.dataset.destination);
    if (action === 'subject-section') {
      state.section = button.dataset.section;
      if (state.section === 'training') state.trainingSession = null;
      if (state.section === 'exams') state.examSession = null;
      return render();
    }
    if (action === 'training-mode') { state.trainingMode = button.dataset.mode; state.trainingSession = null; return render(); }
    if (action === 'start-training') return beginTraining(button.dataset.mode, button.dataset.unit);
    if (action === 'training-answer') {
      state.trainingSession.answers[Number(button.dataset.index)] = Number(button.dataset.choice);
      state.trainingSession.index = Number(button.dataset.index);
      return render();
    }
    if (action === 'training-prev') { state.trainingSession.index = Math.max(0, state.trainingSession.index - 1); return render(); }
    if (action === 'training-next') { state.trainingSession.index = Math.min(state.trainingSession.questions.length - 1, state.trainingSession.index + 1); return render(); }
    if (action === 'training-nav') { state.trainingSession.index = Number(button.dataset.index); return render(); }
    if (action === 'finish-training') {
      const session = state.trainingSession;
      const activity = recordActivity(currentSubject(), 'training', session.mode, session.unitId, session.questions, session.answers);
      session.activity = activity; session.completed = true;
      return render();
    }
    if (action === 'restart-training') { const previous = state.trainingSession; return beginTraining(previous.mode, previous.unitId || currentSubject().units[0].id); }
    if (action === 'exam-mode') { state.examMode = button.dataset.mode; state.examSession = null; return render(); }
    if (action === 'start-exam') return beginExam(button.dataset.mode, button.dataset.unit);
    if (action === 'exam-answer') { state.examSession.answers[Number(button.dataset.index)] = Number(button.dataset.choice); return render(); }
    if (action === 'exam-nav') { state.examSession.index = Number(button.dataset.index); return render(); }
    if (action === 'exam-prev') { state.examSession.index = Math.max(0, state.examSession.index - 1); return render(); }
    if (action === 'exam-next') { state.examSession.index = Math.min(state.examSession.questions.length - 1, state.examSession.index + 1); return render(); }
    if (action === 'submit-exam') {
      const session = state.examSession;
      const answered = session.answers.filter((answer) => Number.isInteger(answer)).length;
      if (answered < session.questions.length && !window.confirm(t('unansweredWarning'))) return;
      const subject = currentSubject();
      const questions = session.questions.map((entry) => subject.questions.find((item) => item.id === entry.id));
      session.activity = recordActivity(subject, 'exam', session.mode, session.unitId, questions, session.answers);
      session.submitted = true;
      return render();
    }
    if (action === 'restart-exam') { const previous = state.examSession; return beginExam(previous.mode, previous.unitId || currentSubject().units[0].id); }
  });

  app.addEventListener('input', (event) => {
    if (event.target.id === 'material-search') {
      state.materialSearch = event.target.value;
      const results = app.querySelector('.materials-results');
      if (results) results.innerHTML = renderMaterialCards();
    } else if (event.target.id === 'content-search') {
      state.contentSearch = event.target.value;
      const results = app.querySelector('.content-question-list');
      if (results) {
        const subject = currentSubject();
        const unit = unitById(subject, state.contentUnitId || subject.units[0].id);
        results.innerHTML = renderContentQuestions(subject.questions.filter((item) => item.unitId === unit.id));
      }
    }
  });

  app.addEventListener('change', (event) => {
    if (event.target.id === 'content-unit') {
      state.contentUnitId = event.target.value;
      state.contentSearch = '';
      return render();
    }
    if (event.target.id === 'training-unit') { state.trainingUnitId = event.target.value; return render(); }
    if (event.target.id === 'exam-unit') { state.examUnitId = event.target.value; return render(); }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.menuOpen) {
      state.menuOpen = false;
      render();
      app.querySelector('.menu-toggle')?.focus();
    }
  });

  render();
}());

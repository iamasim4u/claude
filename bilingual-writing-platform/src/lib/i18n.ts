export type Locale = "en" | "ar";

export const translations = {
  en: {
    // Navigation
    home: "Home",
    works: "Works",
    profile: "Profile",
    admin: "Admin",
    signIn: "Sign In",
    signOut: "Sign Out",
    language: "العربية",

    // Home
    heroTitle: "A Space for Words",
    heroSubtitle: "Stories, poems, and novels in two languages",
    featuredWorks: "Featured Works",
    browseAll: "Browse All Works",
    latestWorks: "Latest Works",

    // Work types
    poem: "Poem",
    short_story: "Short Story",
    article: "Article",
    novel: "Novel",
    all: "All",

    // Languages
    en: "English",
    ar: "Arabic",
    allLanguages: "All Languages",

    // Work page
    tableOfContents: "Table of Contents",
    chapters: "Chapters",
    readNow: "Read Now",
    continueReading: "Continue Reading",
    publishedOn: "Published",
    description: "Description",

    // Reader
    previousChapter: "Previous",
    nextChapter: "Next",
    backToWork: "Back to Work",
    fontSize: "Font Size",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    small: "S",
    medium: "M",
    large: "L",

    // Comments
    comments: "Comments",
    writeComment: "Write a comment...",
    postComment: "Post",
    editComment: "Edit",
    deleteComment: "Delete",
    cancelEdit: "Cancel",
    saveEdit: "Save",
    reportComment: "Report",
    reportReason: "Why are you reporting this comment?",
    submitReport: "Submit Report",
    cancelReport: "Cancel",
    noComments: "No comments yet. Be the first to share your thoughts.",
    signInToComment: "Sign in to leave a comment",
    commentTooShort: "Comment must be at least 5 characters",
    commentTooLong: "Comment must be less than 1000 characters",
    rateLimited: "Please wait before posting another comment",
    deleteConfirm: "Are you sure you want to delete this comment?",
    reported: "Reported",

    // Profile
    myProfile: "My Profile",
    recentlyRead: "Recently Read",
    noReadingHistory: "No reading history yet. Start exploring!",

    // Admin
    dashboard: "Dashboard",
    manageWorks: "Manage Works",
    manageSections: "Manage Sections",
    moderateComments: "Moderate Comments",
    createWork: "Create Work",
    editWork: "Edit Work",
    createSection: "Create Section",
    editSection: "Edit Section",
    title: "Title",
    slug: "Slug",
    type: "Type",
    content: "Content",
    published: "Published",
    unpublished: "Draft",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    publish: "Publish",
    unpublish: "Unpublish",
    orderIndex: "Order",
    coverImage: "Cover Image URL",
    moveUp: "Move Up",
    moveDown: "Move Down",
    hideComment: "Hide",
    unhideComment: "Show",
    hidden: "Hidden",
    totalWorks: "Total Works",
    totalComments: "Total Comments",
    totalUsers: "Total Users",
    recentComments: "Recent Comments",

    // Footer
    copyright: "All rights reserved.",

    // Misc
    loading: "Loading...",
    error: "Something went wrong",
    notFound: "Not found",
    search: "Search works...",
    noResults: "No results found",
    filterByType: "Filter by type",
    filterByLanguage: "Filter by language",
  },
  ar: {
    // Navigation
    home: "الرئيسية",
    works: "الأعمال",
    profile: "الملف الشخصي",
    admin: "لوحة التحكم",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    language: "English",

    // Home
    heroTitle: "مساحة للكلمات",
    heroSubtitle: "قصص وقصائد وروايات بلغتين",
    featuredWorks: "أعمال مميزة",
    browseAll: "تصفح جميع الأعمال",
    latestWorks: "أحدث الأعمال",

    // Work types
    poem: "قصيدة",
    short_story: "قصة قصيرة",
    article: "مقال",
    novel: "رواية",
    all: "الكل",

    // Languages
    en: "الإنجليزية",
    ar: "العربية",
    allLanguages: "جميع اللغات",

    // Work page
    tableOfContents: "فهرس المحتويات",
    chapters: "الفصول",
    readNow: "اقرأ الآن",
    continueReading: "تابع القراءة",
    publishedOn: "تاريخ النشر",
    description: "الوصف",

    // Reader
    previousChapter: "السابق",
    nextChapter: "التالي",
    backToWork: "العودة إلى العمل",
    fontSize: "حجم الخط",
    theme: "المظهر",
    light: "فاتح",
    dark: "داكن",
    small: "ص",
    medium: "م",
    large: "ك",

    // Comments
    comments: "التعليقات",
    writeComment: "اكتب تعليقاً...",
    postComment: "نشر",
    editComment: "تعديل",
    deleteComment: "حذف",
    cancelEdit: "إلغاء",
    saveEdit: "حفظ",
    reportComment: "إبلاغ",
    reportReason: "لماذا تبلغ عن هذا التعليق؟",
    submitReport: "إرسال البلاغ",
    cancelReport: "إلغاء",
    noComments: "لا توجد تعليقات بعد. كن أول من يشارك أفكاره.",
    signInToComment: "سجل دخولك لإضافة تعليق",
    commentTooShort: "يجب أن يكون التعليق ٥ أحرف على الأقل",
    commentTooLong: "يجب أن يكون التعليق أقل من ١٠٠٠ حرف",
    rateLimited: "يرجى الانتظار قبل نشر تعليق آخر",
    deleteConfirm: "هل أنت متأكد من حذف هذا التعليق؟",
    reported: "تم الإبلاغ",

    // Profile
    myProfile: "ملفي الشخصي",
    recentlyRead: "قرأت مؤخراً",
    noReadingHistory: "لا يوجد سجل قراءة بعد. ابدأ الاستكشاف!",

    // Admin
    dashboard: "لوحة التحكم",
    manageWorks: "إدارة الأعمال",
    manageSections: "إدارة الأقسام",
    moderateComments: "إدارة التعليقات",
    createWork: "إنشاء عمل",
    editWork: "تعديل العمل",
    createSection: "إنشاء قسم",
    editSection: "تعديل القسم",
    title: "العنوان",
    slug: "الرابط المختصر",
    type: "النوع",
    content: "المحتوى",
    published: "منشور",
    unpublished: "مسودة",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    publish: "نشر",
    unpublish: "إلغاء النشر",
    orderIndex: "الترتيب",
    coverImage: "رابط صورة الغلاف",
    moveUp: "تحريك لأعلى",
    moveDown: "تحريك لأسفل",
    hideComment: "إخفاء",
    unhideComment: "إظهار",
    hidden: "مخفي",
    totalWorks: "إجمالي الأعمال",
    totalComments: "إجمالي التعليقات",
    totalUsers: "إجمالي المستخدمين",
    recentComments: "تعليقات حديثة",

    // Footer
    copyright: "جميع الحقوق محفوظة.",

    // Misc
    loading: "جاري التحميل...",
    error: "حدث خطأ ما",
    notFound: "غير موجود",
    search: "ابحث في الأعمال...",
    noResults: "لا توجد نتائج",
    filterByType: "تصفية حسب النوع",
    filterByLanguage: "تصفية حسب اللغة",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key] ?? translations.en[key] ?? key;
}

export function formatDate(date: Date | string, locale: Locale): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Riyadh",
  }).format(d);
}

export function formatDateTime(date: Date | string, locale: Locale): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Riyadh",
  }).format(d);
}

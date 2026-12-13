// תצורה ותוכן מרכזיים לאתר התדמית.
//
// ⚠️ שדות המסומנים ב-PLACEHOLDER הועתקו מהאתר הישן ונוצרו שם ע"י AI.
// הם אינם פרטים אמיתיים — יש להחליף אותם לפני עלייה לאוויר עם דומיין אמיתי.

/**
 * שם הסטודיו.
 *
 * תיקון באג: באתר הישן זה נכתב "ליטבק-تواشي" — חצי מהמילה בכתב ערבי
 * במקום עברית, ככל הנראה תוצאה של תרגום אוטומטי שגוי. התעתיק הנכון
 * של Tuashi לעברית הוא "טואשי".
 */
export const STUDIO_NAME = "ליטבק-טואשי";
export const STUDIO_NAME_FULL = "ליטבק-טואשי עיצוב פנים";
export const STUDIO_NAME_EN = "Litvak-Tuashi Interior Design";

export const contact = {
  // כתובת, טלפון ואימיילים — פרטים אמיתיים שהילה מסרה ב-2026-08-30.
  // display — כפי שהילה ביקשה שיוצג.
  // href — E.164 לקישור החיוג. whatsapp — אותו מספר בלי + ובלי רווחים,
  // כפי ש-wa.me דורש.
  // כל פרט קשר משויך לבעליו, כדי שפונה יידע למי הוא מגיע. owner הוא מפתח
  // ל-people במילון, שם השם כתוב בכל שפה. הכתובת במילון (contactPage.address).
  // להוספת הטלפון של בן — עוד רשומה כאן, ושאר האתר יתעדכן לבד.
  phones: [
    {
      owner: "sigal",
      display: "+972 528585179",
      href: "+972528585179",
      whatsapp: "972528585179",
    },
    {
      owner: "ben",
      display: "+972 526400860",
      href: "+972526400860",
      whatsapp: "972526400860",
    },
  ],
  emails: [
    { owner: "sigal", address: "sigal.litvak@gmail.com" },
    { owner: "ben", address: "bentuashi@gmail.com" },
  ],
  // אינסטגרם — שמות המשתמשים שהילה מסרה. מוצגים בפוטר ובעמוד צור קשר.
  instagram: [
    { owner: "sigal", handle: "sigal_litvak" },
    { owner: "ben", handle: "tuashi_ben" },
  ],
};

/** תמונות המעצבים, באותו סדר כמו founders במילון. חתוכות מראש לריבוע. */
export const founderPhotos = ["/sigal-portrait.jpg", "/ben-sq.jpg"];

/**
 * כתבות שפורסמו על פרויקטים של הסטודיו — מתיקיית "פרסומים" של סיגל ב-Drive.
 * הכותרות והקרדיטים במילון (publications), באותו סדר.
 * width/height = מידות הקובץ, כדי להציג כל כתבה ביחס המקורי שלה בלי חיתוך.
 */
export const publications = [
  {
    image: "/publications/double-profit-industrial.jpg",
    width: 1457,
    height: 2400,
  },
  {
    image: "/publications/mini-penthouse-center.jpg",
    width: 1369,
    height: 985,
  },
  {
    image: "/publications/different-standard.jpg",
    width: 749,
    height: 1074,
  },
  {
    image: "/publications/mindfulness-home.jpg",
    width: 964,
    height: 652,
  },
  {
    image: "/publications/clean-look.jpg",
    width: 596,
    height: 408,
  },
];

/** באנרים לראשי העמודים: שם קובץ באחסון (ראו IMAGE_BASE), או נתיב מקומי ב-public שמתחיל ב-/. */
export const banners = {
  home: "/hero-house.jpg",
  projects: "/banners/projects.jpg",
  /** צילום אדריכלי מפרויקט הווילה. הבאנר הישן מ-Base44 היה הדמיה גנרית,
   *  לא עבודה של הסטודיו. */
  about: "/portfolio/villa-tel-aviv/04.jpg",
  process: "/banners/process.jpg",
  contact: "/banners/contact.jpg",
};

/** הלוגו של הסטודיו. קובץ מקומי ב-public — הרקע הלבן הוסר
 *  והקווים נצבעו בלבן, כי האתר כהה. ראו logo-black.png לרקע בהיר. */
export const LOGO = "/logo-white.png";

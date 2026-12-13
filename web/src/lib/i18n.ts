// שתי שפות: עברית בשורש האתר (/about), אנגלית תחת /en (/en/about).
// כל עמוד קיים בשתיהן באותו נתיב, ולכן מעבר שפה הוא רק הוספה או הסרה של /en.

export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];

const EN_PREFIX = "/en";

/** נתיב בשפה הנתונה. path הוא הנתיב העברי, למשל "/about" או "/#projects". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "he") return path;
  if (path === "/") return EN_PREFIX;
  if (path.startsWith("/#")) return `${EN_PREFIX}${path.slice(1)}`;
  return `${EN_PREFIX}${path}`;
}

/** הנתיב העברי המקביל לנתיב כלשהו באתר. */
export function basePath(pathname: string): string {
  if (pathname === EN_PREFIX) return "/";
  if (pathname.startsWith(`${EN_PREFIX}/`))
    return pathname.slice(EN_PREFIX.length);
  return pathname;
}

export function localeOf(pathname: string): Locale {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`)
    ? "en"
    : "he";
}

export const htmlAttrs: Record<Locale, { lang: string; dir: "rtl" | "ltr" }> = {
  he: { lang: "he", dir: "rtl" },
  en: { lang: "en", dir: "ltr" },
};

/** קישורי hreflang לעמוד, לפי הנתיב העברי שלו. */
export function alternates(path: string, locale: Locale) {
  return {
    canonical: localePath(locale, path),
    languages: {
      he: localePath("he", path),
      en: localePath("en", path),
      "x-default": localePath("he", path),
    },
  };
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { basePath, localePath, type Locale } from "@/lib/i18n";

export function SiteHeader({
  locale,
  nav,
  labels,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  labels: Dictionary["header"];
}) {
  const pathname = usePathname();
  // הנתיב בלי /en — ההשוואות למטה נכתבו פעם אחת לשתי השפות.
  const path = basePath(pathname);
  const otherLocale: Locale = locale === "he" ? "en" : "he";
  // התפריט הנייד זוכר באיזה עמוד נפתח, ונחשב פתוח רק שם — כך מעבר עמוד
  // סוגר אותו בלי setState בתוך effect (שגורם לרינדור כפול).
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // רק חלק מהעמודים נפתחים בצילום מלא־רוחב. שם הכותרת שקופה מעל הצילום;
  // בשאר, ואחרי גלילה, היא פס כהה — הפס הבהיר נבלע ברקע ונראה כבד מדי.
  // בשני המצבים הלוגו והניווט בהירים.
  const heroPages = ["/", "/about", "/projects", "/process", "/contact"];
  const hasHero = heroPages.includes(path) || path.startsWith("/projects/");
  const onImage = hasHero && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        onImage
          ? "bg-gradient-to-b from-black/45 to-transparent"
          : "bg-ink/95 shadow-sm backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href={localePath(locale, "/")}
          className="shrink-0"
          aria-label={labels.homeAria}
        >
          <Image
            src="/logo-white.png"
            alt=""
            width={470}
            height={170}
            priority
            className="h-12 w-auto sm:h-[62px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            // קישורי עוגן ("/#projects") גוללים בתוך עמוד הבית ואינם
            // עמוד נפרד — אין להם מצב "פעיל".
            const active = item.href.includes("#")
              ? false
              : item.href === "/"
                ? path === "/"
                : path.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                aria-current={active ? "page" : undefined}
                className={`text-[15px] tracking-wide transition-colors ${
                  active ? "text-sand" : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* מעבר שפה: אותו עמוד בשפה השנייה. <a> ולא Link, כי לכל שפה
              layout שורש משלה (lang ו-dir), והמעבר טוען את העמוד מחדש ממילא. */}
          <a
            href={localePath(otherLocale, path)}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={labels.switchAria}
            className="rounded-sm border border-white/30 px-3 py-1.5 text-sm text-white/85 transition-colors hover:border-white hover:text-white"
          >
            {labels.switchLabel}
          </a>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            className="grid h-10 w-10 place-items-center text-white md:hidden"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute inset-x-0 top-0 h-px bg-current transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 top-2 h-px bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 top-4 h-px bg-current transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-ink px-5 pb-6 pt-2 md:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className="block border-b border-white/10 py-4 text-base text-white/90"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

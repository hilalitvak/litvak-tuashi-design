import type { Metadata } from "next";
import { Assistant, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/dictionaries";
import { htmlAttrs, type Locale } from "@/lib/i18n";

// לכל שפה layout שורש משלה (app/(he) ו-app/(en)), כי lang ו-dir יושבים על
// <html>. שניהם מרנדרים את המעטפת הזו, כך שהעיצוב מוגדר במקום אחד.

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

/** הכתובת הקבועה של האתר, לקישורי hreflang ו-canonical מלאים. */
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export function rootMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.studioName, template: `%s | ${t.studioName}` },
    description: t.meta.description,
    openGraph: {
      title: t.studioName,
      description: t.meta.description,
      locale: t.meta.ogLocale,
      type: "website",
    },
  };
}

export function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getDictionary(locale);
  const { lang, dir } = htmlAttrs[locale];
  return (
    <html
      lang={lang}
      dir={dir}
      className={`${assistant.variable} ${montserrat.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader locale={locale} nav={t.nav} labels={t.header} />
        <main className="flex-1">{children}</main>
        <SiteFooter
          locale={locale}
          studioName={t.studioName}
          labels={t.footer}
          people={t.people}
        />
      </body>
    </html>
  );
}

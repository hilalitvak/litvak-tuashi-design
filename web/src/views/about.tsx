import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/page-banner";
import { PublicationsGallery } from "@/components/publications-gallery";
import { ButtonLink } from "@/components/ui";
import { getDictionary } from "@/lib/dictionaries";
import { alternates, localePath, type Locale } from "@/lib/i18n";
import { banners, founderPhotos, publications } from "@/lib/site";

export function aboutMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).about;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates("/about", locale),
  };
}

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = publications.map((pub, i) => ({
    ...pub,
    ...t.publications[i],
  }));

  return (
    // באנר צילום אדריכלי בראש, כמו בשאר העמודים הפנימיים. הוא נמוך
    // כדי שהמעצבים עדיין יתחילו להיראות במסך הראשון.
    <>
      <PageBanner
        image={banners.about}
        title={t.about.bannerTitle}
        subtitle={t.about.tagline}
        priority
      />
      <div className="mx-auto max-w-5xl px-5 pb-10 pt-6 sm:px-8">
        <header className="text-center">
          <p className="mx-auto max-w-2xl leading-relaxed text-ink-soft">
            {t.about.intro}
          </p>
        </header>

        {/* פורטרט וטקסט זה לצד זה — קומפקטי בהרבה מתמונה מעל טקסט. */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {t.founders.map((person, i) => (
            <article key={person.name} className="flex gap-5">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-sm border border-rule bg-panel">
                <Image
                  src={founderPhotos[i]}
                  alt={person.name}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h2 className="font-display text-xl font-light text-ink">
                  {person.name}
                </h2>
                <p className="mt-0.5 text-sm text-brass">{person.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {person.bio}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* הזמנה לגלול: הפרסומים בתחתית העמוד, ומי שקורא על המעצבים
          לא אמור לפספס אותם. */}
        <p className="mt-6 text-center">
          <a
            href="#publications"
            className="group inline-flex items-center gap-2 text-base text-brass transition-colors hover:text-ink sm:text-lg"
          >
            {t.about.publicationsLink}
            <span
              aria-hidden
              className="inline-block transition-transform group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
        </p>

        <div className="rule-line mt-8" />

        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {t.values.map((value) => (
            <div key={value.title}>
              <h2 className="font-display text-base text-brass">
                {value.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {value.body}
              </p>
            </div>
          ))}
        </div>

        <div className="rule-line mt-8" />

        {/*
        פרסומים בסגנון עמוד מגזין: תמונות גדולות ביחס המקורי שלהן, בלי מסגרת,
        בשני טורים מדורגים (CSS columns) — כך כתבה לאורך וכתבה לרוחב יושבות
        זו לצד זו בלי חיתוך ובלי רווחים ריקים.
      */}
        <section
          id="publications"
          className="mt-10 scroll-mt-20"
          aria-labelledby="publications-title"
        >
          <h2
            id="publications-title"
            className="text-center font-display text-3xl font-light text-ink sm:text-4xl"
          >
            {t.about.publicationsTitle}
          </h2>
          {t.about.publicationsNote && (
            <p className="mt-3 text-center text-sm text-ink-soft">
              {t.about.publicationsNote}
            </p>
          )}

          <PublicationsGallery items={items} labels={t.publicationViewer} />
        </section>

        <div className="mt-8 text-center">
          <ButtonLink href={localePath(locale, "/contact")}>
            {t.about.cta}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

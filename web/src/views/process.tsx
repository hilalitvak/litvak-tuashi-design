import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { getDictionary } from "@/lib/dictionaries";
import { alternates, localePath, type Locale } from "@/lib/i18n";
import { banners } from "@/lib/site";

export function processMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).process;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates("/process", locale),
  };
}

export function ProcessView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const steps = t.processSteps;
  return (
    <>
      <PageBanner
        image={banners.process}
        title={t.process.bannerTitle}
        subtitle={t.process.bannerSubtitle}
        priority
      />

      <Section>
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          body={t.process.body}
        />

        <ol className="mx-auto mt-10 max-w-3xl">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-6 pb-8 last:pb-0">
              {/* קו הזמן האנכי — מסתיים בשלב האחרון. start ולא right,
                  כדי שיעמוד מתחת למספר גם באנגלית (משמאל לימין). */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-12 bottom-0 start-6 w-px bg-rule"
                />
              )}
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-brass/50 bg-canvas font-display text-brass">
                {i + 1}
              </span>
              <div className="pt-2">
                <h3 className="font-display text-xl font-light text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <section className="border-t border-rule bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-10 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
            {t.process.finalTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            {t.process.finalBody}
          </p>
          <div className="mt-6">
            <ButtonLink href={localePath(locale, "/contact")}>
              {t.process.cta}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

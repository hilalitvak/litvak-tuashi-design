import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import { ButtonLink, ProjectCard, Section } from "@/components/ui";
import { getDictionary } from "@/lib/dictionaries";
import { alternates, localePath, type Locale } from "@/lib/i18n";
import {
  firstParagraph,
  getPortfolioProjects,
  isRender,
} from "@/lib/portfolio";
import { banners } from "@/lib/site";

export function projectsMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).projects;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates("/projects", locale),
  };
}

export async function ProjectsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const to = (path: string) => localePath(locale, path);
  const all = await getPortfolioProjects(locale);
  const projects = all.filter((p) => !isRender(p));
  const renders = all.filter(isRender);

  return (
    <>
      <PageBanner
        image={banners.projects}
        title={t.projects.bannerTitle}
        subtitle={t.projects.bannerSubtitle}
        priority
      />

      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-light text-ink sm:text-5xl">
            {t.projects.builtTitle}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            {t.projects.builtBody}
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={to(`/projects/${project.slug}`)}
              cta={t.card.view}
              excerpt={firstParagraph(project.description)}
            />
          ))}
        </div>
      </Section>

      {renders.length > 0 && (
        // חלק נפרד: פרויקטים שעדיין בתכנון. הטקסט לא משתמש במילה "הדמיה"
        // (בקשת הסטודיו), אבל כן אומר שהתמונות מציגות תכנון ולא ביצוע.
        <section
          id="in-progress"
          aria-labelledby="in-progress-title"
          className="border-t border-rule bg-panel"
        >
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
            <div className="max-w-3xl">
              <h2
                id="in-progress-title"
                className="font-display text-4xl font-light text-ink sm:text-5xl"
              >
                {t.projects.inProgressTitle}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {t.projects.inProgressBody}
              </p>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {renders.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  href={to(`/projects/${project.slug}`)}
                  cta={t.card.viewInProgress}
                  excerpt={firstParagraph(project.description)}
                  badge={t.projects.badge}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-rule bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-10 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
            {t.projects.finalTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            {t.projects.finalBody}
          </p>
          <div className="mt-6">
            <ButtonLink href={to("/contact")}>{t.projects.cta}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

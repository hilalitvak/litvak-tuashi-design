import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui";
import { getDictionary } from "@/lib/dictionaries";
import { alternates, localePath, type Locale } from "@/lib/i18n";
import { img } from "@/lib/images";
import { getPortfolioProjects, getProject, isRender } from "@/lib/portfolio";

export async function projectStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function projectMetadata(
  slug: string,
  locale: Locale,
): Promise<Metadata> {
  const project = await getProject(slug, locale);
  if (!project) return {};
  const t = getDictionary(locale).project;
  return {
    title: project.title,
    description:
      project.description ?? t.metaFallback(project.title, project.location),
    alternates: alternates(`/projects/${slug}`, locale),
  };
}

export async function ProjectView({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const project = await getProject(slug, locale);
  if (!project) notFound();
  const t = getDictionary(locale);
  const to = (path: string) => localePath(locale, path);

  // הבאנר מופיע בראש; אין טעם להציג אותו שוב בתוך הגלריה.
  const gallery = project.gallery.filter(
    (name) => name !== project.banner_image,
  );
  const render = isRender(project);

  return (
    <>
      <section className="relative flex min-h-[40vh] items-end overflow-hidden pt-16">
        <Image
          src={img(project.banner_image)}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="banner-veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8">
          <Link
            href={to(render ? "/projects#in-progress" : "/projects")}
            className="text-sm text-canvas/75 transition-colors hover:text-canvas"
          >
            {render ? t.project.backInProgress : t.project.backAll}
          </Link>
          <h1 className="mt-5 font-display text-4xl font-light text-canvas sm:text-5xl">
            {project.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-canvas/75">
            {project.location && <span>{project.location}</span>}
            {project.category && (
              <>
                <span aria-hidden className="text-canvas/40">
                  |
                </span>
                <span>
                  {t.categoryLabels[project.category] ?? project.category}
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {render && (
        <div className="mx-auto max-w-3xl px-5 pt-6 sm:px-8">
          <p className="border-s-2 border-brass bg-panel px-5 py-4 text-base leading-relaxed text-ink">
            {t.project.inProgressNote}
          </p>
        </div>
      )}

      {project.description && (
        <section className="mx-auto max-w-3xl space-y-5 px-5 py-6 sm:px-8">
          {/* שורה ריקה בתיאור (ב-Supabase) מפרידה בין פסקאות. */}
          {project.description
            .split(/\n\s*\n/)
            .map((para) => para.trim())
            .filter(Boolean)
            .map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink/90">
                {para}
              </p>
            ))}
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8">
        <div
          className={`grid gap-4 sm:grid-cols-2 ${render ? "lg:grid-cols-3" : ""}`}
        >
          {gallery.map((name, i) => (
            <div
              key={name}
              // צילומים: כל תמונה שלישית נפרשת לרוחב מלא, כדי לשבור את המונוטוניות.
              // תמונות התכנון ריבועיות או לאורך, וחיתוך ל-16:9 היה מוחק חצי מהן.
              className={`relative overflow-hidden rounded-sm ${
                render
                  ? "aspect-square"
                  : i % 3 === 0
                    ? "sm:col-span-2 aspect-16/9"
                    : "aspect-4/3"
              }`}
            >
              <Image
                src={img(name)}
                alt={t.project.imageAlt(project.title, i + 1)}
                fill
                sizes={
                  render
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                    : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
                }
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-rule bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-10 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
            {t.project.finalTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            {t.project.finalBody}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <ButtonLink href={to("/contact")}>{t.project.contact}</ButtonLink>
            <ButtonLink href={to("/projects")} variant="outline">
              {render ? t.project.allProjects : t.project.moreProjects}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

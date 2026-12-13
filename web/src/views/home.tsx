import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/page-banner";
import { ScrollToHash } from "@/components/scroll-to-hash";
import { ButtonLink, ProjectCard, SectionHeading } from "@/components/ui";
import { getDictionary } from "@/lib/dictionaries";
import { alternates, localePath, type Locale } from "@/lib/i18n";
import { getPortfolioProjects, isRender } from "@/lib/portfolio";
import { banners, founderPhotos } from "@/lib/site";

// כמה פרויקטים מוצגים בעמוד הבית. כולם מופיעים בעמוד /projects, באותו סדר.
const HOME_PROJECT_COUNT = 4;

export async function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const to = (path: string) => localePath(locale, path);
  // הדמיות לא מוצגות בעמוד הבית — רק פרויקטים שבוצעו.
  const projects = (await getPortfolioProjects(locale))
    .filter((p) => !isRender(p))
    .slice(0, HOME_PROJECT_COUNT);

  return (
    <>
      <ScrollToHash />
      <PageBanner
        image={banners.home}
        alt={t.home.bannerAlt}
        subtitle={t.home.studioLine}
        title={t.home.title}
        full
        priority
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href={to("/projects")} onDark>
            {t.home.ctaProjects}
          </ButtonLink>
          <ButtonLink href={to("/about")} variant="outline" onDark>
            {t.home.ctaDesigners}
          </ButtonLink>
          <ButtonLink href={to("/contact")} variant="outline" onDark>
            {t.home.ctaContact}
          </ButtonLink>
        </div>
      </PageBanner>

      {/* טעימה מתיק העבודות — הפרויקטים הראשונים לפי הסדר; השאר בעמוד /projects. */}
      <section
        id="projects"
        className="scroll-mt-16 border-y border-rule bg-panel"
      >
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
          <SectionHeading
            small
            title={t.home.projectsTitle}
            body={t.home.projectsBody}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                href={to(`/projects/${project.slug}`)}
                cta={t.card.view}
              />
            ))}
          </div>
          <div className="mt-8 text-center">
            <ButtonLink href={to("/projects")} variant="outline">
              {t.home.allProjects}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* המעצבים — טיזר בלבד; הביוגרפיות המלאות בעמוד אודות. */}
      <section id="designers" className="scroll-mt-16">
        <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-12">
          <SectionHeading small title={t.home.designersTitle} />

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {t.founders.map((person, i) => (
              <article key={person.name} className="flex items-center gap-5">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-sm border border-rule bg-panel">
                  <Image
                    src={founderPhotos[i]}
                    alt={person.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-light text-ink">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm text-brass">{person.role}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <ButtonLink href={to("/about")} variant="outline">
              {t.home.readMore}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-10 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
            {t.home.finalTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            {t.home.finalBody}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <ButtonLink href={to("/contact")}>{t.home.finalCta}</ButtonLink>
            <Link
              href={to("/process")}
              className="inline-flex items-center px-2 py-3 text-sm tracking-wide text-ink-soft transition-colors hover:text-brass"
            >
              {t.home.howItWorks}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function homeMetadata(locale: Locale) {
  return { alternates: alternates("/", locale) };
}

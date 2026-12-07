import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import { ButtonLink, ProjectCard, Section } from "@/components/ui";
import {
  firstParagraph,
  getPortfolioProjects,
  isRender,
} from "@/lib/portfolio";
import { banners } from "@/lib/site";

export const metadata: Metadata = {
  title: "פרויקטים",
  description:
    "תיק העבודות של ליטבק-טואשי עיצוב פנים — חללים מעוצבים בקפידה ברחבי הארץ.",
};

// כמו בעמוד הבית: עריכה ב-Supabase Dashboard מופיעה כאן תוך שעה לכל היותר.
export const revalidate = 3600;

export default async function ProjectsPage() {
  const all = await getPortfolioProjects();
  const projects = all.filter((p) => !isRender(p));
  const renders = all.filter(isRender);

  return (
    <>
      <PageBanner
        image={banners.projects}
        title="הפרויקטים שלנו"
        subtitle="גלו את תיק העבודות שלנו עם חללים מעוצבים בקפידה"
        priority
      />

      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-light text-ink sm:text-5xl">
            פרויקטים
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            פרויקטים שתכננו וביצענו עבור לקוחותינו. התמונות הן צילומים של
            החללים כפי שנבנו.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              excerpt={firstParagraph(project.description)}
            />
          ))}
        </div>
      </Section>

      {renders.length > 0 && (
        // חלק נפרד ומסומן בבירור: הדמיות אינן פרויקטים שבוצעו, וגולש לא צריך
        // לנחש את זה.
        <section
          id="renders"
          aria-labelledby="renders-title"
          className="border-t border-rule bg-panel"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-3xl">
              <h2
                id="renders-title"
                className="font-display text-4xl font-light text-ink sm:text-5xl"
              >
                הדמיות
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                הדמיות ממוחשבות של קונספטים עיצוביים מהסטודיו. אלה אינן תמונות
                של פרויקטים שבוצעו, אלא המחשה של כיווני עיצוב, חומרים ופתרונות
                שאנחנו מציעים.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {renders.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  excerpt={firstParagraph(project.description)}
                  badge="הדמיה"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-rule bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
            מוכנים ליצור את הסיפור שלכם?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            בואו נעבוד יחד כדי להפוך את החלל שלכם למשהו יוצא דופן
          </p>
          <div className="mt-10">
            <ButtonLink href="/contact">התחילו את הפרויקט שלכם</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui";
import { getPortfolioProjects, getProject, isRender } from "@/lib/portfolio";
import { img } from "@/lib/images";
import { categoryLabels } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// slug חדש שסיגל תוסיף ייווצר בבקשה הראשונה במקום להחזיר 404 עד הבנייה הבאה.
export const dynamicParams = true;

// כמו בעמוד הבית: עריכה ב-Supabase Dashboard מופיעה כאן תוך שעה לכל היותר.
export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description:
      project.description ??
      `${project.title}${project.location ? ` — ${project.location}` : ""}. מתוך תיק העבודות של ליטבק-טואשי עיצוב פנים.`,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  // הבאנר מופיע בראש; אין טעם להציג אותו שוב בתוך הגלריה.
  const gallery = project.gallery.filter((name) => name !== project.banner_image);
  const render = isRender(project);

  return (
    <>
      <section className="relative flex min-h-[62vh] items-end overflow-hidden pt-20">
        <Image
          src={img(project.banner_image)}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="banner-veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8">
          <Link
            href={render ? "/projects#renders" : "/projects"}
            className="text-sm text-canvas/75 transition-colors hover:text-canvas"
          >
            {render ? "← חזרה להדמיות" : "← חזרה לכל הפרויקטים"}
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
                  {categoryLabels[project.category] ?? project.category}
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {render && (
        <div className="mx-auto max-w-3xl px-5 pt-16 sm:px-8">
          <p className="border-s-2 border-brass bg-panel px-5 py-4 text-base leading-relaxed text-ink">
            התמונות בעמוד זה הן הדמיות ממוחשבות של קונספט עיצובי, ואינן צילומים
            של פרויקט שבוצע.
          </p>
        </div>
      )}

      {project.description && (
        <section className="mx-auto max-w-3xl space-y-5 px-5 py-16 sm:px-8">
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

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8">
        <div
          className={`grid gap-4 sm:grid-cols-2 ${render ? "lg:grid-cols-3" : ""}`}
        >
          {gallery.map((name, i) => (
            <div
              key={name}
              // צילומים: כל תמונה שלישית נפרשת לרוחב מלא, כדי לשבור את המונוטוניות.
              // הדמיות הן ריבועיות או לאורך, וחיתוך ל-16:9 היה מוחק חצי מהן.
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
                alt={`${project.title} — ${render ? "הדמיה" : "תמונה"} ${i + 1}`}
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
        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
          <h2 className="font-display text-3xl font-light text-ink sm:text-4xl">
            אהבתם את מה שראיתם?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink-soft">
            נשמח לשמוע על הפרויקט שלכם ולהתאים לו את הפתרון הנכון.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">צרו קשר</ButtonLink>
            <ButtonLink href="/projects" variant="outline">
              {render ? "לכל הפרויקטים וההדמיות" : "עוד פרויקטים"}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

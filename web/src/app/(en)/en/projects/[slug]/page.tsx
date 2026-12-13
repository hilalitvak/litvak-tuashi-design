import {
  ProjectView,
  projectMetadata,
  projectStaticParams,
} from "@/views/project";

type Params = { params: Promise<{ slug: string }> };

// slug חדש שסיגל תוסיף ייווצר בבקשה הראשונה במקום להחזיר 404 עד הבנייה הבאה.
export const dynamicParams = true;

// כמו בעמוד הבית: עריכה ב-Supabase Dashboard מופיעה כאן תוך שעה לכל היותר.
export const revalidate = 3600;

export const generateStaticParams = projectStaticParams;

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return projectMetadata(slug, "en");
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  return <ProjectView slug={slug} locale="en" />;
}

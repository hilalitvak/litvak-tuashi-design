// תיק העבודות נקרא מבסיס הנתונים, לא מקובץ.
// סיגל ובן מנהלים אותו ב-Supabase Dashboard (Table Editor ו-Storage) —
// בלי שאף אחד יצטרך לגעת בקוד.

import type { Locale } from "@/lib/i18n";
import { createPublicClient } from "@/lib/supabase/public";

export { IMAGE_BASE, img } from "@/lib/images";

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  location: string | null;
  category: string | null;
  description: string | null;
  banner_image: string;
  gallery: string[];
  is_featured: boolean;
  sort_order: number;
  status: string;
};

/**
 * הן מוצגות בחלק "פרויקטים בתהליך" בעמוד הפרויקטים, עם כיתוב שאומר שהתמונות מציגות תכנון ולא ביצוע,
 * הן מוצגות בחלק נפרד בעמוד הפרויקטים, עם כיתוב שמבהיר שאלה הדמיות,
 * ולא מופיעות בעמוד הבית.
 */
export const RENDER_CATEGORY = "Render";

export const isRender = (p: Pick<PortfolioProject, "category">) =>
  p.category === RENDER_CATEGORY;

/** התיאור עד השורה הריקה הראשונה, לתצוגה מקוצרת בכרטיס. */
export const firstParagraph = (text: string | null) =>
  text?.split(/\n\s*\n/)[0]?.trim() || null;

/** השורה כפי שהיא ב-Supabase, עם העמודות של האתר האנגלי. */
type ProjectRow = PortfolioProject & {
  title_en: string | null;
  location_en: string | null;
  description_en: string | null;
};

const COLUMNS =
  "id, slug, title, location, category, description, title_en, location_en, description_en, banner_image, gallery, is_featured, sort_order, status";

/**
 * הפרויקט בשפה הנתונה. באנגלית, כותרת ומיקום חסרים נופלים לעברית (עדיף
 * שם בעברית מכרטיס בלי שם), אבל תיאור חסר נשאר ריק: פסקה שלמה בעברית
 * בעמוד אנגלי נראית כמו תקלה.
 */
function localize(row: ProjectRow, locale: Locale): PortfolioProject {
  const { title_en, location_en, description_en, ...base } = row;
  if (locale === "he") return base;
  return {
    ...base,
    title: title_en?.trim() || base.title,
    location: location_en?.trim() || base.location,
    description: description_en?.trim() || null,
  };
}

export async function getPortfolioProjects(
  locale: Locale = "he",
): Promise<PortfolioProject[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("portfolio_projects")
    .select(COLUMNS)
    .eq("status", "active")
    // מובחרים קודם, ובתוך כל קבוצה לפי sort_order.
    .order("is_featured", { ascending: false })
    .order("sort_order", { ascending: false });

  if (error) {
    console.error("getPortfolioProjects", error);
    return [];
  }
  return ((data as ProjectRow[]) ?? []).map((row) => localize(row, locale));
}

export async function getProject(
  slug: string,
  locale: Locale = "he",
): Promise<PortfolioProject | null> {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data } = await supabase
    .from("portfolio_projects")
    .select(COLUMNS)
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();

  return data ? localize(data as ProjectRow, locale) : null;
}

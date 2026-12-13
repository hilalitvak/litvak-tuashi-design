import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("he");

// הפרויקטים נערכים ב-Supabase Dashboard, בלי פעולה באתר שתרענן את העמוד.
// לכן העמוד נבנה מחדש לכל היותר פעם בשעה, בבקשה הראשונה אחרי שהשעה עברה.
export const revalidate = 3600;

export default function Page() {
  return <HomeView locale="he" />;
}

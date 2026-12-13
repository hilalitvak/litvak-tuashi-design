import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * לקוח לקריאות ציבוריות בלבד — תיק העבודות.
 *
 * בלי עוגיות ובלי session, ולכן אפשר להשתמש בו גם ב-generateStaticParams
 * שרץ בזמן בנייה כשאין בקשת HTTP. הגישה מוגבלת ממילא ע"י ה-RLS:
 * anon רשאי לקרוא רק פרויקטים במצב active.
 */
/*
 * ברירות מחדל לכתובת ולמפתח הציבורי של הפרויקט, כשמשתני הסביבה חסרים.
 * בלעדיהן, סביבות Preview של Vercel (שלא הוגדרו בהן משתנים) נבנו עם תיק
 * עבודות ריק. אין כאן סוד: המפתח publishable נשלח ממילא לכל דפדפן, והגישה
 * מוגבלת ב-RLS לקריאת פרויקטים פעילים בלבד. משתני סביבה, כשהם קיימים,
 * גוברים עליהן.
 */
const DEFAULT_SUPABASE_URL = "https://tegccsfcfwnqtdtaczsl.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_scJMzfP9wb2mB4YfnyrSgQ_rHlhxUag";

export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    DEFAULT_SUPABASE_PUBLISHABLE_KEY;

  return createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

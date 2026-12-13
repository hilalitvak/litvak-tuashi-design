-- הקשחת אבטחה. הוחל ב-Supabase ב-2026-12-13 (migration
-- security_hardening_contact_functions_storage), באישור הילה.
--
-- 1. טופס יצירת הקשר הוחלף בוואטסאפ, ואף אחד לא צריך לכתוב לטבלה הזו
--    בלי התחברות. בלי המדיניות הזו כל אחד יכול היה להציף אותה.
drop policy if exists "contact insert any" on public.contact_messages;

-- 2. פונקציות טריגר לא נועדו להיקרא דרך ה-API. הטריגרים ממשיכים לפעול:
--    הרשאת EXECUTE נבדקת ביצירת הטריגר, לא בהפעלה שלו (נבדק: יצירת פרויקט
--    כמנהלת עדיין יוצרת את 7 התיקיות).
--    is_admin() ו-can_see_project() נשארות פתוחות בכוונה: מדיניות ה-RLS
--    קוראת להן בשם מי ששואל, וחסימה הייתה שוברת את תיק העבודות הציבורי.
--    הן מחזירות רק true/false על השואל עצמו.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.notify_admins_on_client_upload() from public, anon, authenticated;
revoke execute on function public.protect_profile_role() from public, anon, authenticated;
revoke execute on function public.seed_project_folders() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;

-- 3. בדלי ציבורי הקבצים מוגשים בכתובת ציבורית בלי RLS. המדיניות הזו רק
--    הוסיפה את היכולת לקבל רשימה של כל הקבצים בדלי. המנהלות שומרות על גישה
--    מלאה דרך "portfolio admin write" (FOR ALL).
drop policy if exists "portfolio public read" on storage.objects;

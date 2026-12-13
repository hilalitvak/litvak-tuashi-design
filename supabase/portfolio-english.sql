-- עמודות לאתר האנגלי (/en). הוחל ב-Supabase ב-2026-12-13 (migration
-- portfolio_projects_english_columns). ה-RLS לא השתנה: המדיניות של הטבלה
-- היא ברמת השורה, ולכן חלה גם על העמודות החדשות.
--
-- title_en / location_en ריקים -> האתר האנגלי מציג את העברית.
-- description_en ריק -> אין תיאור באנגלית (לא מציגים פסקה בעברית בעמוד אנגלי).
alter table public.portfolio_projects
  add column if not exists title_en text,
  add column if not exists location_en text,
  add column if not exists description_en text;

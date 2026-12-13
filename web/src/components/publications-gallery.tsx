"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import type { publications as publicationImages } from "@/lib/site";

/** תמונת הכתבה (מ-site.ts) יחד עם הטקסטים שלה בשפת העמוד (מהמילון). */
type Publication = (typeof publicationImages)[number] &
  Dictionary["publications"][number];

/** הכיתובים של החלונית. פונקציות לא עוברות לרכיב לקוח, ולכן מחרוזות. */
export type ViewerLabels = {
  articlePrefix: string;
  articleFallback: string;
  zoomIn: string;
  zoomOut: string;
  close: string;
};

/**
 * רשת הפרסומים וחלונית התצוגה שלהם.
 *
 * לחיצה על כתבה פותחת אותה בחלונית גדולה באותו עמוד (dialog מובנה של
 * הדפדפן: מלכודת פוקוס, Esc וקורא מסך מגיעים בחינם). בחלונית אפשר להגדיל
 * לגודל המקורי כדי לקרוא את הטקסט ולגלול בתוכו, ולסגור בכפתור, ב-Esc או
 * בלחיצה על הרקע. הקישור ל-href נשאר, כך שבלי JavaScript הכתבה עדיין נפתחת.
 */
export function PublicationsGallery({
  items,
  labels,
}: {
  items: Publication[];
  labels: ViewerLabels;
}) {
  const articleLabel = (title: string) => `${labels.articlePrefix} "${title}"`;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Publication | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const open = (item: Publication) => {
    setCurrent(item);
    setZoomed(false);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  // העמוד שמאחורי החלונית לא גולל בזמן שהיא פתוחה.
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = current ? "hidden" : "";
    return () => {
      root.style.overflow = "";
    };
  }, [current]);

  return (
    <>
      <ul className="mt-8 gap-x-12 sm:columns-2">
        {items.map((item) => (
          <li key={item.image} className="mb-10 break-inside-avoid">
            <a
              href={item.image}
              onClick={(e) => {
                e.preventDefault();
                open(item);
              }}
              className="group block"
            >
              <Image
                src={item.image}
                alt={articleLabel(item.title)}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 490px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full shadow-[0_24px_48px_-24px_rgba(28,27,25,0.45)] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_32px_56px_-24px_rgba(28,27,25,0.55)]"
              />
              {/* כיתוב אחיד: שם הכתבה ומקום הפרסום בשורה אחת, הקרדיטים
                  בשנייה — אותו פונט, גודל וצבע לכל הפרטים. */}
              <h3 className="mt-4 text-sm leading-relaxed text-ink-soft transition-colors group-hover:text-ink">
                {item.title} · {item.outlet}
                {item.credit && (
                  <>
                    <br />
                    {item.credit}
                  </>
                )}
              </h3>
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={
          current ? articleLabel(current.title) : labels.articleFallback
        }
        onClose={() => setCurrent(null)}
        // לחיצה על הרקע (ה-dialog עצמו, מחוץ לתוכן) סוגרת.
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 backdrop:bg-transparent"
      >
        {current && (
          <div
            className="flex h-full flex-col"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
              <p className="min-w-0 truncate text-sm text-white/80">
                {current.title} · {current.outlet}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-pressed={zoomed}
                  className="rounded-sm border border-white/30 px-3 py-1.5 text-sm transition-colors hover:bg-white/10"
                >
                  {zoomed ? labels.zoomOut : labels.zoomIn}
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label={labels.close}
                  className="grid h-9 w-9 place-items-center rounded-sm text-2xl leading-none transition-colors hover:bg-white/10"
                >
                  ×
                </button>
              </div>
            </div>

            {/* במצב מוגדל התמונה בגודלה המקורי, והאזור הזה גולל. */}
            <div
              className={`min-h-0 flex-1 ${
                zoomed
                  ? "overflow-auto"
                  : "flex items-center justify-center overflow-hidden px-4 pb-6 sm:px-6"
              }`}
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <Image
                src={current.image}
                alt={articleLabel(current.title)}
                width={current.width}
                height={current.height}
                sizes="100vw"
                onClick={() => setZoomed((z) => !z)}
                className={
                  zoomed
                    ? "mx-auto block h-auto max-w-none cursor-zoom-out"
                    : "h-auto max-h-full w-auto max-w-full cursor-zoom-in object-contain"
                }
                style={zoomed ? { width: current.width } : undefined}
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

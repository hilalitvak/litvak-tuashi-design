import "./globals.css";
import type { Metadata } from "next";
import { Assistant, Montserrat } from "next/font/google";
import Link from "next/link";

// עמוד 404 לכתובת שלא קיימת בכלל. יש לאתר שני layout שורש (עברית ואנגלית),
// ולכן אין layout אחד ש-not-found רגיל יכול לשבת בתוכו. הדף דו-לשוני כי
// אין דרך לדעת באיזו שפה המבקר.

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  display: "swap",
});
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 | ליטבק-טואשי עיצוב פנים",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${assistant.variable} ${montserrat.variable} h-full`}
    >
      <body className="grid min-h-full place-items-center bg-canvas px-5 font-sans text-ink">
        <div className="text-center">
          <p className="font-display text-5xl font-light text-brass">404</p>
          <h1 className="mt-4 font-display text-2xl font-light">
            העמוד לא נמצא
          </h1>
          <p className="mt-2 text-ink-soft" lang="en" dir="ltr">
            Page not found
          </p>
          <p className="mt-8 flex justify-center gap-6 text-sm">
            <Link href="/" className="text-ink hover:text-brass">
              לעמוד הבית
            </Link>
            <Link href="/en" lang="en" className="text-ink hover:text-brass">
              English home page
            </Link>
          </p>
        </div>
      </body>
    </html>
  );
}

import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

export function SiteFooter({
  locale,
  studioName,
  labels,
}: {
  locale: Locale;
  studioName: string;
  labels: Dictionary["footer"];
}) {
  const year = new Date().getFullYear();

  // פוטר מינימלי. הניווט כבר בכותרת ופרטי הקשר בעמוד ייעודי — שניהם
  // היו כפילות. נשארו רק השם וקישורי החובה המשפטיים.
  return (
    <footer className="border-t border-rule bg-panel">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-ink-soft sm:px-8">
        <p>
          © {year} {studioName}. {labels.rights}
        </p>
        <p className="flex gap-5">
          <Link
            href={localePath(locale, "/privacy")}
            className="transition-colors hover:text-ink"
          >
            {labels.privacy}
          </Link>
          <Link
            href={localePath(locale, "/terms")}
            className="transition-colors hover:text-ink"
          >
            {labels.terms}
          </Link>
        </p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { InstagramIcon, instagramUrl } from "@/components/instagram-icon";
import { localePath, type Locale } from "@/lib/i18n";
import { contact } from "@/lib/site";

export function SiteFooter({
  locale,
  studioName,
  labels,
  people,
}: {
  locale: Locale;
  studioName: string;
  labels: Dictionary["footer"];
  people: Dictionary["people"];
}) {
  const year = new Date().getFullYear();

  // פוטר מינימלי. הניווט כבר בכותרת ופרטי הקשר בעמוד ייעודי — שניהם
  // היו כפילות. נשארו השם, האינסטגרם וקישורי החובה המשפטיים.
  return (
    <footer className="border-t border-rule bg-panel">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-ink-soft sm:px-8">
        <p>
          © {year} {studioName}. {labels.rights}
        </p>
        <p className="flex items-center gap-3">
          <InstagramIcon className="h-4 w-4" />
          <span className="sr-only">{labels.instagram}</span>
          {contact.instagram.map((account, i) => (
            <span key={account.handle} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden>·</span>}
              <a
                href={instagramUrl(account.handle)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                {people[account.owner]}
              </a>
            </span>
          ))}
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

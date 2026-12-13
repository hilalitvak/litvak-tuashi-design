import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { InstagramIcon, instagramUrl } from "@/components/instagram-icon";
import { localePath, type Locale } from "@/lib/i18n";
import { WhatsAppIcon } from "@/components/whatsapp-button";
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
  const footerWhatsApp =
    contact.phones.find((p) => p.owner === "sigal") ?? contact.phones[0];

  // פוטר מינימלי. הניווט כבר בכותרת ופרטי הקשר בעמוד ייעודי — שניהם
  // היו כפילות. נשארו השם, וואטסאפ (סיגל) ואינסטגרם, וקישורי החובה המשפטיים.
  return (
    <footer className="border-t border-rule bg-panel">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-ink-soft sm:px-8">
        <p>
          © {year} {studioName}. {labels.rights}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* וואטסאפ בפוטר — אייקון אחד, לסיגל בלבד. שני המספרים בעמוד צור קשר. */}
          <a
            href={`https://wa.me/${footerWhatsApp.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.whatsapp}
            title={labels.whatsapp}
            className="transition-colors hover:text-ink"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <ExternalLinks
            icon={InstagramIcon}
            label={labels.instagram}
            links={contact.instagram.map((a) => ({
              href: instagramUrl(a.handle),
              name: people[a.owner],
            }))}
          />
        </div>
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

/** אייקון ואחריו "סיגל · בן" — כל שם קישור חיצוני. label נקרא רק לקורא מסך. */
function ExternalLinks({
  icon: Icon,
  label,
  links,
}: {
  icon: (props: { className?: string }) => React.ReactNode;
  label: string;
  links: { href: string; name: string }[];
}) {
  return (
    <p className="flex items-center gap-3">
      <Icon className="h-4 w-4" />
      <span className="sr-only">{label}</span>
      {links.map((link, i) => (
        <span key={link.href} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden>·</span>}
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            {link.name}
          </a>
        </span>
      ))}
    </p>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { InstagramIcon, instagramUrl } from "@/components/instagram-icon";
import { ContactButton, WhatsAppButton } from "@/components/whatsapp-button";
import { getDictionary } from "@/lib/dictionaries";
import { alternates, type Locale } from "@/lib/i18n";
import { img } from "@/lib/images";
import { banners, contact } from "@/lib/site";

export function contactMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).contactPage;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates("/contact", locale),
  };
}

export function ContactView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    // עמוד אחד, מסך אחד. הוואטסאפ במרכז כי זו הפנייה שבאמת קורית;
    // הטלפון והמייל מתחתיו למי שמעדיף, והמיקום בשוליים.
    //
    // כל הכיתוב כאן לבן במפורש ולא דרך טוקני הערכה הבהירה: הוא יושב
    // על צילום מוכהה, וטקסט בצבע הדיו של גוף האתר פשוט נבלע בו.
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24">
      <Image
        src={img(banners.contact)}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* שכבה כהה וכבדה — הרקע הוא אווירה, לא נושא. */}
      <div className="absolute inset-0 bg-[#141210]/80" />

      <div className="relative mx-auto w-full max-w-xl px-5 py-14 text-center sm:px-8">
        <h1 className="font-display text-3xl font-light text-white sm:text-4xl">
          {t.contactPage.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-white/85">
          {t.contactPage.body}
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {contact.phones.map((phone) => (
            <WhatsAppButton
              key={phone.href}
              number={phone.whatsapp}
              label={t.whatsappWith(t.people[phone.owner])}
              size="large"
            />
          ))}
          {contact.instagram.map((account) => (
            <ContactButton
              key={account.handle}
              href={instagramUrl(account.handle)}
              icon={InstagramIcon}
              label={t.instagramOf(t.people[account.owner])}
              size="large"
            />
          ))}
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {contact.phones.map((phone) => {
            const email = contact.emails.find((e) => e.owner === phone.owner);
            return (
              <div key={phone.href}>
                <p className="text-sm tracking-widest text-sand sm:text-base">
                  {t.people[phone.owner]}
                </p>
                <a
                  href={`tel:${phone.href}`}
                  className="mt-2 block text-base text-white transition-colors hover:text-sand sm:text-lg"
                  dir="ltr"
                >
                  {phone.display}
                </a>
                {email && (
                  <a
                    href={`mailto:${email.address}`}
                    className="mt-1 block text-base text-white transition-colors hover:text-sand sm:text-lg"
                    dir="ltr"
                  >
                    {email.address}
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-14 text-base text-white/70 sm:text-lg">
          {t.contactPage.address}
        </p>
      </div>
    </section>
  );
}

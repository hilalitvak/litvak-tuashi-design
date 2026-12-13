import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/page-banner";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { img } from "@/lib/images";
import { banners, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "צור קשר",
  description:
    "פנו אלינו לדיון בפרויקט שלכם או לקביעת פגישת ייעוץ — ליטבק-טואשי עיצוב פנים.",
};

export default function ContactPage() {
  return (
    // באנר צילום בראש, כמו בשאר העמודים. מתחתיו פרטי הקשר: הוואטסאפ
    // במרכז כי זו הפנייה שבאמת קורית, הטלפון והמייל למי שמעדיף.
    //
    // כל הכיתוב בחלק התחתון לבן במפורש ולא דרך טוקני הערכה הבהירה: הוא
    // יושב על הבאנר המוכהה של סיגל, וטקסט בצבע הדיו פשוט נבלע בו.
    <>
      <PageBanner
        image={banners.contactHero}
        title="דברו איתנו"
        subtitle="הדרך המהירה ביותר להגיע אלינו. בחרו למי לפנות ונחזור אליכם בהקדם."
        priority
      />
      <section className="relative overflow-hidden">
        <Image
          src={img(banners.contact)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* שכבה כהה וכבדה — הרקע הוא אווירה, לא נושא. */}
        <div className="absolute inset-0 bg-[#141210]/80" />

        <div className="relative mx-auto w-full max-w-xl px-5 py-20 text-center sm:px-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {contact.phones.map((phone) => (
              <WhatsAppButton
                key={phone.href}
                number={phone.whatsapp}
                owner={phone.owner}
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
                    {phone.owner}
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
            {contact.address.join(", ")}
          </p>
        </div>
      </section>
    </>
  );
}

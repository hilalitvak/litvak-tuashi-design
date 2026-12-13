import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal";
import { en } from "@/lib/dictionaries/en";
import { alternates } from "@/lib/i18n";
import { contact } from "@/lib/site";

// תרגום של app/(he)/privacy. שינוי באחד מחייב שינוי בשני.

const STUDIO = en.studioName;
const email = contact.emails[0].address;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${STUDIO} collects, uses and protects your information.`,
  alternates: alternates("/privacy", "en"),
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="November 14, 2026"
      updatedLabel={en.legal.updated}
    >
      <LegalSection heading="Who we are">
        <p>
          {STUDIO} (&quot;we&quot;) operates this website. This policy explains
          what information is collected when you browse it or contact us, and
          what rights you have regarding it.
        </p>
        <p>
          For any privacy question, you can email us at{" "}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </LegalSection>

      <LegalSection heading="What information is collected">
        <p>
          <strong>
            The website itself does not collect personal information.
          </strong>{" "}
          It has no forms, no registration and no sign-in.
        </p>
        <p>
          <strong>When you contact us.</strong> A message by WhatsApp, phone or
          email reaches us through the service you chose, together with whatever
          you chose to share, such as your name, phone number and the content of
          your message. Those services are subject to their own privacy
          policies.
        </p>
        <p>
          <strong>Server logs.</strong> Like any website, our hosting provider
          records technical data about requests, such as IP address, browser
          type and the page viewed, for security and operational purposes.
        </p>
        <p>
          We do not use tracking, advertising or analytics tools, and we do not
          build behavioral profiles of visitors.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <ul>
          <li>To get back to you after you contact us</li>
          <li>
            To manage your project and communicate with you during it, if you
            hire us
          </li>
        </ul>
        <p>
          We do not sell personal information, and we do not pass it to third
          parties for marketing purposes.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>This website does not use cookies.</p>
      </LegalSection>

      <LegalSection heading="Where information is stored">
        <p>
          The website is hosted by <a href="https://vercel.com">Vercel</a>, and
          the portfolio images and project details are stored with{" "}
          <a href="https://supabase.com">Supabase</a>. No information about
          website visitors is stored with Supabase.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          Inquiries are kept for as long as they are relevant to following up on
          them. Project materials are kept for the life of the project and for a
          reasonable period afterwards, for record-keeping and professional
          liability. You can ask for earlier deletion at any time.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>You may ask us at any time to:</p>
        <ul>
          <li>Review the information we hold about you</li>
          <li>Correct information that is wrong or out of date</li>
          <li>Delete your information</li>
        </ul>
        <p>
          Email <a href={`mailto:${email}`}>{email}</a> and we will respond
          within a reasonable time.
        </p>
      </LegalSection>

      <LegalSection heading="Minors">
        <p>
          This website is intended for adults. We do not knowingly collect
          information about children under 18.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          If we update this policy, we will change the date at the top of the
          page.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          {STUDIO}, {en.contactPage.address}
          <br />
          <a href={`mailto:${email}`}>{email}</a>
          <br />
          <span dir="ltr">{contact.phones[0].display}</span>
        </p>
        <p>
          See also our <Link href="/en/terms">Terms of Use</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

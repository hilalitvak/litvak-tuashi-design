import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal";
import { en } from "@/lib/dictionaries/en";
import { alternates } from "@/lib/i18n";
import { contact } from "@/lib/site";

// תרגום של app/(he)/terms. שינוי באחד מחייב שינוי בשני.

const STUDIO = en.studioName;
const email = contact.emails[0].address;

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using the ${STUDIO} website.`,
  alternates: alternates("/terms", "en"),
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="November 14, 2026"
      updatedLabel={en.legal.updated}
    >
      <LegalSection heading="General">
        <p>
          These terms apply to the use of the {STUDIO} website. Using the
          website means you accept them. If you do not agree, please do not use
          it.
        </p>
      </LegalSection>

      <LegalSection heading="About this website">
        <p>
          The website presents the studio&apos;s work and lets you contact us.
        </p>
        <p>
          The content of the website is general information about our services
          and is not a binding offer. The terms of each engagement are set out
          in a separate written agreement for every project.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          <strong>Ours.</strong> The photographs, renderings, plans, texts and
          design on this website are the property of {STUDIO} or those acting on
          its behalf. They may not be copied, reproduced or used commercially
          without written permission.
        </p>
        <p>
          <strong>Yours.</strong> Files you send us remain yours. You allow us
          to use them only for the purpose of carrying out the project. Images
          of your project will be published on the website or on social media
          only with your consent.
        </p>
      </LegalSection>

      <LegalSection heading="Availability and liability">
        <p>
          We do our best to keep the website available and working, but we do
          not guarantee uninterrupted or error-free operation. We are not liable
          for indirect damage caused by using the website or by it being
          unavailable.
        </p>
      </LegalSection>

      <LegalSection heading="External links">
        <p>
          The website may contain links to other websites. We have no control
          over them and are not responsible for their content or their privacy
          policies.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          We may update these terms from time to time. The updated version will
          be published here with the date of the update.
        </p>
      </LegalSection>

      <LegalSection heading="Governing law and jurisdiction">
        <p>
          These terms are governed by the laws of the State of Israel, and the
          competent courts in the Tel Aviv district have exclusive jurisdiction.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          {STUDIO}, {en.contactPage.address}
          <br />
          <a href={`mailto:${email}`}>{email}</a>
        </p>
        <p>
          See also our <Link href="/en/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

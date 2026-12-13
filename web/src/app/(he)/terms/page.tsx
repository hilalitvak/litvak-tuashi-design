import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal";
import { he } from "@/lib/dictionaries/he";
import { alternates } from "@/lib/i18n";
import { STUDIO_NAME_FULL, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "תנאי שימוש",
  description: `התנאים לשימוש באתר של ${STUDIO_NAME_FULL}.`,
  alternates: alternates("/terms", "he"),
};

export default function TermsPage() {
  return (
    <LegalPage
      title="תנאי שימוש"
      updated="14 בנובמבר 2026"
      updatedLabel={he.legal.updated}
    >
      <LegalSection heading="כללי">
        <p>
          התנאים האלה חלים על השימוש באתר של {STUDIO_NAME_FULL}. שימוש באתר
          מהווה הסכמה להם. אם אינכם מסכימים — אנא הימנעו משימוש.
        </p>
      </LegalSection>

      <LegalSection heading="מה האתר הזה">
        <p>האתר מציג את עבודות הסטודיו ומאפשר ליצור אתנו קשר.</p>
        <p>
          התוכן באתר הוא מידע כללי על שירותינו ואינו מהווה הצעה מחייבת. תנאי
          התקשרות נקבעים בהסכם נפרד בכתב לכל פרויקט.
        </p>
      </LegalSection>

      <LegalSection heading="קניין רוחני">
        <p>
          <strong>שלנו.</strong> הצילומים, ההדמיות, התוכניות, הטקסטים והעיצוב
          באתר הם קניינם של {STUDIO_NAME_FULL} או של מי מטעמה. אין להעתיק, לשכפל
          או לעשות בהם שימוש מסחרי ללא אישור בכתב.
        </p>
        <p>
          <strong>שלכם.</strong> קבצים שאתם שולחים לנו נשארים שלכם. אתם מאשרים
          לנו להשתמש בהם לצורך ביצוע הפרויקט בלבד. פרסום של תמונות הפרויקט שלכם
          באתר או ברשתות ייעשה רק בהסכמתכם.
        </p>
      </LegalSection>

      <LegalSection heading="זמינות ואחריות">
        <p>
          אנחנו משתדלים שהאתר יהיה זמין ותקין, אך איננו מתחייבים לפעילות רציפה
          וללא תקלות. איננו אחראים לנזק עקיף שייגרם משימוש באתר או מחוסר
          זמינותו.
        </p>
      </LegalSection>

      <LegalSection heading="קישורים חיצוניים">
        <p>
          האתר עשוי להכיל קישורים לאתרים אחרים. אין לנו שליטה עליהם ואיננו
          אחראים לתוכנם או למדיניות הפרטיות שלהם.
        </p>
      </LegalSection>

      <LegalSection heading="שינויים">
        <p>
          אנחנו רשאים לעדכן את התנאים מעת לעת. הנוסח המעודכן יפורסם כאן עם תאריך
          העדכון.
        </p>
      </LegalSection>

      <LegalSection heading="דין וסמכות שיפוט">
        <p>
          על תנאים אלה חלים דיני מדינת ישראל, וסמכות השיפוט הבלעדית נתונה לבתי
          המשפט המוסמכים במחוז תל אביב.
        </p>
      </LegalSection>

      <LegalSection heading="יצירת קשר">
        <p>
          {STUDIO_NAME_FULL}, {he.contactPage.address}
          <br />
          <a href={`mailto:${contact.emails[0].address}`}>
            {contact.emails[0].address}
          </a>
        </p>
        <p>
          ראו גם את <Link href="/privacy">מדיניות הפרטיות</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

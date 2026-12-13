import type { NextConfig } from "next";
import { IMAGE_BASE } from "./src/lib/images";

// הדלי שממנו האתר באמת מגיש את הצילומים. נגזר מ-IMAGE_BASE עצמו, כדי
// שההרשאה כאן לא תלויה במשתנה סביבה ולא תוכל לסטות מהכתובת בקוד.
const imageBase = new URL(IMAGE_BASE);

// כותרות אבטחה לכל תגובה. אין כאן CSP מלא: Next מזריק סקריפטים מוטבעים,
// ו-CSP בלי nonce היה שובר אותם. frame-ancestors לבדו בטוח ומונע הטמעת
// האתר במסגרת באתר זר (clickjacking).
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // לאתר שני layout שורש (עברית ואנגלית). בלי זה אין עמוד 404 לכתובת שלא
  // שייכת לאף אחד מהם. ראו app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: imageBase.hostname,
        pathname: `${imageBase.pathname}**`,
      },
      // צילומי הפרויקטים. כרגע מוגשים מהאחסון שבו Base44 שמרה אותם;
      // לאחר ההעברה לדלי Supabase שלכם — להחליף כאן ולעדכן IMAGE_BASE ב-src/lib/portfolio.ts.
      {
        protocol: "https",
        hostname: "qtrypzzcjebvfcihiynt.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      // דלי Supabase עתידי משלכם — נגזר ממשתנה הסביבה, אם הוגדר.
      ...(process.env.NEXT_PUBLIC_SUPABASE_URL
        ? [
            {
              protocol: "https" as const,
              hostname: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname,
              pathname: "/storage/v1/object/**",
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;

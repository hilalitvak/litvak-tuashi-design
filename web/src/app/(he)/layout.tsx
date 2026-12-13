import "../globals.css";
import { RootShell, rootMetadata } from "@/components/root-shell";

// layout שורש לעברית (lang="he", dir="rtl"). לאנגלית יש אחד משלה ב-(en).
export const metadata = rootMetadata("he");

export default function HebrewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell locale="he">{children}</RootShell>;
}

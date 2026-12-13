import "../globals.css";
import { RootShell, rootMetadata } from "@/components/root-shell";

// layout שורש לאנגלית (lang="en", dir="ltr"), לכל העמודים תחת /en.
export const metadata = rootMetadata("en");

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell locale="en">{children}</RootShell>;
}

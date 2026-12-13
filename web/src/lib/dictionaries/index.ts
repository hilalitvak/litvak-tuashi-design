import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { he, type Dictionary } from "./he";

const dictionaries: Record<Locale, Dictionary> = { he, en };

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];
export type { Dictionary };

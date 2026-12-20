import type { Mode } from "@/lib/types";

export interface Quote {
  text: string;
  /** Who said or wrote it, e.g. "Sage Collins". */
  author?: string;
  /** Where it's from, e.g. "The AuDHD Survival System". Shown in italics. */
  source?: string;
  /** Limit a quote to one mode's random rotation. Leave out to use it in both. */
  modes?: Mode[];
}

/**
 * The random rotation for <QuoteCard />. Add quotes from the book and other
 * sources here. The entry below is a placeholder so the card shows up.
 */
export const QUOTES: Quote[] = [
  {
    text: "Placeholder quote. Replace this list in src/data/quotes.ts.",
    author: "AuDHD Companion",
  },
];

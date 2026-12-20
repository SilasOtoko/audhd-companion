"use client";

import { useState } from "react";
import { QUOTES, type Quote } from "@/data/quotes";
import type { Mode } from "@/lib/types";

interface QuoteCardProps {
  /** Show this exact quote. Leave out to show a random one from QUOTES. */
  quote?: Quote;
  /** With no quote given, only pick from quotes allowed in this mode. */
  mode?: Mode;
  className?: string;
}

function pickRandom(mode?: Mode): Quote | null {
  const pool = mode ? QUOTES.filter((q) => !q.modes || q.modes.includes(mode)) : QUOTES;
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * A quote from the book or another source.
 *   <QuoteCard />                       random quote
 *   <QuoteCard mode="survival" />       random quote suited to survival mode
 *   <QuoteCard quote={{ text, author, source }} />   a specific quote
 * The random pick happens once when the card appears, so it stays put
 * until the view changes. Render it only on the client (as the mode
 * views are) so the server and browser don't pick different quotes.
 */
export function QuoteCard({ quote, mode, className = "" }: QuoteCardProps) {
  const [randomQuote] = useState(() => (quote ? null : pickRandom(mode)));
  const shown = quote ?? randomQuote;
  if (!shown) return null;

  return (
    <figure className={`space-y-3 rounded-xl border-l-4 border-accent bg-card px-5 py-4 ${className}`}>
      <blockquote className="text-lg leading-relaxed">
        <p>&ldquo;{shown.text}&rdquo;</p>
      </blockquote>
      {(shown.author || shown.source) && (
        <figcaption className="text-base text-muted">
          <span aria-hidden="true">&mdash; </span>
          {shown.author}
          {shown.author && shown.source && ", "}
          {shown.source && <cite>{shown.source}</cite>}
        </figcaption>
      )}
    </figure>
  );
}

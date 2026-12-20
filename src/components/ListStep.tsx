"use client";

import { useId, useState, type FormEvent } from "react";
import type { Item } from "@/lib/types";

interface ListStepProps {
  items: Item[];
  suggestions: string[];
  inputLabel: string;
  placeholder: string;
  onAdd: (label: string) => void;
  onRemove: (id: string) => void;
}

/** Pick from suggestions or type your own; shows what's on the list so far. */
export function ListStep({ items, suggestions, inputLabel, placeholder, onAdd, onRemove }: ListStepProps) {
  const [draft, setDraft] = useState("");
  const inputId = useId();
  const listHeadingId = useId();

  const findItem = (label: string) =>
    items.find((item) => item.label.toLowerCase() === label.toLowerCase());

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const label = draft.trim();
    if (!label) return;
    if (!findItem(label)) onAdd(label);
    setDraft("");
  }

  return (
    <div className="space-y-8">
      {suggestions.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Suggestions">
          {suggestions.map((suggestion) => {
            const chosen = findItem(suggestion);
            return (
              <li key={suggestion}>
                <button
                  type="button"
                  aria-pressed={Boolean(chosen)}
                  onClick={() => (chosen ? onRemove(chosen.id) : onAdd(suggestion))}
                  className="min-h-11 rounded-full border-2 border-line bg-card px-4 outline-offset-2 focus-visible:outline-3 focus-visible:outline-fg aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-fg"
                >
                  <span aria-hidden="true">{chosen ? "✓ " : "+ "}</span>
                  {suggestion}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor={inputId} className="block font-medium">
          {inputLabel}
        </label>
        <div className="flex gap-2">
          <input
            id={inputId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={placeholder}
            className="min-h-11 min-w-0 flex-1 rounded-lg border-2 border-line bg-card px-3 outline-offset-2 placeholder:text-muted focus-visible:outline-3 focus-visible:outline-fg"
          />
          <button
            type="submit"
            className="min-h-11 rounded-lg border-2 border-accent px-4 font-semibold text-fg outline-offset-2 focus-visible:outline-3 focus-visible:outline-fg"
          >
            Add
          </button>
        </div>
      </form>

      <section aria-labelledby={listHeadingId} className="space-y-2">
        <h2 id={listHeadingId} className="font-semibold">
          Your list
        </h2>
        {items.length === 0 ? (
          <p className="text-muted">Nothing yet, and that&apos;s fine.</p>
        ) : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-card">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-2">
                <span>{item.label}</span>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.label}`}
                  className="min-h-11 rounded-lg px-3 text-muted underline outline-offset-2 focus-visible:outline-3 focus-visible:outline-fg"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

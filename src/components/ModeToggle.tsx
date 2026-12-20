"use client";

import { setMode } from "@/lib/store";
import type { Mode } from "@/lib/types";

/**
 * The one switch between modes. Always in the same spot at the bottom of
 * the screen, one tap, no confirmation, equally easy in both directions.
 */
export function ModeToggle({ mode }: { mode: Mode }) {
  const next: Mode = mode === "functional" ? "survival" : "functional";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 flex justify-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={() => setMode(next)}
        className="pointer-events-auto min-h-14 w-full max-w-sm rounded-full bg-accent px-8 text-lg font-semibold text-accent-fg shadow-lg outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg"
      >
        {next === "survival" ? "Switch to survival mode" : "Switch to functional mode"}
      </button>
    </div>
  );
}

"use client";

import { useAppData } from "@/lib/store";
import { FunctionalHome } from "./FunctionalHome";
import { ModeToggle } from "./ModeToggle";
import { Onboarding } from "./Onboarding";
import { SurvivalHome } from "./SurvivalHome";

export function AppShell() {
  const data = useAppData();

  // Saved data lives in the browser, so the server renders an empty page.
  if (!data) return <div className="min-h-dvh" aria-busy="true" />;

  return (
    <div data-mode={data.mode} className="min-h-dvh bg-bg text-fg">
      <p role="status" className="sr-only">
        {data.mode === "survival" ? "Survival mode is on" : "Functional mode is on"}
      </p>
      <main className="mx-auto max-w-2xl px-5 pt-12 pb-40">
        {data.mode === "survival" ? (
          <SurvivalHome data={data} />
        ) : data.onboardingComplete ? (
          <FunctionalHome data={data} />
        ) : (
          <Onboarding data={data} />
        )}
      </main>
      {/* Hidden while setting up or editing the care kit; never hidden in survival mode. */}
      {(data.mode === "survival" || (data.onboardingComplete && data.introDone)) && (
        <ModeToggle mode={data.mode} />
      )}
    </div>
  );
}

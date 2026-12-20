import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OnboardingPreview } from "./OnboardingPreview";

/**
 * Dev-only preview of the setup flow. Only exists under `npm run dev`.
 *   /dev/onboarding                         the app intro page
 *   /dev/onboarding?step=modes              any step by name
 *   /dev/onboarding?step=todos&as=editing   as someone editing their care kit
 * The query string is read in the browser, inside Suspense, so the route
 * can still prerender.
 */
export default function OnboardingPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <Suspense fallback={<div className="min-h-dvh" aria-busy="true" />}>
      <OnboardingPreview />
    </Suspense>
  );
}

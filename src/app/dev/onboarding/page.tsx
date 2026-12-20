import { notFound } from "next/navigation";
import { isOnboardingStep } from "@/lib/onboardingSteps";
import { OnboardingPreview } from "./OnboardingPreview";

/**
 * Dev-only preview of the setup flow. Only exists under `npm run dev`.
 *   /dev/onboarding                         the app intro page
 *   /dev/onboarding?step=modes              any step by name
 *   /dev/onboarding?step=todos&as=editing   as someone editing their care kit
 */
export default async function OnboardingPreviewPage({ searchParams }: PageProps<"/dev/onboarding">) {
  if (process.env.NODE_ENV !== "development") notFound();

  const params = await searchParams;
  const step = isOnboardingStep(params.step) ? params.step : "about";
  const firstTime = params.as !== "editing";

  return <OnboardingPreview step={step} firstTime={firstTime} />;
}

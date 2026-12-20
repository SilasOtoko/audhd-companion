"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Onboarding } from "@/components/Onboarding";
import { isOnboardingStep, ONBOARDING_STEPS, type OnboardingStep } from "@/lib/onboardingSteps";
import { useAppData } from "@/lib/store";

export function OnboardingPreview() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("step");
  const step: OnboardingStep = isOnboardingStep(requested) ? requested : "about";
  const firstTime = searchParams.get("as") !== "editing";
  const data = useAppData();
  const router = useRouter();
  const as = firstTime ? "first-time" : "editing";
  const href = (s: OnboardingStep, a: string) => `/dev/onboarding?step=${s}&as=${a}`;

  if (!data) return <div className="min-h-dvh" aria-busy="true" />;

  return (
    <div data-mode="functional" className="min-h-dvh bg-bg text-fg">
      <nav
        aria-label="Dev preview"
        className="border-b border-line bg-card px-5 py-3 text-sm"
      >
        <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-x-4 gap-y-2">
          <strong>Dev preview</strong>
          {ONBOARDING_STEPS.map((s) => (
            <Link
              key={s}
              href={href(s, as)}
              aria-current={s === step ? "page" : undefined}
              className="underline aria-[current=page]:font-bold aria-[current=page]:no-underline"
            >
              {s}
            </Link>
          ))}
          <Link href={href(step, firstTime ? "editing" : "first-time")} className="underline">
            View as {firstTime ? "editing" : "first-time"}
          </Link>
          <Link href="/" className="underline">
            Back to app
          </Link>
        </div>
      </nav>
      <main className="mx-auto max-w-2xl px-5 pt-12 pb-16">
        <Onboarding
          key={`${step}-${as}`}
          data={data}
          initialStep={step}
          firstTime={firstTime}
          onFinish={() => router.push("/")}
        />
      </main>
    </div>
  );
}

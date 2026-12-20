/**
 * Named setup steps, used by the dev preview page to jump straight to one.
 * Kept out of the "use client" Onboarding module so server code can import
 * the real array (a client module only hands server code a reference).
 */
export const ONBOARDING_STEPS = [
  "about",
  "welcome",
  "life-tasks",
  "recovery",
  "energy-drains",
  "todos",
  "summary",
  "modes",
] as const;

export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

export function isOnboardingStep(value: unknown): value is OnboardingStep {
  return typeof value === "string" && (ONBOARDING_STEPS as readonly string[]).includes(value);
}

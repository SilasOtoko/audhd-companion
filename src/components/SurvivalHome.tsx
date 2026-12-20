"use client";

import { doneLifeTaskIds, todayKey, toggleLifeTask } from "@/lib/store";
import type { AppData, Item } from "@/lib/types";
import { QuoteCard } from "./QuoteCard";

// Shown until the person builds their own list on a functional day.
const STARTER_LIFE_TASKS: Item[] = [
  { id: "starter-water", label: "Drink some water" },
  { id: "starter-eat", label: "Eat something, anything" },
  { id: "starter-meds", label: "Take your meds" },
];

const GENERAL_RECOVERY = [
  "Lie down somewhere quiet",
  "Dim the lights or close the blinds",
  "Wrap up in something soft",
  "Put on a comfort show you already know",
  "Step outside for a minute of fresh air",
];

const ENCOURAGEMENTS = [
  "Survival mode isn't failure. It's your body asking for rest.",
  "Doing the bare minimum today is enough.",
  "You don't have to earn rest.",
  "This is a recharge day. Nothing else is required.",
  "Low days pass. You'll have energy again.",
];

/** Same message all day, a different one tomorrow. */
function encouragementForToday(): string {
  const day = todayKey();
  let hash = 0;
  for (const char of day) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return ENCOURAGEMENTS[hash % ENCOURAGEMENTS.length];
}

export function SurvivalHome({ data }: { data: AppData }) {
  const usingStarters = data.lifeTasks.length === 0;
  const lifeTasks = usingStarters ? STARTER_LIFE_TASKS : data.lifeTasks;
  const done = doneLifeTaskIds(data);
  const myRecovery = data.recoveryActivities;
  const otherIdeas = myRecovery.length > 0 ? GENERAL_RECOVERY.slice(0, 2) : GENERAL_RECOVERY;

  return (
    <div className="space-y-12 text-xl leading-relaxed">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Take it easy</h1>
        <p className="text-muted">{encouragementForToday()}</p>
      </header>

      <QuoteCard mode="survival" />

      <section aria-labelledby="basics-heading" className="space-y-4">
        <h2 id="basics-heading" className="text-2xl font-semibold">
          Just the basics
        </h2>
        <ul className="space-y-3">
          {lifeTasks.map((task) => {
            const isDone = done.includes(task.id);
            return (
              <li key={task.id}>
                <button
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggleLifeTask(task.id)}
                  className="flex min-h-16 w-full items-center gap-4 rounded-2xl border-2 border-line bg-card px-5 text-left outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg aria-pressed:border-accent"
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-accent text-base ${
                      isDone ? "bg-accent text-accent-fg" : ""
                    }`}
                  >
                    {isDone ? "✓" : ""}
                  </span>
                  <span className={isDone ? "text-muted line-through" : ""}>{task.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {data.preDecisions.length > 0 && (
        <section aria-labelledby="decided-heading" className="space-y-4">
          <h2 id="decided-heading" className="text-2xl font-semibold">
            Already decided
          </h2>
          <ul className="space-y-3">
            {data.preDecisions.map((decision) => (
              <li key={decision.id} className="rounded-2xl bg-card px-5 py-4">
                <span className="block text-base text-muted">{decision.label}</span>
                {decision.detail}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="recovery-heading" className="space-y-4">
        <h2 id="recovery-heading" className="text-2xl font-semibold">
          {myRecovery.length > 0 ? "What helps you" : "Some ideas that might help"}
        </h2>
        {myRecovery.length > 0 && (
          <ul className="space-y-3">
            {myRecovery.map((activity) => (
              <li key={activity.id} className="rounded-2xl bg-card px-5 py-4">
                {activity.label}
              </li>
            ))}
          </ul>
        )}
        <ul className="list-disc space-y-2 pl-6 text-muted">
          {otherIdeas.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      </section>

      {usingStarters && (
        <p className="text-base text-muted">
          These are starter suggestions. You can make them your own on a functional day.
        </p>
      )}
    </div>
  );
}

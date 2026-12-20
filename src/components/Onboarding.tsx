"use client";

import { useEffect, useRef, useState } from "react";
import {
  addItem,
  addTodo,
  removeItem,
  removeTodo,
  finishOnboarding,
  type ItemListKey,
} from "@/lib/store";
import type { AppData } from "@/lib/types";
import { ListStep } from "./ListStep";

interface StepConfig {
  key: ItemListKey | "todos";
  title: string;
  description: string;
  suggestions: string[];
  inputLabel: string;
  placeholder: string;
}

const STEPS: StepConfig[] = [
  {
    key: "lifeTasks",
    title: "Your bare minimum",
    description:
      "These are the few things worth doing even on your hardest days. They'll show up on your survival screen.",
    suggestions: [
      "Drink some water",
      "Eat something",
      "Take your meds",
      "Brush your teeth",
      "Feed the pets",
      "Change into clean clothes",
    ],
    inputLabel: "Add your own",
    placeholder: "e.g. Open the blinds",
  },
  {
    key: "recoveryActivities",
    title: "What helps you recover",
    description: "Pick what tends to recharge you. Survival mode will remind you of these.",
    suggestions: [
      "Lie down somewhere quiet",
      "Take a nap",
      "Warm shower or bath",
      "Listen to familiar music",
      "Watch a comfort show",
      "Weighted blanket",
      "Time with a pet",
      "Sit outside",
    ],
    inputLabel: "Add your own",
    placeholder: "e.g. Play a cozy game",
  },
  {
    key: "energyDrains",
    title: "What drains your energy",
    description: "Noticing your drains makes it easier to plan around them.",
    suggestions: [
      "Phone calls",
      "Loud or crowded places",
      "Unexpected changes",
      "Long social time",
      "Bright lights",
      "Lots of small decisions",
      "Masking",
      "Errands with many stops",
    ],
    inputLabel: "Add your own",
    placeholder: "e.g. Driving in traffic",
  },
  {
    key: "todos",
    title: "Things to get to sometime",
    description:
      "Start your to-do list with anything on your mind. No due dates. On functional days, the app will suggest a few.",
    suggestions: [],
    inputLabel: "Add a to-do",
    placeholder: "e.g. Call the dentist",
  },
];

const WELCOME = 0;
const DONE = STEPS.length + 1;
const INTRO = DONE + 1;

const primaryButton =
  "min-h-12 rounded-full bg-accent px-6 font-semibold text-accent-fg outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg";
const secondaryButton =
  "min-h-12 rounded-full border-2 border-line px-6 font-semibold outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg";

export function Onboarding({ data }: { data: AppData }) {
  const hasSavedLists =
    data.lifeTasks.length + data.recoveryActivities.length + data.energyDrains.length + data.todos.length > 0;
  // Someone coming back to edit skips the welcome.
  const [step, setStep] = useState(hasSavedLists ? 1 : WELCOME);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isFirstRender = useRef(true);

  // Move focus to the new heading on each step so screen readers follow along.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const finish = () => finishOnboarding();
  // Editing an existing care kit (not first-time setup): allow leaving at any step.
  const isEditing = data.introDone;
  const exitButton = isEditing && (
    <button type="button" onClick={finish} className={secondaryButton}>
      Save edits and exit
    </button>
  );

  if (step === WELCOME) {
    return (
      <div className="space-y-8">
        <header className="space-y-3">
          <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-semibold outline-none">
            Let&apos;s pack your care kit
          </h1>
          <p className="text-lg text-muted">
            On a good day, you can set things up so hard days take less thinking. It takes a few
            minutes. There are four short lists, and you can skip any of them and fill it in later.
          </p>
        </header>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setStep(1)} className={primaryButton}>
            Let&apos;s start
          </button>
          {exitButton}
        </div>
      </div>
    );
  }

  if (step === INTRO) {
    return (
      <div className="space-y-10">
        <header className="space-y-3">
          <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-semibold outline-none">
            Two modes, one button
          </h1>
          <p className="text-lg text-muted">
            Energy changes from day to day, and even hour to hour. The app changes with it.
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Functional mode</h2>
          <p>
            For when you have some energy. Update your care kit, chip away at your to-do list, and
            make decisions ahead of time so hard days are easier. You&apos;re here now.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Survival mode</h2>
          <p>
            For when you&apos;re drained. The app strips down to the bare basics, what helps you
            recover, and things you already decided. Nothing to plan and nothing to catch up on.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">The switch</h2>
          <p>
            A button at the bottom of every screen switches modes. It&apos;s always in the same
            spot, takes one tap, and never asks if you&apos;re sure. Switch whenever you notice
            your energy change, and switch back just as easily.
          </p>
          <figure className="space-y-2">
            <div
              aria-hidden="true"
              className="mx-auto flex min-h-14 max-w-sm items-center justify-center rounded-full bg-accent px-8 text-lg font-semibold text-accent-fg"
            >
              Switch to survival mode
            </div>
            <figcaption className="text-center text-sm text-muted">
              It looks like this. It appears once you finish here.
            </figcaption>
          </figure>
        </section>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={finish} className={primaryButton}>
            Got it, take me to the app
          </button>
          <button type="button" onClick={() => setStep(DONE)} className={secondaryButton}>
            Back
          </button>
        </div>
      </div>
    );
  }

  if (step === DONE) {
    const counts = [
      { label: "bare-minimum tasks", count: data.lifeTasks.length },
      { label: "recovery activities", count: data.recoveryActivities.length },
      { label: "energy drains", count: data.energyDrains.length },
      { label: "to-dos", count: data.todos.length },
    ];
    return (
      <div className="space-y-8">
        <header className="space-y-3">
          <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-semibold outline-none">
            Your care kit is packed
          </h1>
          <p className="text-lg text-muted">
            Anything you skipped can be filled in later from &ldquo;Set up your care kit.&rdquo;
          </p>
        </header>
        <ul className="space-y-1">
          {counts.map(({ label, count }) => (
            <li key={label}>
              {count} {label}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => (data.introDone ? finish() : setStep(INTRO))}
            className={primaryButton}
          >
            {data.introDone ? "Done" : "Next"}
          </button>
          <button type="button" onClick={() => setStep(STEPS.length)} className={secondaryButton}>
            Back
          </button>
        </div>
      </div>
    );
  }

  const config = STEPS[step - 1];
  const items = config.key === "todos" ? data.todos : data[config.key];
  const onAdd = (label: string) =>
    config.key === "todos" ? addTodo(label) : addItem(config.key, label);
  const onRemove = (id: string) =>
    config.key === "todos" ? removeTodo(id) : removeItem(config.key, id);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-medium text-muted">
          Step {step} of {STEPS.length}
        </p>
        <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-semibold outline-none">
          {config.title}
        </h1>
        <p className="text-lg text-muted">{config.description}</p>
      </header>

      <ListStep
        key={config.key}
        items={items}
        suggestions={config.suggestions}
        inputLabel={config.inputLabel}
        placeholder={config.placeholder}
        onAdd={onAdd}
        onRemove={onRemove}
      />

      <nav aria-label="Setup steps" className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setStep(step + 1)} className={primaryButton}>
          {items.length > 0 ? "Next" : "Skip this step"}
        </button>
        {step > 1 && (
          <button type="button" onClick={() => setStep(step - 1)} className={secondaryButton}>
            Back
          </button>
        )}
        {exitButton}
      </nav>
    </div>
  );
}

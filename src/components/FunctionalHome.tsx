"use client";

import Link from "next/link";
import { setOnboardingComplete } from "@/lib/store";
import type { AppData } from "@/lib/types";
import { QuoteCard } from "./QuoteCard";

export function FunctionalHome({ data }: { data: AppData }) {
  const careKitCount = data.lifeTasks.length + data.recoveryActivities.length;
  const openTodos = data.todos.filter((todo) => !todo.done).length;

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Functional mode</h1>
        <p className="text-lg text-muted">
          You&apos;ve got some energy. Here&apos;s where you can use it. No need to do it all.
        </p>
      </header>

      <QuoteCard mode="functional" />

      <ul className="grid gap-4 sm:grid-cols-2">
        <li className="space-y-3 rounded-xl border border-line bg-card p-5">
          <h2 className="text-lg font-semibold">Set up your care kit</h2>
          <p className="text-muted">
            Your bare-minimum tasks, what helps you recover, and your to-dos.
          </p>
          {careKitCount > 0 && <p className="text-sm text-muted">{careKitCount} saved</p>}
          <button
            type="button"
            onClick={() => setOnboardingComplete(false)}
            className="min-h-11 rounded-full border-2 border-accent px-5 font-semibold outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg"
          >
            {careKitCount > 0 ? "Edit care kit" : "Start setup"}
          </button>
        </li>
        <li className="space-y-3 rounded-xl border border-line bg-card p-5">
          <h2 className="text-lg font-semibold">Energy drains</h2>
          <p className="text-muted">Optional. Note what wears you down so you can plan around it.</p>
          {data.energyDrains.length > 0 && (
            <p className="text-sm text-muted">{data.energyDrains.length} saved</p>
          )}
          <Link
            href="/energy-drains"
            className="inline-flex min-h-11 items-center rounded-full border-2 border-accent px-5 font-semibold outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg"
          >
            {data.energyDrains.length > 0 ? "Edit energy drains" : "Add energy drains"}
          </Link>
        </li>
        <li className="space-y-2 rounded-xl border border-line bg-card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-semibold">To-do list</h2>
            <span className="text-sm text-muted">Coming soon</span>
          </div>
          <p className="text-muted">Things to get to sometime. No due dates, just a few you could grab today.</p>
          {openTodos > 0 && <p className="text-sm text-muted">{openTodos} saved</p>}
        </li>
        <li className="space-y-2 rounded-xl border border-line bg-card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-semibold">Pre-decisions</h2>
            <span className="text-sm text-muted">Coming soon</span>
          </div>
          <p className="text-muted">Decide now so survival days don&apos;t have to, like what you&apos;ll eat.</p>
        </li>
      </ul>
    </div>
  );
}

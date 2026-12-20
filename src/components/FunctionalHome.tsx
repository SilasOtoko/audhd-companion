"use client";

import Link from "next/link";
import { setOnboardingComplete } from "@/lib/store";
import type { AppData } from "@/lib/types";
import { QuoteCard } from "./QuoteCard";

const cardButton =
  "inline-flex min-h-11 items-center rounded-full border-2 border-accent px-5 font-semibold outline-offset-4 focus-visible:outline-3 focus-visible:outline-fg";

/** Card for a list that's filled in optionally on its own page. */
function OptionalListCard({ title, body, count, href, noun }: { title: string; body: string; count: number; href: string; noun: string }) {
  return (
    <li className="space-y-3 rounded-xl border border-line bg-card p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-muted">{body}</p>
      {count > 0 && <p className="text-sm text-muted">{count} saved</p>}
      <Link href={href} className={cardButton}>
        {count > 0 ? `Edit ${noun}` : `Add ${noun}`}
      </Link>
    </li>
  );
}

export function FunctionalHome({ data }: { data: AppData }) {
  const careKitCount = data.lifeTasks.length + data.todos.length;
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
            Your bare-minimum tasks and your to-dos.
          </p>
          {careKitCount > 0 && <p className="text-sm text-muted">{careKitCount} saved</p>}
          <button
            type="button"
            onClick={() => setOnboardingComplete(false)}
            className={cardButton}
          >
            {careKitCount > 0 ? "Edit care kit" : "Start setup"}
          </button>
        </li>
        <OptionalListCard
          title="What helps you recover"
          body="Optional. Pick what recharges you, and survival mode will show it on hard days."
          count={data.recoveryActivities.length}
          href="/recovery"
          noun="recovery activities"
        />
        <OptionalListCard
          title="Energy drains"
          body="Optional. Note what wears you down so you can plan around it."
          count={data.energyDrains.length}
          href="/energy-drains"
          noun="energy drains"
        />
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

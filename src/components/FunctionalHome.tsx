"use client";

import type { AppData } from "@/lib/types";

export function FunctionalHome({ data }: { data: AppData }) {
  const sections = [
    {
      title: "Set up your care kit",
      body: "Choose your bare-minimum life tasks, what helps you recover, and what drains your energy.",
      count: data.lifeTasks.length + data.recoveryActivities.length + data.energyDrains.length,
    },
    {
      title: "To-do list",
      body: "Things to get to sometime. No due dates, just a few you could grab today.",
      count: data.todos.filter((todo) => !todo.done).length,
    },
    {
      title: "Pre-decisions",
      body: "Decide now so survival days don't have to, like what you'll eat.",
      count: data.preDecisions.length,
    },
  ];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Functional mode</h1>
        <p className="text-lg text-muted">
          You&apos;ve got some energy. Here&apos;s where you can use it. No need to do it all.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <li key={section.title} className="space-y-2 rounded-xl border border-line bg-card p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <span className="text-sm text-muted">Coming soon</span>
            </div>
            <p className="text-muted">{section.body}</p>
            {section.count > 0 && <p className="text-sm text-muted">{section.count} saved</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

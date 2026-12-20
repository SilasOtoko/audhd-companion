export type Mode = "functional" | "survival";

export interface Item {
  id: string;
  label: string;
}

export interface TodoItem extends Item {
  done: boolean;
  createdAt: string;
}

export interface PreDecision extends Item {
  /** What was decided ahead of time, e.g. "Frozen burritos in the freezer". */
  detail: string;
}

export interface AppData {
  version: 1;
  mode: Mode;
  /** True once the person finishes or skips the care kit setup. */
  onboardingComplete: boolean;
  /** True once the person has seen the page explaining the two modes. */
  introDone: boolean;
  /** Minimum viable life tasks: the bare minimum for a survival day. */
  lifeTasks: Item[];
  /** Which life tasks were checked off, and on which day. Resets each day. */
  lifeTaskChecks: { date: string; doneIds: string[] };
  /** Recovery activities the person picked during setup. */
  recoveryActivities: Item[];
  energyDrains: Item[];
  todos: TodoItem[];
  preDecisions: PreDecision[];
}

import { useSyncExternalStore } from "react";
import type { AppData, Mode } from "./types";

/**
 * Everything lives in the browser on this device (localStorage).
 * No accounts yet. The store is a tiny external store so React reads it
 * with useSyncExternalStore and the server render simply shows nothing.
 */
const STORAGE_KEY = "audhd-companion:v1";

export function todayKey(): string {
  // YYYY-MM-DD in the person's own time zone.
  return new Date().toLocaleDateString("en-CA");
}

export function defaultData(): AppData {
  return {
    version: 1,
    mode: "functional",
    lifeTasks: [],
    lifeTaskChecks: { date: todayKey(), doneIds: [] },
    recoveryActivities: [],
    energyDrains: [],
    todos: [],
    preDecisions: [],
  };
}

let cache: AppData | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): AppData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    return { ...defaultData(), ...(JSON.parse(raw) as Partial<AppData>) };
  } catch {
    return defaultData();
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    // Keep other open tabs in sync.
    if (event.key === STORAGE_KEY) {
      cache = readFromStorage();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): AppData {
  if (cache === null) cache = readFromStorage();
  return cache;
}

function getServerSnapshot(): AppData | null {
  return null;
}

export function updateData(change: (current: AppData) => AppData) {
  cache = change(getSnapshot());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Storage can be full or blocked; the app keeps working for this visit.
  }
  emit();
}

/** Returns null until the browser has loaded the saved data. */
export function useAppData(): AppData | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setMode(mode: Mode) {
  updateData((data) => ({ ...data, mode }));
}

/** Life-task checks only count for today; a new day starts fresh. */
export function doneLifeTaskIds(data: AppData): string[] {
  return data.lifeTaskChecks.date === todayKey() ? data.lifeTaskChecks.doneIds : [];
}

export function toggleLifeTask(id: string) {
  updateData((data) => {
    const done = doneLifeTaskIds(data);
    const doneIds = done.includes(id) ? done.filter((d) => d !== id) : [...done, id];
    return { ...data, lifeTaskChecks: { date: todayKey(), doneIds } };
  });
}

"use client";

import { useSyncExternalStore } from "react";
import { defaultTheme, themes } from "@/lib/site";

// For client review only. Hidden with NEXT_PUBLIC_HIDE_THEME_PICKER=true.
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const current = () => document.documentElement.dataset.theme ?? defaultTheme;

function pick(id: string) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem("theme", id);
  } catch {}
  listeners.forEach((fn) => fn());
}

export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, current, () => defaultTheme);
  return (
    <aside aria-label="Color theme" className="sticky bottom-0 border-t border-stone bg-white px-3 py-2">
      <div className="flex justify-center gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => pick(t.id)}
            aria-pressed={theme === t.id}
            className="min-h-11 cursor-pointer rounded-lg border-2 border-deep px-3 text-sm font-semibold aria-pressed:bg-deep aria-pressed:text-white"
          >
            {t.label}
          </button>
        ))}
      </div>
    </aside>
  );
}

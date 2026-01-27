"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import {
  applyTheme,
  getEffectiveTheme,
  readStoredTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

function Icon({ mode }: { mode: Theme }) {
  if (mode === "dark") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" className="opacity-80">
        <path fill="currentColor" d="M21 14.2A8.4 8.4 0 0 1 9.8 3a7.6 7.6 0 1 0 11.2 11.2Z" />
      </svg>
    );
  }
  if (mode === "light") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" className="opacity-80">
        <path
          fill="currentColor"
          d="M12 18a6 6 0 1 0 0-12a6 6 0 0 0 0 12Zm0-16a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 18a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4 11a1 1 0 1 0 0 2H3a1 1 0 1 0 0-2h1Zm18 0a1 1 0 1 0 0 2h-1a1 1 0 1 0 0-2h1ZM5.6 5.6a1 1 0 0 1 1.4 0l.7.7A1 1 0 1 1 6.3 7.7l-.7-.7a1 1 0 0 1 0-1.4Zm12.1 12.1a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4ZM18.4 5.6a1 1 0 0 1 0 1.4l-.7.7a1 1 0 0 1-1.4-1.4l.7-.7a1 1 0 0 1 1.4 0ZM7.7 16.3a1 1 0 0 1 0 1.4l-.7.7a1 1 0 1 1-1.4-1.4l.7-.7a1 1 0 0 1 1.4 0Z"
        />
      </svg>
    );
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = readStoredTheme();
    setTheme(getEffectiveTheme(stored));
  }, []);

  function commit(next: Theme) {
    setTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore
    }
    applyTheme(next);
  }

  const options: Array<{ key: Theme; label: string }> = [
    { key: "light", label: "Light" },
    { key: "dark", label: "Dark" },
  ];

  return (
    <fieldset className={cn("inline-flex flex-col items-center gap-2", className)} aria-label="Theme">
      <legend className="sr-only">Theme</legend>
      {options.map((opt) => {
        const active = theme === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => commit(opt.key)}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full border hairline transition-all duration-200",
              active
                ? "bg-[var(--ink)] text-[var(--bg)] shadow-[0_10px_30px_color-mix(in_oklab,var(--ink)_18%,transparent)]"
                : "bg-[var(--surface)]/60 text-[color:var(--muted)] hover:bg-[color-mix(in_oklab,var(--ink)_6%,transparent)]",
            )}
            aria-pressed={active}
            title={opt.label}
          >
            <Icon mode={opt.key} />
            <span className="sr-only">{opt.label}</span>
          </button>
        );
      })}
    </fieldset>
  );
}

"use client";

import { useEffect } from "react";

import { applyTheme, getEffectiveTheme, readStoredTheme, THEME_STORAGE_KEY } from "@/lib/theme";

export function ThemeProvider() {
  useEffect(() => {
    const stored = readStoredTheme();
    applyTheme(getEffectiveTheme(stored));

    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;

    const onChange = () => {
      const nextStored = readStoredTheme();
      if (!nextStored) applyTheme(getEffectiveTheme(null));
    };

    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const stored = readStoredTheme();
      applyTheme(getEffectiveTheme(stored));
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}

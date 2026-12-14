"use client";

// ============ THEME TOGGLE (DARK / LIGHT) ============
import React, { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_EVENT = "portfolio-theme-change";

function subscribeToTheme(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getIsLightClient(): boolean {
  return document.documentElement.classList.contains("light");
}

function getIsLightServer(): boolean {
  return false;
}

export function ThemeToggle() {
  const isLight = useSyncExternalStore(
    subscribeToTheme,
    getIsLightClient,
    getIsLightServer
  );

  const handleToggle = () => {
    const nextIsLight = !isLight;
    document.documentElement.classList.toggle("light", nextIsLight);
    try {
      localStorage.setItem("portfolio-theme", nextIsLight ? "light" : "dark");
    } catch {
      // Ignore storage failures in private browsing
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
      className="tactile-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-card-2 text-text transition-colors hover:border-accent hover:text-accent"
    >
      {isLight ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

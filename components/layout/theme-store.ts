export type Theme = "light" | "dark";

/**
 * Session storage key for a manual toggle choice. Session-scoped on purpose:
 * each new visit starts from the device setting, while the choice survives
 * reloads and language switches within the visit.
 */
export const THEME_STORAGE_KEY = "portfolio-theme";
export const THEME_CHANGE_EVENT = "portfolio-theme-change";

const DARK_QUERY = "(prefers-color-scheme: dark)";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function systemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function storedTheme(): Theme | null {
  try {
    const value = sessionStorage.getItem(THEME_STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function readTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function serverTheme(): Theme {
  return "light";
}

export function subscribeToTheme(onChange: () => void): () => void {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

/**
 * @description Applies the manual choice, or the device setting when there is
 * none. Needed after a language switch, which re-renders `<html>` and drops the
 * `dark` class set by the inline theme script.
 */
export function syncTheme() {
  applyTheme(storedTheme() ?? systemTheme());
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

/**
 * @description Follows the device when its color scheme changes, replacing any
 * manual choice made earlier in the visit.
 * @returns A function that stops listening.
 */
export function subscribeToSystemTheme(): () => void {
  const query = window.matchMedia(DARK_QUERY);
  const onChange = () => {
    try {
      sessionStorage.removeItem(THEME_STORAGE_KEY);
    } catch {}
    syncTheme();
  };

  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function writeTheme(theme: Theme) {
  applyTheme(theme);
  try {
    sessionStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null);
const storageKey = "firstlight-theme";
const legacyStorageKey = "campus-career-connect-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial: Theme = document.documentElement.classList.contains("dark")
      ? "dark"
      : window.matchMedia?.("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    try {
      let stored = localStorage.getItem(storageKey);
      if (!stored) {
        stored = localStorage.getItem(legacyStorageKey);
        if (stored === "dark" || stored === "light") {
          localStorage.setItem(storageKey, stored);
          localStorage.removeItem(legacyStorageKey);
        }
      }
      if (stored === "light" || stored === "dark") initial = stored;
    } catch {
      /* Appearance still works if storage is unavailable. */
    }
    setTheme(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      /* Storage is optional. */
    }
  }, [theme, ready]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme: () => setTheme((current) => (current === "light" ? "dark" : "light")),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}

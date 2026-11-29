import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ThemeProvider, storageKey, useTheme } from "./theme-provider";

const legacyKey = "campus-career-connect-theme";

function ThemeControl() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>{theme}</button>;
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});

describe("Appearance", () => {
  it("switches between the required light and dark themes", () => {
    render(
      <ThemeProvider>
        <ThemeControl />
      </ThemeProvider>,
    );
    act(() => screen.getByRole("button").click());
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    act(() => screen.getByRole("button").click());
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("restores a saved appearance preference under the new key", () => {
    localStorage.setItem(storageKey, "dark");
    render(
      <ThemeProvider>
        <ThemeControl />
      </ThemeProvider>,
    );
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    act(() => screen.getByRole("button").click());
    expect(localStorage.getItem(storageKey)).toBe("light");
  });

  it("migrates a legacy key to the new storage key", () => {
    localStorage.setItem(legacyKey, "dark");
    render(
      <ThemeProvider>
        <ThemeControl />
      </ThemeProvider>,
    );
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    // Legacy key removed, new key written
    expect(localStorage.getItem(legacyKey)).toBeNull();
    expect(localStorage.getItem(storageKey)).toBe("dark");
  });
});

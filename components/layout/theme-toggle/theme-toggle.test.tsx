import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { THEME_STORAGE_KEY } from "@/components/layout/theme-store";
import { ThemeToggle } from "./theme-toggle";

/**
 * @description Replaces `matchMedia` with a controllable device color scheme.
 * @param dark Whether the device starts in dark mode.
 * @returns A function that switches the device scheme and notifies listeners.
 */
function mockDeviceScheme(dark: boolean) {
  const listeners = new Set<() => void>();
  const query = {
    matches: dark,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  };
  vi.spyOn(window, "matchMedia").mockReturnValue(query as unknown as MediaQueryList);

  return (next: boolean) => {
    query.matches = next;
    act(() => listeners.forEach((listener) => listener()));
  };
}

describe("ThemeToggle", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("describes the action and starts from the light theme", () => {
    render(<ThemeToggle />);

    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeInTheDocument();
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("switches to the dark theme, persists it and updates the label", () => {
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
    expect(sessionStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light theme" })).toBeInTheDocument();
  });

  it("switches back to the light theme", () => {
    render(<ThemeToggle />);

    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));

    expect(document.documentElement).not.toHaveClass("dark");
    expect(sessionStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeInTheDocument();
  });

  it("follows a dark device when no choice was made", () => {
    mockDeviceScheme(true);
    render(<ThemeToggle />);

    expect(document.documentElement).toHaveClass("dark");
    expect(screen.getByRole("button", { name: "Switch to light theme" })).toBeInTheDocument();
  });

  it("keeps the choice when the page re-renders after a language switch", () => {
    mockDeviceScheme(false);
    const { rerender } = render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

    // A language switch re-renders <html> without the class set at load.
    document.documentElement.classList.remove("dark");
    rerender(<ThemeToggle key="ar" />);

    expect(document.documentElement).toHaveClass("dark");
  });

  it("follows the device when its color scheme changes", () => {
    const setDeviceDark = mockDeviceScheme(false);
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

    setDeviceDark(false);
    expect(document.documentElement).not.toHaveClass("dark");

    setDeviceDark(true);
    expect(document.documentElement).toHaveClass("dark");
    expect(sessionStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });
});

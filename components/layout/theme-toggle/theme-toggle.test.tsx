import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { THEME_STORAGE_KEY } from "@/components/layout/theme-store";
import { ThemeToggle } from "./theme-toggle";

describe("ThemeToggle", () => {
  it("describes the action and starts from the dark theme", () => {
    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: "Switch to light theme" }),
    ).toBeInTheDocument();
    expect(document.documentElement).toHaveClass("dark");
  });

  it("switches to the light theme, persists it and updates the label", () => {
    render(<ThemeToggle />);

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to light theme" }),
    );

    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.documentElement.style.colorScheme).toBe("light");
    expect(sessionStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    ).toBeInTheDocument();
  });

  it("switches back to the dark theme", () => {
    render(<ThemeToggle />);

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to light theme" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    );

    expect(document.documentElement).toHaveClass("dark");
    expect(sessionStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Switch to light theme" }),
    ).toBeInTheDocument();
  });

  it("keeps the choice when the page re-renders after a language switch", () => {
    const { rerender } = render(<ThemeToggle />);
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to light theme" }),
    );

    // A language switch re-renders <html> with the default class set at render.
    document.documentElement.classList.add("dark");
    rerender(<ThemeToggle key="ar" />);

    expect(document.documentElement).not.toHaveClass("dark");
  });
});

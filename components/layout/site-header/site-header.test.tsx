import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "@/components/i18n/i18n-provider";
import { ar } from "@/lib/i18n/dictionaries/ar";
import { SiteHeader } from "./site-header";

const siteName = "Example Studio";

describe("SiteHeader", () => {
  it("renders the primary navigation without the retired journal route", () => {
    render(<SiteHeader siteName={siteName} />);

    const nav = screen.getByRole("navigation", { name: "Primary" });

    expect(
      within(nav)
        .getAllByRole("link")
        .map((link) => link.textContent),
    ).toEqual(["Home", "Work", "Contact"]);
    expect(within(nav).queryByText(/journal/i)).not.toBeInTheDocument();
  });

  it("marks the current page and keeps the wordmark accessible", () => {
    render(<SiteHeader siteName={siteName} />);

    expect(
      screen.getByRole("link", { name: `${siteName} — home` }),
    ).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Work" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("keeps the collapsed mobile menu inert and hidden from assistive tech", () => {
    render(<SiteHeader siteName={siteName} />);

    const menu = document.getElementById("mobile-nav");

    expect(menu).not.toBeNull();
    expect(menu).toHaveAttribute("inert");
    expect(menu).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("opens and closes the mobile menu", () => {
    render(<SiteHeader siteName={siteName} />);

    const toggle = screen.getByRole("button", { name: "Open menu" });

    fireEvent.click(toggle);

    const menu = document.getElementById("mobile-nav");

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(menu).not.toHaveAttribute("inert");
    expect(menu).toHaveAttribute("aria-hidden", "false");

    const mobileNav = screen.getByRole("navigation", { name: "Mobile" });

    expect(
      within(mobileNav).getByRole("link", { name: "Work" }),
    ).toHaveAttribute("href", "/#work");

    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));

    expect(menu).toHaveAttribute("inert");
  });

  it("closes the menu with Escape and returns focus to the toggle", () => {
    render(<SiteHeader siteName={siteName} />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
    expect(document.getElementById("mobile-nav")).toHaveAttribute("inert");
  });

  it("offers the theme toggle next to the menu button", () => {
    render(<SiteHeader siteName={siteName} />);

    expect(
      screen.getByRole("button", { name: "Switch to light theme" }),
    ).toBeInTheDocument();
  });

  it("hides the Work link when there is no Work section to link to", () => {
    render(<SiteHeader siteName={siteName} hasWork={false} />);

    const nav = screen.getByRole("navigation", { name: "Primary" });

    expect(
      within(nav)
        .getAllByRole("link")
        .map((link) => link.textContent),
    ).toEqual(["Home", "Contact"]);
  });

  it("offers Arabic from the English header", () => {
    render(<SiteHeader siteName={siteName} />);

    const switcher = screen.getByRole("link", {
      name: "Switch language to العربية",
    });

    expect(switcher).toHaveAttribute("href", "/ar");
    expect(switcher).toHaveAttribute("hreflang", "ar");
    expect(within(switcher).getByText("العربية")).toHaveAttribute("lang", "ar");
  });

  it("localizes the navigation and offers English from the Arabic header", () => {
    render(
      <I18nProvider locale="ar" dictionary={ar}>
        <SiteHeader siteName={siteName} />
      </I18nProvider>,
    );

    const nav = screen.getByRole("navigation", { name: ar.header.primaryNav });

    expect(
      within(nav).getByRole("link", { name: ar.header.nav.work }),
    ).toHaveAttribute("href", "/ar#work");
    expect(
      screen.getByRole("link", { name: "تغيير اللغة إلى English" }),
    ).toHaveAttribute("href", "/");
  });
});

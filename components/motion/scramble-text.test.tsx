import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getIntersectionObservers } from "@/test/intersection-observer";
import { ScrambleText } from "./scramble-text";

describe("ScrambleText", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("keeps the real text in the document before it scrolls into view", () => {
    const { container } = render(<ScrambleText text="Selected work" />);

    expect(screen.getByText("Selected work")).toBeVisible();
    expect(container.querySelector("[aria-hidden]")).toBeNull();
  });

  it("scrambles in an aria-hidden overlay and settles on the real text", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
    const { container } = render(<ScrambleText text="Selected work" duration={400} />);

    act(() => getIntersectionObservers().forEach((observer) => observer.trigger()));
    act(() => vi.advanceTimersByTime(200));

    const overlay = container.querySelector("[aria-hidden]");
    expect(overlay).not.toBeNull();
    expect(screen.getByText("Selected work")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(400));

    expect(container.querySelector("[aria-hidden]")).toBeNull();
  });

  it("never scrambles Arabic text", () => {
    const { container } = render(<ScrambleText text="أعمال مختارة" />);

    act(() => getIntersectionObservers().forEach((observer) => observer.trigger()));

    expect(container.querySelector("[aria-hidden]")).toBeNull();
    expect(screen.getByText("أعمال مختارة")).toBeVisible();
  });
});

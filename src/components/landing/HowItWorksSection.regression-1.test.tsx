// Regression: ISSUE-002 — Clicking Step 2 button in HowItWorksSection displays Step 2 sample alert
// Found by /qa on 2026-12-01
// Report: .gstack/qa-reports/run-20261201T140900Z/qa-report-127-0-0-1-2026-12-01.md
import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { getTranslations } from "@/lib/i18n";

describe("HowItWorksSection regression", () => {
  let stepObserverCallback: IntersectionObserverCallback | null = null;

  beforeEach(() => {
    stepObserverCallback = null;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("min-width: 768px"),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    Element.prototype.scrollIntoView = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class MockIO {
        constructor(cb: IntersectionObserverCallback) {
          stepObserverCallback = cb;
        }
        observe() {}
        disconnect() {}
        unobserve() {}
      }
    );
  });

  it("displays Step 2 sample alert on click and ignores scroll IO race during smooth scroll", () => {
    const t = getTranslations("en");
    const { container } = render(<HowItWorksSection t={t} />);

    const step2Btn = screen.getByRole("button", { name: /Verified NGO Claims/i });
    fireEvent.click(step2Btn);

    expect(screen.getByText(t.mockAlertTitle)).toBeInTheDocument();

    // Simulate IntersectionObserver firing for Step 0 mid-scroll right after click
    const step0Li = container.querySelector('[data-step-index="0"]');
    if (stepObserverCallback && step0Li) {
      act(() => {
        stepObserverCallback!(
          [{ isIntersecting: true, target: step0Li } as unknown as IntersectionObserverEntry],
          {} as IntersectionObserver
        );
      });
    }

    expect(screen.getByText(t.mockAlertTitle)).toBeInTheDocument();
  });
});

// Regression: ISSUE-002 — Clicking Step 2 button in HowItWorksSection displays Step 2 sample alert
// Found by /qa on 2026-12-01
// Report: .gstack/qa-reports/run-20261201T140900Z/qa-report-127-0-0-1-2026-12-01.md
import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { getTranslations } from "@/lib/i18n";

describe("HowItWorksSection regression", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("min-width: 768px"),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("displays the Step 2 sample alert preview when clicking Step 2", () => {
    const t = getTranslations("en");
    render(<HowItWorksSection t={t} />);

    const step2Btn = screen.getByRole("button", { name: /Verified NGO Claims/i });
    fireEvent.click(step2Btn);

    expect(screen.getByText(t.mockAlertTitle)).toBeInTheDocument();
  });
});

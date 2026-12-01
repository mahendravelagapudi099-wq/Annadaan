import { describe, expect, it } from "vitest";
import { haversineKm, buildWhatsAppShareUrl, HYDERABAD_AREAS } from "@/lib/geo";
import {
  applyReadTimeExpiry,
  canRevealPhone,
  computeDefaultSafeUntil,
  estimateFoodTotals,
  maskPhone,
} from "@/lib/donation-utils";
import { getTranslations } from "@/lib/i18n";
import type { Donation } from "@/types/annadaan";

describe("Hyderabad Geo & WhatsApp Utils", () => {
  it("calculates realistic distance between Madhapur and Banjara Hills", () => {
    const km = haversineKm(HYDERABAD_AREAS.Madhapur, HYDERABAD_AREAS["Banjara Hills"]);
    expect(km).toBeGreaterThan(4);
    expect(km).toBeLessThan(10);
  });

  it("builds wa.me deep link without paid APIs", () => {
    const url = buildWhatsAppShareUrl("Surplus Veg Biryani in Madhapur", "9876543210");
    expect(url).toContain("https://wa.me/919876543210?text=");
    expect(url).toContain("Madhapur");
  });
});

describe("Donation Lifecycle & Safety Utils", () => {
  it("estimates approx meals and kg from mixed units", () => {
    const totals = estimateFoodTotals([
      { id: "1", name: "Veg Biryani", diet: "veg", quantity: 10, unit: "kg" },
      { id: "2", name: "Dal Tadka", diet: "veg", quantity: 20, unit: "plates" },
    ]);
    expect(totals.approxMeals).toBe(50);
    expect(totals.approxKg).toBe(17);
  });

  it("defaults safe-until to cooked time + 4 hours", () => {
    const cooked = "2026-12-01T10:00:00.000Z";
    const safeUntil = computeDefaultSafeUntil(cooked);
    expect(safeUntil).toBe("2026-12-01T14:00:00.000Z");
  });

  it("auto-expires posted donations when safeUntil has passed", () => {
    const mockDonation = {
      id: "d1",
      status: "posted",
      safeUntil: "2026-12-01T10:00:00.000Z",
    } as Donation;
    const result = applyReadTimeExpiry(mockDonation, new Date("2026-12-01T10:01:00.000Z"));
    expect(result.status).toBe("expired");
  });

  it("hides phone numbers before claim for non-owners and reveals after claim", () => {
    expect(canRevealPhone("posted", false)).toBe(false);
    expect(canRevealPhone("claimed", false)).toBe(true);
    expect(canRevealPhone("posted", true)).toBe(true);
    expect(maskPhone("+919876543210")).toBe("+919••••10");
  });
});

describe("i18n Translations", () => {
  it("supports English, Telugu, and Hindi hero headlines", () => {
    expect(getTranslations("en").heroHeadline).toBe("Don't waste food. Feed someone.");
    expect(getTranslations("te").appName).toBe("అన్నదానం");
    expect(getTranslations("hi").appName).toBe("अन्नदान");
  });
});

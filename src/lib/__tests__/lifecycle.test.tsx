import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  applyAcceptPickupTransition,
  applyClaimTransition,
  applyDonationEdit,
} from "@/lib/lifecycle";
import { mapDbDonation, mapDbNotification, mapDbProfile } from "@/lib/supabase/mappers";
import { TRANSLATIONS } from "@/lib/i18n";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { ToastProvider } from "@/components/ui/Toast";
import { AppProvider, useApp } from "@/context/AppContext";
import { ThemedHeroBrand } from "@/components/ThemedHeroBrand";
import type { Donation, Profile } from "@/types/annadaan";

const donorProfile: Profile = {
  id: "donor-1",
  phone: "+919848011101",
  name: "Ramesh Goud",
  organizationName: "Sri Sai Function Hall",
  role: "donor",
  verificationStatus: "verified",
  address: "Plot 42, Madhapur",
  area: "Madhapur",
  lat: 17.4483,
  lng: 78.3915,
  language: "en",
  notificationRadiusKm: 10,
  isAvailable: true,
  createdAt: "2026-12-01T08:00:00.000Z",
};

const verifiedReceiver: Profile = {
  ...donorProfile,
  id: "receiver-1",
  name: "Lakshmi Narayana",
  organizationName: "Ashrayam Shelter",
  role: "receiver",
  area: "Secunderabad",
};

const pendingReceiver: Profile = {
  ...verifiedReceiver,
  id: "receiver-2",
  verificationStatus: "pending",
};

const verifiedVolunteer: Profile = {
  ...donorProfile,
  id: "volunteer-1",
  name: "Karthik Reddy",
  role: "volunteer",
};

const baseDonation: Donation = {
  id: "don-1",
  donorId: "donor-1",
  donorName: "Ramesh Goud",
  donorOrgName: "Sri Sai Function Hall",
  donorPhone: "+919848011101",
  eventType: "wedding",
  eventName: "Reddy Reception",
  address: "Madhapur Main Rd",
  area: "Madhapur",
  lat: 17.4483,
  lng: 78.3915,
  contactPerson: "Ramesh Goud",
  items: [{ id: "1", name: "Veg Biryani", diet: "veg", quantity: 10, unit: "kg" }],
  approxMeals: 30,
  approxKg: 10,
  cookedAt: "2026-12-01T10:00:00.000Z",
  safeUntil: "2099-12-01T14:00:00.000Z",
  packagingAvailable: true,
  freshnessConfirmed: true,
  status: "posted",
  createdAt: "2026-12-01T10:00:00.000Z",
};

describe("Donation Domain Lifecycle & Race Guards", () => {
  it("allows donor to edit posted donation before claim and recalculates totals", () => {
    const edited = applyDonationEdit(baseDonation, "donor-1", {
      eventName: "Updated Reception",
      items: [{ id: "1", name: "Veg Biryani", diet: "veg", quantity: 20, unit: "kg" }],
    });
    expect(edited).not.toBeNull();
    expect(edited!.eventName).toBe("Updated Reception");
    expect(edited!.approxMeals).toBe(60);
    expect(edited!.approxKg).toBe(20);
  });

  it("blocks edit by non-owner or after donation is claimed", () => {
    expect(applyDonationEdit(baseDonation, "other-user", { eventName: "Hack" })).toBeNull();
    const claimed = { ...baseDonation, status: "claimed" as const };
    expect(applyDonationEdit(claimed, "donor-1", { eventName: "Late Edit" })).toBeNull();
  });

  it("allows verified receiver to claim once and blocks double-claim or pending receiver", () => {
    expect(applyClaimTransition(baseDonation, pendingReceiver, 25)).toBeNull();

    const claimed = applyClaimTransition(baseDonation, verifiedReceiver, 25);
    expect(claimed).not.toBeNull();
    expect(claimed!.status).toBe("claimed");
    expect(claimed!.claimedByName).toBe("Ashrayam Shelter");

    // Second NGO cannot claim already-claimed donation
    expect(applyClaimTransition(claimed!, verifiedReceiver, 20)).toBeNull();
  });

  it("blocks claiming expired donations", () => {
    const expired = { ...baseDonation, safeUntil: "2020-01-01T00:00:00.000Z" };
    expect(applyClaimTransition(expired, verifiedReceiver, 10)).toBeNull();
  });

  it("assigns verified volunteer atomically and blocks double-accept", () => {
    const claimed = applyClaimTransition(baseDonation, verifiedReceiver, 25)!;
    const assigned = applyAcceptPickupTransition(claimed, verifiedVolunteer);
    expect(assigned).not.toBeNull();
    expect(assigned!.status).toBe("volunteer_assigned");
    expect(assigned!.volunteerId).toBe("volunteer-1");

    // Second volunteer cannot steal assigned pickup
    expect(applyAcceptPickupTransition(assigned!, verifiedVolunteer)).toBeNull();
  });
});

describe("Supabase Row Mappers", () => {
  it("maps snake_case DB rows to typed domain objects", () => {
    const profile = mapDbProfile({
      id: "u1",
      phone: "+919848011101",
      name: "Priya",
      organization_name: "Ops",
      role: "admin",
      verification_status: "verified",
      notification_radius_km: 15,
      is_available: true,
    });
    expect(profile.organizationName).toBe("Ops");
    expect(profile.verificationStatus).toBe("verified");

    const donation = mapDbDonation({
      id: "d1",
      donor_id: "u1",
      donor_org_name: "Hall",
      event_type: "wedding",
      event_name: "Lunch",
      address: "Road 1",
      area: "Madhapur",
      lat: 17.44,
      lng: 78.39,
      contact_person: "Ramesh",
      items: [],
      approx_meals: 40,
      approx_kg: 14,
      cooked_at: "2026-12-01T09:00:00Z",
      safe_until: "2026-12-01T13:00:00Z",
      packaging_available: true,
      freshness_confirmed: true,
      status: "posted",
      created_at: "2026-12-01T09:00:00Z",
    });
    expect(donation.donorOrgName).toBe("Hall");
    expect(donation.approxMeals).toBe(40);

    const notif = mapDbNotification({
      id: "n1",
      user_id: "u1",
      donation_id: "d1",
      type: "new_donation",
      title: "New food",
      body: "Madhapur",
      is_read: false,
      created_at: "2026-12-01T09:00:00Z",
    });
    expect(notif.isRead).toBe(false);
    expect(notif.donationId).toBe("d1");
  });
});

describe("i18n Status Labels & ErrorBanner", () => {
  it("provides status translations for English, Telugu, and Hindi", () => {
    for (const loc of ["en", "te", "hi"] as const) {
      expect(Object.keys(TRANSLATIONS[loc].statusLabels)).toHaveLength(8);
    }
  });

  it("renders ErrorBanner and invokes retry callback", () => {
    const onRetry = vi.fn();
    render(<ErrorBanner message="Network timeout" retryLabel="Retry" onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Network timeout");
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("switches main page hero asset based on light/dark theme toggle", async () => {
    localStorage.clear();
    function ThemeHarness() {
      const { darkMode, toggleDarkMode } = useApp();
      return (
        <div>
          <button type="button" onClick={toggleDarkMode}>
            {darkMode ? "dark" : "light"}
          </button>
          <ThemedHeroBrand />
        </div>
      );
    }

    render(
      <ToastProvider>
        <AppProvider>
          <ThemeHarness />
        </AppProvider>
      </ToastProvider>
    );

    const imgsBefore = await screen.findAllByAltText("Annadaan — Save Food Share Food");
    expect(imgsBefore[0]).toHaveAttribute("src", "/images/annadaan-hero-light.jpg");
    expect(imgsBefore[0]).toHaveAttribute("aria-hidden", "false");
    expect(imgsBefore[1]).toHaveAttribute("src", "/images/annadaan-hero-dark.jpg");
    expect(imgsBefore[1]).toHaveAttribute("aria-hidden", "true");

    fireEvent.click(screen.getByRole("button", { name: "light" }));
    const imgsAfter = await screen.findAllByAltText("Annadaan — Save Food Share Food");
    expect(imgsAfter[0]).toHaveAttribute("aria-hidden", "true");
    expect(imgsAfter[1]).toHaveAttribute("aria-hidden", "false");
  });
});

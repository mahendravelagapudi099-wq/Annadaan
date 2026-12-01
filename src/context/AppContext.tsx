"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type {
  AppNotification,
  Donation,
  Locale,
  Profile,
  UserRole,
  VerificationStatus,
} from "@/types/annadaan";
import { SEED_DONATIONS, SEED_NOTIFICATIONS, SEED_PROFILES } from "@/data/hyderabad-seed";
import { applyReadTimeExpiry, estimateFoodTotals } from "@/lib/donation-utils";
import { haversineKm } from "@/lib/geo";
import { createSupabaseClient } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";

interface NewDonationInput {
  eventType: Donation["eventType"];
  eventName: string;
  address: string;
  area: string;
  lat: number;
  lng: number;
  contactPerson: string;
  items: Donation["items"];
  cookedAt: string;
  safeUntil: string;
  packagingAvailable: boolean;
  freshnessConfirmed: boolean;
}

interface AppContextValue {
  loading: boolean;
  error: string | null;
  currentUser: Profile | null;
  profiles: Profile[];
  donations: Donation[];
  notifications: AppNotification[];
  locale: Locale;
  darkMode: boolean;
  setLocale: (locale: Locale) => void;
  toggleDarkMode: () => void;
  refreshData: () => Promise<void>;
  loginDemo: (role: UserRole) => void;
  loginWithPhoneOtp: (phone: string) => Promise<{ ok: boolean; error?: string }>;
  verifyPhoneOtp: (
    phone: string,
    token: string
  ) => Promise<{ ok: boolean; needsOnboarding: boolean; error?: string }>;
  completeOnboarding: (data: Omit<Profile, "id" | "verificationStatus" | "createdAt">) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  logout: () => void;
  createDonation: (input: NewDonationInput) => Donation | null;
  cancelDonation: (id: string) => void;
  claimDonation: (id: string, peopleToServe: number) => boolean;
  acceptPickup: (id: string) => boolean;
  markPickedUp: (id: string, checklistDone: boolean, photoUrl?: string) => void;
  markDelivered: (id: string) => void;
  confirmDelivery: (id: string, peopleFed: number, rating?: number, note?: string) => void;
  verifyProfile: (profileId: string, status: VerificationStatus, reason?: string) => void;
  markAllNotificationsRead: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY_USER = "annadaan_current_user_id";
const STORAGE_KEY_LOCALE = "annadaan_locale";
const STORAGE_KEY_DARK = "annadaan_dark";
const STORAGE_KEY_DONATIONS = "annadaan_donations_v1";
const STORAGE_KEY_PROFILES = "annadaan_profiles_v1";
const STORAGE_KEY_NOTIFS = "annadaan_notifications_v1";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>(SEED_PROFILES);
  const [donations, setDonations] = useState<Donation[]>(() =>
    SEED_DONATIONS.map((d) => applyReadTimeExpiry(d))
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(SEED_NOTIFICATIONS);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [locale, setLocaleState] = useState<Locale>("en");
  const [darkMode, setDarkMode] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(STORAGE_KEY_LOCALE) as Locale | null;
      if (savedLocale && ["en", "te", "hi"].includes(savedLocale)) {
        setLocaleState(savedLocale);
      }
      const savedDark = localStorage.getItem(STORAGE_KEY_DARK) === "true";
      setDarkMode(savedDark);
      document.documentElement.classList.toggle("dark", savedDark);

      const savedProfiles = localStorage.getItem(STORAGE_KEY_PROFILES);
      if (savedProfiles) setProfiles(JSON.parse(savedProfiles));

      const savedDonations = localStorage.getItem(STORAGE_KEY_DONATIONS);
      if (savedDonations) {
        const parsed: Donation[] = JSON.parse(savedDonations);
        setDonations(parsed.map((d) => applyReadTimeExpiry(d)));
      }

      const savedNotifs = localStorage.getItem(STORAGE_KEY_NOTIFS);
      if (savedNotifs) setNotifications(JSON.parse(savedNotifs));

      const savedUserId = localStorage.getItem(STORAGE_KEY_USER);
      if (savedUserId) setCurrentUserId(savedUserId);
    } catch {
      // Fallback gracefully to seed data
    } finally {
      setLoading(false);
    }
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    if (loading) return;
    localStorage.setItem(STORAGE_KEY_PROFILES, JSON.stringify(profiles));
  }, [profiles, loading]);

  useEffect(() => {
    if (loading) return;
    localStorage.setItem(STORAGE_KEY_DONATIONS, JSON.stringify(donations));
  }, [donations, loading]);

  useEffect(() => {
    if (loading) return;
    localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  }, [notifications, loading]);

  // Read-time auto-expiry ticker every 30s
  useEffect(() => {
    const timer = setInterval(() => {
      setDonations((prev) => prev.map((d) => applyReadTimeExpiry(d)));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Optional Supabase Realtime subscription when configured
  useEffect(() => {
    const supabase = createSupabaseClient();
    if (!supabase) return;

    const channel = supabase
      .channel("annadaan-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "donations" },
        (payload) => {
          showToast(`New surplus food posted in ${payload.new.area ?? "Hyderabad"}!`, "info");
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [showToast]);

  const currentUser = profiles.find((p) => p.id === currentUserId) ?? null;

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY_LOCALE, next);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY_DARK, String(next));
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  }, []);

  const refreshData = useCallback(async () => {
    setError(null);
    setDonations((prev) => prev.map((d) => applyReadTimeExpiry(d)));
  }, []);

  const pushNotification = useCallback(
    (notif: Omit<AppNotification, "id" | "isRead" | "createdAt">) => {
      const created: AppNotification = {
        ...notif,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [created, ...prev]);
    },
    []
  );

  const loginDemo = useCallback(
    (role: UserRole) => {
      const match = profiles.find((p) => p.role === role && p.verificationStatus === "verified")
        ?? profiles.find((p) => p.role === role);
      if (match) {
        setCurrentUserId(match.id);
        localStorage.setItem(STORAGE_KEY_USER, match.id);
        showToast(`Signed in as ${match.name} (${role})`, "success");
      }
    },
    [profiles, showToast]
  );

  const loginWithPhoneOtp = useCallback(async (phone: string) => {
    const supabase = createSupabaseClient();
    const formatted = phone.startsWith("+") ? phone : `+91${phone}`;
    if (supabase) {
      const { error: otpError } = await supabase.auth.signInWithOtp({ phone: formatted });
      if (otpError) return { ok: false, error: otpError.message };
    }
    return { ok: true };
  }, []);

  const verifyPhoneOtp = useCallback(
    async (phone: string, token: string) => {
      const formatted = phone.startsWith("+") ? phone : `+91${phone}`;
      const supabase = createSupabaseClient();
      if (supabase) {
        const { error: verifyErr } = await supabase.auth.verifyOtp({
          phone: formatted,
          token,
          type: "sms",
        });
        if (verifyErr) return { ok: false, needsOnboarding: false, error: verifyErr.message };
      } else if (token.length !== 6) {
        return { ok: false, needsOnboarding: false, error: "Enter a valid 6-digit OTP." };
      }

      const existing = profiles.find((p) => p.phone === formatted);
      if (existing) {
        setCurrentUserId(existing.id);
        localStorage.setItem(STORAGE_KEY_USER, existing.id);
        return { ok: true, needsOnboarding: false };
      }
      return { ok: true, needsOnboarding: true };
    },
    [profiles]
  );

  const completeOnboarding = useCallback(
    (data: Omit<Profile, "id" | "verificationStatus" | "createdAt">) => {
      const id = `user-${Date.now()}`;
      const verificationStatus: VerificationStatus =
        data.role === "donor" || data.role === "admin" ? "verified" : "pending";
      const newProfile: Profile = {
        ...data,
        id,
        verificationStatus,
        createdAt: new Date().toISOString(),
      };
      setProfiles((prev) => [...prev, newProfile]);
      setCurrentUserId(id);
      localStorage.setItem(STORAGE_KEY_USER, id);
      showToast("Profile saved!", "success");
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (patch: Partial<Profile>) => {
      if (!currentUserId) return;
      setProfiles((prev) =>
        prev.map((p) => (p.id === currentUserId ? { ...p, ...patch } : p))
      );
      showToast("Settings updated", "success");
    },
    [currentUserId, showToast]
  );

  const logout = useCallback(() => {
    const supabase = createSupabaseClient();
    supabase?.auth.signOut().catch(() => undefined);
    setCurrentUserId(null);
    localStorage.removeItem(STORAGE_KEY_USER);
    showToast("Logged out", "info");
  }, [showToast]);

  const createDonation = useCallback(
    (input: NewDonationInput): Donation | null => {
      if (!currentUser) return null;
      const { approxMeals, approxKg } = estimateFoodTotals(input.items);
      const created: Donation = {
        id: `don-${Date.now()}`,
        donorId: currentUser.id,
        donorName: currentUser.name,
        donorOrgName: currentUser.organizationName || currentUser.name,
        donorPhone: currentUser.phone,
        eventType: input.eventType,
        eventName: input.eventName,
        address: input.address,
        area: input.area,
        lat: input.lat,
        lng: input.lng,
        contactPerson: input.contactPerson,
        items: input.items,
        approxMeals,
        approxKg,
        cookedAt: input.cookedAt,
        safeUntil: input.safeUntil,
        packagingAvailable: input.packagingAvailable,
        freshnessConfirmed: input.freshnessConfirmed,
        status: "posted",
        createdAt: new Date().toISOString(),
      };
      setDonations((prev) => [created, ...prev]);

      // Notify nearby verified receivers within their configured radius (default 10 km)
      profiles
        .filter((p) => p.role === "receiver" && p.verificationStatus === "verified")
        .forEach((receiver) => {
          const dist = haversineKm(
            { lat: created.lat, lng: created.lng },
            { lat: receiver.lat, lng: receiver.lng }
          );
          if (dist <= (receiver.notificationRadiusKm || 10)) {
            pushNotification({
              userId: receiver.id,
              donationId: created.id,
              type: "new_donation",
              title: `New food in ${created.area} (${dist} km)`,
              body: `${created.donorOrgName} posted ~${approxMeals} meals.`,
            });
          }
        });

      showToast("Donation posted! Nearby NGOs notified.", "success");
      return created;
    },
    [currentUser, profiles, pushNotification, showToast]
  );

  const cancelDonation = useCallback(
    (id: string) => {
      setDonations((prev) =>
        prev.map((d) => (d.id === id && d.status === "posted" ? { ...d, status: "cancelled" } : d))
      );
      showToast("Donation cancelled", "info");
    },
    [showToast]
  );

  const claimDonation = useCallback(
    (id: string, peopleToServe: number) => {
      if (!currentUser) return false;
      const target = donations.find((d) => d.id === id);
      if (!target || applyReadTimeExpiry(target).status !== "posted") {
        showToast("Donation is no longer available", "error");
        return false;
      }

      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "claimed",
                claimedById: currentUser.id,
                claimedByName: currentUser.organizationName || currentUser.name,
                claimedByPhone: currentUser.phone,
                claimedByAddress: currentUser.address,
                claimedByLat: currentUser.lat,
                claimedByLng: currentUser.lng,
                peopleToServe,
              }
            : d
        )
      );

      pushNotification({
        userId: target.donorId,
        donationId: id,
        type: "claimed",
        title: "Food claimed!",
        body: `${currentUser.organizationName || currentUser.name} claimed ${target.eventName}.`,
      });

      profiles
        .filter((p) => p.role === "volunteer" && p.verificationStatus === "verified" && p.isAvailable)
        .forEach((vol) => {
          pushNotification({
            userId: vol.id,
            donationId: id,
            type: "claimed",
            title: `Pickup needed in ${target.area}`,
            body: `Deliver ~${target.approxMeals} meals to ${currentUser.organizationName || currentUser.name}.`,
          });
        });

      showToast("Claimed! Volunteers have been alerted.", "success");
      return true;
    },
    [currentUser, donations, profiles, pushNotification, showToast]
  );

  const acceptPickup = useCallback(
    (id: string) => {
      if (!currentUser) return false;
      const target = donations.find((d) => d.id === id);
      if (!target || target.status !== "claimed") {
        showToast("Pickup already taken or unavailable", "error");
        return false;
      }

      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "volunteer_assigned",
                volunteerId: currentUser.id,
                volunteerName: currentUser.name,
                volunteerPhone: currentUser.phone,
              }
            : d
        )
      );

      pushNotification({
        userId: target.donorId,
        donationId: id,
        type: "volunteer_assigned",
        title: "Volunteer assigned",
        body: `${currentUser.name} is heading to pick up ${target.eventName}.`,
      });
      if (target.claimedById) {
        pushNotification({
          userId: target.claimedById,
          donationId: id,
          type: "volunteer_assigned",
          title: "Volunteer on the way",
          body: `${currentUser.name} accepted your pickup.`,
        });
      }

      showToast("Pickup accepted!", "success");
      return true;
    },
    [currentUser, donations, pushNotification, showToast]
  );

  const markPickedUp = useCallback(
    (id: string, checklistDone: boolean, photoUrl?: string) => {
      const target = donations.find((d) => d.id === id);
      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "picked_up",
                pickedUpAt: new Date().toISOString(),
                qualityChecklistDone: checklistDone,
                pickupPhotoUrl: photoUrl || d.pickupPhotoUrl,
              }
            : d
        )
      );
      if (target?.claimedById) {
        pushNotification({
          userId: target.claimedById,
          donationId: id,
          type: "picked_up",
          title: "Food picked up",
          body: `Volunteer is now heading to ${target.claimedByName}.`,
        });
      }
      showToast("Marked as picked up!", "success");
    },
    [donations, pushNotification, showToast]
  );

  const markDelivered = useCallback(
    (id: string) => {
      const target = donations.find((d) => d.id === id);
      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? { ...d, status: "delivered", deliveredAt: new Date().toISOString() }
            : d
        )
      );
      if (target?.claimedById) {
        pushNotification({
          userId: target.claimedById,
          donationId: id,
          type: "delivered",
          title: "Food delivered! Please confirm",
          body: `Confirm receipt and enter people fed for ${target.eventName}.`,
        });
      }
      if (target?.donorId) {
        pushNotification({
          userId: target.donorId,
          donationId: id,
          type: "delivered",
          title: "Food delivered safely",
          body: `${target.eventName} reached ${target.claimedByName}.`,
        });
      }
      showToast("Marked as delivered!", "success");
    },
    [donations, pushNotification, showToast]
  );

  const confirmDelivery = useCallback(
    (id: string, peopleFed: number, rating?: number, note?: string) => {
      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "completed",
                completedAt: new Date().toISOString(),
                peopleFed,
                rating,
                feedbackNote: note,
              }
            : d
        )
      );
      showToast("Delivery confirmed! Impact counters updated.", "success");
    },
    [showToast]
  );

  const verifyProfile = useCallback(
    (profileId: string, status: VerificationStatus, reason?: string) => {
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === profileId ? { ...p, verificationStatus: status, rejectionReason: reason } : p
        )
      );
      pushNotification({
        userId: profileId,
        type: "verification",
        title: status === "verified" ? "Account verified!" : "Verification update",
        body:
          status === "verified"
            ? "Your Annadaan account is approved. You can now claim or deliver food."
            : `Verification rejected: ${reason || "Please update your details."}`,
      });
      showToast(`Profile marked as ${status}`, "success");
    },
    [pushNotification, showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((n) => (!currentUser || n.userId === currentUser.id ? { ...n, isRead: true } : n))
    );
  }, [currentUser]);

  return (
    <AppContext.Provider
      value={{
        loading,
        error,
        currentUser,
        profiles,
        donations,
        notifications,
        locale,
        darkMode,
        setLocale,
        toggleDarkMode,
        refreshData,
        loginDemo,
        loginWithPhoneOtp,
        verifyPhoneOtp,
        completeOnboarding,
        updateProfile,
        logout,
        createDonation,
        cancelDonation,
        claimDonation,
        acceptPickup,
        markPickedUp,
        markDelivered,
        confirmDelivery,
        verifyProfile,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

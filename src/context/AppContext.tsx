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
import {
  applyAcceptPickupTransition,
  applyClaimTransition,
  applyDonationEdit,
  type EditableDonationFields,
} from "@/lib/lifecycle";
import { haversineKm } from "@/lib/geo";
import { createSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { mapDbDonation, mapDbNotification, mapDbProfile } from "@/lib/supabase/mappers";
import { useToast } from "@/components/ui/Toast";

export interface NewDonationInput {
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

export interface DonationContacts {
  donorPhone?: string;
  receiverPhone?: string;
  volunteerPhone?: string;
}

interface AppContextValue {
  loading: boolean;
  error: string | null;
  isLiveBackend: boolean;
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
  completeOnboarding: (data: Omit<Profile, "id" | "verificationStatus" | "createdAt">) => Promise<void>;
  updateProfile: (patch: Partial<Profile>) => Promise<void>;
  logout: () => void;
  createDonation: (input: NewDonationInput) => Promise<Donation | null>;
  updateDonation: (id: string, patch: Partial<EditableDonationFields>) => Promise<boolean>;
  cancelDonation: (id: string) => Promise<void>;
  claimDonation: (id: string, peopleToServe: number) => Promise<boolean>;
  acceptPickup: (id: string) => Promise<boolean>;
  markPickedUp: (id: string, checklistDone: boolean, photoFile?: File, photoName?: string) => Promise<void>;
  markDelivered: (id: string) => Promise<void>;
  confirmDelivery: (id: string, peopleFed: number, rating?: number, note?: string) => Promise<void>;
  verifyProfile: (profileId: string, status: VerificationStatus, reason?: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  fetchDonationContacts: (donationId: string) => Promise<DonationContacts | null>;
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
  const isLiveBackend = isSupabaseConfigured();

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

  const loadSupabaseState = useCallback(async () => {
    const supabase = createSupabaseClient();
    if (!supabase) return false;

    try {
      setError(null);
      await supabase.rpc("expire_stale_donations");

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        return false;
      }

      setCurrentUserId(user.id);

      const [profilesRes, donationsRes, notifsRes] = await Promise.all([
        supabase.from("profiles").select("*"),
        supabase.from("donations").select("*").order("created_at", { ascending: false }),
        supabase
          .from("notifications")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),
      ]);

      if (profilesRes.error) throw profilesRes.error;
      if (donationsRes.error) throw donationsRes.error;
      if (notifsRes.error) throw notifsRes.error;

      setProfiles((profilesRes.data ?? []).map(mapDbProfile));
      setDonations((donationsRes.data ?? []).map(mapDbDonation).map((d) => applyReadTimeExpiry(d)));
      setNotifications((notifsRes.data ?? []).map(mapDbNotification));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sync with Supabase.");
      return false;
    }
  }, []);

  // Initial hydration: preferences + Supabase session or localStorage fallback
  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const savedLocale = localStorage.getItem(STORAGE_KEY_LOCALE) as Locale | null;
        if (savedLocale && ["en", "te", "hi"].includes(savedLocale)) {
          setLocaleState(savedLocale);
          document.documentElement.lang = savedLocale;
        }
        const savedDark = localStorage.getItem(STORAGE_KEY_DARK) === "true";
        setDarkMode(savedDark);
        document.documentElement.classList.toggle("dark", savedDark);

        const loadedLive = await loadSupabaseState();
        if (!loadedLive && active) {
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
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to initialize app data.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [loadSupabaseState]);

  // Persist local demo state when not using live auth session
  useEffect(() => {
    if (loading || isLiveBackend) return;
    localStorage.setItem(STORAGE_KEY_PROFILES, JSON.stringify(profiles));
  }, [profiles, loading, isLiveBackend]);

  useEffect(() => {
    if (loading || isLiveBackend) return;
    localStorage.setItem(STORAGE_KEY_DONATIONS, JSON.stringify(donations));
  }, [donations, loading, isLiveBackend]);

  useEffect(() => {
    if (loading || isLiveBackend) return;
    localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  }, [notifications, loading, isLiveBackend]);

  // Read-time auto-expiry + expiring-soon check every 30s
  useEffect(() => {
    const timer = setInterval(() => {
      setDonations((prev) => prev.map((d) => applyReadTimeExpiry(d)));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Supabase Realtime sync for live donations & notifications
  useEffect(() => {
    const supabase = createSupabaseClient();
    if (!supabase || !currentUserId) return;

    const channel = supabase
      .channel("annadaan-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "donations" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const inserted = applyReadTimeExpiry(mapDbDonation(payload.new));
            setDonations((prev) =>
              prev.some((d) => d.id === inserted.id) ? prev : [inserted, ...prev]
            );
            showToast(`New surplus food posted in ${inserted.area}!`, "info");
          } else if (payload.eventType === "UPDATE") {
            const updated = applyReadTimeExpiry(mapDbDonation(payload.new));
            setDonations((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${currentUserId}`,
        },
        (payload) => {
          const notif = mapDbNotification(payload.new);
          setNotifications((prev) =>
            prev.some((n) => n.id === notif.id) ? prev : [notif, ...prev]
          );
          showToast(notif.title, "info");
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, showToast]);

  const currentUser = profiles.find((p) => p.id === currentUserId) ?? null;

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY_LOCALE, next);
    document.documentElement.lang = next;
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
    const synced = await loadSupabaseState();
    if (!synced) {
      setDonations((prev) => prev.map((d) => applyReadTimeExpiry(d)));
    }
  }, [loadSupabaseState]);

  const pushLocalNotification = useCallback(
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
      const match =
        profiles.find((p) => p.role === role && p.verificationStatus === "verified") ??
        profiles.find((p) => p.role === role);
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
        const { data, error: verifyErr } = await supabase.auth.verifyOtp({
          phone: formatted,
          token,
          type: "sms",
        });
        if (verifyErr || !data.user) {
          return { ok: false, needsOnboarding: false, error: verifyErr?.message ?? "Invalid OTP." };
        }
        const { data: profileRow } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .maybeSingle();

        if (profileRow) {
          await loadSupabaseState();
          return { ok: true, needsOnboarding: false };
        }
        return { ok: true, needsOnboarding: true };
      }

      if (token.length !== 6) {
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
    [profiles, loadSupabaseState]
  );

  const completeOnboarding = useCallback(
    async (data: Omit<Profile, "id" | "verificationStatus" | "createdAt">) => {
      const verificationStatus: VerificationStatus =
        data.role === "donor" || data.role === "admin" ? "verified" : "pending";
      const supabase = createSupabaseClient();

      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const { error: insertErr } = await supabase.from("profiles").insert({
            id: user.id,
            phone: data.phone,
            name: data.name,
            organization_name: data.organizationName,
            role: data.role,
            verification_status: verificationStatus,
            fssai_or_reg_number: data.fssaiOrRegNumber ?? null,
            address: data.address,
            area: data.area,
            lat: data.lat,
            lng: data.lng,
            language: data.language,
            notification_radius_km: data.notificationRadiusKm,
            is_available: data.isAvailable,
          });
          if (insertErr) {
            showToast(insertErr.message, "error");
            return;
          }
          await loadSupabaseState();
          showToast("Profile saved!", "success");
          return;
        }
      }

      const id = `user-${Date.now()}`;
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
    [loadSupabaseState, showToast]
  );

  const updateProfile = useCallback(
    async (patch: Partial<Profile>) => {
      if (!currentUserId) return;
      const supabase = createSupabaseClient();

      if (supabase && !currentUserId.startsWith("donor-") && !currentUserId.startsWith("user-")) {
        const { error: updateErr } = await supabase
          .from("profiles")
          .update({
            ...(patch.name !== undefined ? { name: patch.name } : {}),
            ...(patch.organizationName !== undefined
              ? { organization_name: patch.organizationName }
              : {}),
            ...(patch.area !== undefined ? { area: patch.area } : {}),
            ...(patch.address !== undefined ? { address: patch.address } : {}),
            ...(patch.lat !== undefined ? { lat: patch.lat } : {}),
            ...(patch.lng !== undefined ? { lng: patch.lng } : {}),
            ...(patch.language !== undefined ? { language: patch.language } : {}),
            ...(patch.notificationRadiusKm !== undefined
              ? { notification_radius_km: patch.notificationRadiusKm }
              : {}),
            ...(patch.isAvailable !== undefined ? { is_available: patch.isAvailable } : {}),
          })
          .eq("id", currentUserId);
        if (updateErr) {
          showToast(updateErr.message, "error");
          return;
        }
      }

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
    async (input: NewDonationInput): Promise<Donation | null> => {
      if (!currentUser) return null;
      const { approxMeals, approxKg } = estimateFoodTotals(input.items);
      const supabase = createSupabaseClient();

      if (supabase && !currentUser.id.startsWith("donor-")) {
        const { data, error: insertErr } = await supabase
          .from("donations")
          .insert({
            donor_id: currentUser.id,
            donor_org_name: currentUser.organizationName || currentUser.name,
            event_type: input.eventType,
            event_name: input.eventName,
            address: input.address,
            area: input.area,
            lat: input.lat,
            lng: input.lng,
            contact_person: input.contactPerson,
            items: input.items,
            approx_meals: approxMeals,
            approx_kg: approxKg,
            cooked_at: input.cookedAt,
            safe_until: input.safeUntil,
            packaging_available: input.packagingAvailable,
            freshness_confirmed: input.freshnessConfirmed,
            status: "posted",
          })
          .select("*")
          .single();

        if (insertErr || !data) {
          showToast(insertErr?.message ?? "Failed to post donation.", "error");
          return null;
        }
        const created = mapDbDonation(data);
        setDonations((prev) => [created, ...prev]);
        showToast("Donation posted! Nearby NGOs notified.", "success");
        return created;
      }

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

      profiles
        .filter((p) => p.role === "receiver" && p.verificationStatus === "verified")
        .forEach((receiver) => {
          const dist = haversineKm(
            { lat: created.lat, lng: created.lng },
            { lat: receiver.lat, lng: receiver.lng }
          );
          if (dist <= (receiver.notificationRadiusKm || 10)) {
            pushLocalNotification({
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
    [currentUser, profiles, pushLocalNotification, showToast]
  );

  const updateDonation = useCallback(
    async (id: string, patch: Partial<EditableDonationFields>): Promise<boolean> => {
      if (!currentUser) return false;
      const existing = donations.find((d) => d.id === id);
      if (!existing) return false;
      const updated = applyDonationEdit(existing, currentUser.id, patch);
      if (!updated) {
        showToast("Only posted donations can be edited before claim.", "error");
        return false;
      }

      const supabase = createSupabaseClient();
      if (supabase && !id.startsWith("don-")) {
        const { error: updateErr } = await supabase
          .from("donations")
          .update({
            event_type: updated.eventType,
            event_name: updated.eventName,
            address: updated.address,
            area: updated.area,
            lat: updated.lat,
            lng: updated.lng,
            contact_person: updated.contactPerson,
            items: updated.items,
            approx_meals: updated.approxMeals,
            approx_kg: updated.approxKg,
            safe_until: updated.safeUntil,
            packaging_available: updated.packagingAvailable,
          })
          .eq("id", id)
          .eq("donor_id", currentUser.id)
          .eq("status", "posted");
        if (updateErr) {
          showToast(updateErr.message, "error");
          return false;
        }
      }

      setDonations((prev) => prev.map((d) => (d.id === id ? updated : d)));
      showToast("Donation updated!", "success");
      return true;
    },
    [currentUser, donations, showToast]
  );

  const cancelDonation = useCallback(
    async (id: string) => {
      const supabase = createSupabaseClient();
      if (supabase && !id.startsWith("don-")) {
        const { error: cancelErr } = await supabase
          .from("donations")
          .update({ status: "cancelled" })
          .eq("id", id)
          .eq("status", "posted");
        if (cancelErr) {
          showToast(cancelErr.message, "error");
          return;
        }
      }
      setDonations((prev) =>
        prev.map((d) => (d.id === id && d.status === "posted" ? { ...d, status: "cancelled" } : d))
      );
      showToast("Donation cancelled", "info");
    },
    [showToast]
  );

  const claimDonation = useCallback(
    async (id: string, peopleToServe: number): Promise<boolean> => {
      if (!currentUser) return false;
      const target = donations.find((d) => d.id === id);
      if (!target) return false;

      const supabase = createSupabaseClient();
      if (supabase && !id.startsWith("don-")) {
        const { data: ok, error: rpcErr } = await supabase.rpc("claim_donation", {
          p_donation_id: id,
          p_people_to_serve: peopleToServe,
        });
        if (rpcErr || !ok) {
          showToast(rpcErr?.message ?? "Donation is no longer available.", "error");
          return false;
        }
        await loadSupabaseState();
        showToast("Claimed! Volunteers have been alerted.", "success");
        return true;
      }

      const next = applyClaimTransition(target, currentUser, peopleToServe);
      if (!next) {
        showToast("Donation is no longer available", "error");
        return false;
      }

      setDonations((prev) => prev.map((d) => (d.id === id ? next : d)));
      pushLocalNotification({
        userId: target.donorId,
        donationId: id,
        type: "claimed",
        title: "Food claimed!",
        body: `${next.claimedByName} claimed ${target.eventName}.`,
      });
      profiles
        .filter((p) => p.role === "volunteer" && p.verificationStatus === "verified" && p.isAvailable)
        .forEach((vol) => {
          pushLocalNotification({
            userId: vol.id,
            donationId: id,
            type: "claimed",
            title: `Pickup needed in ${target.area}`,
            body: `Deliver ~${target.approxMeals} meals to ${next.claimedByName}.`,
          });
        });

      showToast("Claimed! Volunteers have been alerted.", "success");
      return true;
    },
    [currentUser, donations, loadSupabaseState, profiles, pushLocalNotification, showToast]
  );

  const acceptPickup = useCallback(
    async (id: string): Promise<boolean> => {
      if (!currentUser) return false;
      const target = donations.find((d) => d.id === id);
      if (!target) return false;

      const supabase = createSupabaseClient();
      if (supabase && !id.startsWith("don-")) {
        const { data: ok, error: rpcErr } = await supabase.rpc("accept_pickup", {
          p_donation_id: id,
        });
        if (rpcErr || !ok) {
          showToast(rpcErr?.message ?? "Pickup already taken or unavailable.", "error");
          return false;
        }
        await loadSupabaseState();
        showToast("Pickup accepted!", "success");
        return true;
      }

      const next = applyAcceptPickupTransition(target, currentUser);
      if (!next) {
        showToast("Pickup already taken or unavailable", "error");
        return false;
      }

      setDonations((prev) => prev.map((d) => (d.id === id ? next : d)));
      pushLocalNotification({
        userId: target.donorId,
        donationId: id,
        type: "volunteer_assigned",
        title: "Volunteer assigned",
        body: `${currentUser.name} is heading to pick up ${target.eventName}.`,
      });
      if (target.claimedById) {
        pushLocalNotification({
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
    [currentUser, donations, loadSupabaseState, pushLocalNotification, showToast]
  );

  const markPickedUp = useCallback(
    async (id: string, checklistDone: boolean, photoFile?: File, photoName?: string) => {
      const target = donations.find((d) => d.id === id);
      const pickedUpAt = new Date().toISOString();
      let uploadedUrl = photoName;

      const supabase = createSupabaseClient();
      if (supabase && !id.startsWith("don-")) {
        if (photoFile) {
          const ext = photoFile.name.split(".").pop() || "jpg";
          const path = `${id}/${Date.now()}.${ext}`;
          const { error: uploadErr } = await supabase.storage
            .from("pickup-photos")
            .upload(path, photoFile, { upsert: true });
          if (!uploadErr) {
            const { data: pub } = supabase.storage.from("pickup-photos").getPublicUrl(path);
            uploadedUrl = pub.publicUrl;
          }
        }
        const { error: updateErr } = await supabase
          .from("donations")
          .update({
            status: "picked_up",
            picked_up_at: pickedUpAt,
            quality_checklist_done: checklistDone,
            pickup_photo_url: uploadedUrl ?? null,
          })
          .eq("id", id);
        if (updateErr) {
          showToast(updateErr.message, "error");
          return;
        }
      }

      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "picked_up",
                pickedUpAt,
                qualityChecklistDone: checklistDone,
                pickupPhotoUrl: uploadedUrl || d.pickupPhotoUrl,
              }
            : d
        )
      );
      if (target?.claimedById && (!supabase || id.startsWith("don-"))) {
        pushLocalNotification({
          userId: target.claimedById,
          donationId: id,
          type: "picked_up",
          title: "Food picked up",
          body: `Volunteer is now heading to ${target.claimedByName}.`,
        });
      }
      showToast("Marked as picked up!", "success");
    },
    [donations, pushLocalNotification, showToast]
  );

  const markDelivered = useCallback(
    async (id: string) => {
      const target = donations.find((d) => d.id === id);
      const deliveredAt = new Date().toISOString();
      const supabase = createSupabaseClient();

      if (supabase && !id.startsWith("don-")) {
        const { error: updateErr } = await supabase
          .from("donations")
          .update({ status: "delivered", delivered_at: deliveredAt })
          .eq("id", id);
        if (updateErr) {
          showToast(updateErr.message, "error");
          return;
        }
      }

      setDonations((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: "delivered", deliveredAt } : d))
      );
      if (!supabase || id.startsWith("don-")) {
        if (target?.claimedById) {
          pushLocalNotification({
            userId: target.claimedById,
            donationId: id,
            type: "delivered",
            title: "Food delivered! Please confirm",
            body: `Confirm receipt and enter people fed for ${target.eventName}.`,
          });
        }
        if (target?.donorId) {
          pushLocalNotification({
            userId: target.donorId,
            donationId: id,
            type: "delivered",
            title: "Food delivered safely",
            body: `${target.eventName} reached ${target.claimedByName}.`,
          });
        }
      }
      showToast("Marked as delivered!", "success");
    },
    [donations, pushLocalNotification, showToast]
  );

  const confirmDelivery = useCallback(
    async (id: string, peopleFed: number, rating?: number, note?: string) => {
      const completedAt = new Date().toISOString();
      const supabase = createSupabaseClient();

      if (supabase && !id.startsWith("don-")) {
        const { error: updateErr } = await supabase
          .from("donations")
          .update({
            status: "completed",
            completed_at: completedAt,
            people_fed: peopleFed,
            rating: rating ?? null,
            feedback_note: note ?? null,
          })
          .eq("id", id);
        if (updateErr) {
          showToast(updateErr.message, "error");
          return;
        }
      }

      setDonations((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "completed",
                completedAt,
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
    async (profileId: string, status: VerificationStatus, reason?: string) => {
      const supabase = createSupabaseClient();
      if (supabase && !profileId.startsWith("receiver-") && !profileId.startsWith("volunteer-")) {
        const { error: updateErr } = await supabase
          .from("profiles")
          .update({
            verification_status: status,
            rejection_reason: reason ?? null,
          })
          .eq("id", profileId);
        if (updateErr) {
          showToast(updateErr.message, "error");
          return;
        }
      }

      setProfiles((prev) =>
        prev.map((p) =>
          p.id === profileId ? { ...p, verificationStatus: status, rejectionReason: reason } : p
        )
      );
      if (!supabase || profileId.startsWith("receiver-") || profileId.startsWith("volunteer-")) {
        pushLocalNotification({
          userId: profileId,
          type: "verification",
          title: status === "verified" ? "Account verified!" : "Verification update",
          body:
            status === "verified"
              ? "Your Annadaan account is approved. You can now claim or deliver food."
              : `Verification rejected: ${reason || "Please update your details."}`,
        });
      }
      showToast(`Profile marked as ${status}`, "success");
    },
    [pushLocalNotification, showToast]
  );

  const markAllNotificationsRead = useCallback(async () => {
    const supabase = createSupabaseClient();
    if (supabase && currentUserId) {
      await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", currentUserId)
        .eq("is_read", false);
    }
    setNotifications((prev) =>
      prev.map((n) => (!currentUser || n.userId === currentUser.id ? { ...n, isRead: true } : n))
    );
  }, [currentUser, currentUserId]);

  const fetchDonationContacts = useCallback(async (donationId: string): Promise<DonationContacts | null> => {
    const supabase = createSupabaseClient();
    if (!supabase || donationId.startsWith("don-")) return null;
    const { data, error: rpcErr } = await supabase.rpc("get_donation_contacts", {
      p_donation_id: donationId,
    });
    if (rpcErr || !data || data.length === 0) return null;
    const row = Array.isArray(data) ? data[0] : data;
    return {
      donorPhone: row.donor_phone ?? undefined,
      receiverPhone: row.receiver_phone ?? undefined,
      volunteerPhone: row.volunteer_phone ?? undefined,
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        loading,
        error,
        isLiveBackend,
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
        updateDonation,
        cancelDonation,
        claimDonation,
        acceptPickup,
        markPickedUp,
        markDelivered,
        confirmDelivery,
        verifyProfile,
        markAllNotificationsRead,
        fetchDonationContacts,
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

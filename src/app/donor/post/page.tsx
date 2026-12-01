"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ShieldAlert, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { HYDERABAD_AREAS, HYDERABAD_CENTER } from "@/lib/geo";
import { computeDefaultSafeUntil, estimateFoodTotals } from "@/lib/donation-utils";
import type { DietType, DonationItem, EventType, FoodUnit } from "@/types/annadaan";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StepProgress } from "@/components/ui/StepProgress";
import { MapView } from "@/components/MapView";

const DRAFT_KEY = "annadaan_post_draft_v1";

function toLocalDateTimeInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function PostDonationPage() {
  const router = useRouter();
  const { currentUser, createDonation, locale } = useApp();
  const t = getTranslations(locale);

  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Step 1: Event
  const [eventType, setEventType] = useState<EventType>("wedding");
  const [eventName, setEventName] = useState("");
  const [area, setArea] = useState(currentUser?.area || "Madhapur");
  const [address, setAddress] = useState(currentUser?.address || "");
  const [pin, setPin] = useState(
    currentUser ? { lat: currentUser.lat, lng: currentUser.lng } : HYDERABAD_CENTER
  );
  const [contactPerson, setContactPerson] = useState(currentUser?.name || "");

  // Step 2: Food
  const [items, setItems] = useState<DonationItem[]>([
    { id: "item-1", name: "", diet: "veg", quantity: 20, unit: "plates" },
  ]);

  // Step 3: Safety & Timing
  const nowIso = new Date().toISOString();
  const [cookedAt, setCookedAt] = useState(toLocalDateTimeInput(nowIso));
  const [safeUntil, setSafeUntil] = useState(
    toLocalDateTimeInput(computeDefaultSafeUntil(nowIso))
  );
  const [packagingAvailable, setPackagingAvailable] = useState(true);
  const [freshnessConfirmed, setFreshnessConfirmed] = useState(false);

  // Load local draft
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (draft.eventName) setEventName(draft.eventName);
      if (draft.eventType) setEventType(draft.eventType);
      if (draft.area) setArea(draft.area);
      if (draft.address) setAddress(draft.address);
      if (draft.items?.length) setItems(draft.items);
    } catch {
      // Ignore corrupt draft
    }
  }, []);

  // Save draft locally
  useEffect(() => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ eventType, eventName, area, address, items })
    );
  }, [eventType, eventName, area, address, items]);

  const { approxMeals, approxKg } = estimateFoodTotals(items);

  const validateStep = () => {
    setError(null);
    if (step === 0) {
      if (!eventName.trim() || !address.trim() || !contactPerson.trim()) {
        setError("Please fill event name, pickup address, and contact person.");
        return false;
      }
    }
    if (step === 1) {
      if (items.length === 0 || items.some((i) => !i.name.trim() || i.quantity <= 0)) {
        setError("Add at least one food item with a name and positive quantity.");
        return false;
      }
    }
    if (step === 2) {
      if (!freshnessConfirmed) {
        setError("You must confirm the food is fresh, covered, and untouched by guests.");
        return false;
      }
      if (new Date(safeUntil).getTime() <= Date.now()) {
        setError("Safe-until time must be in the future.");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setSubmitting(true);
    const created = await createDonation({
      eventType,
      eventName: eventName.trim(),
      address: address.trim(),
      area,
      lat: pin.lat,
      lng: pin.lng,
      contactPerson: contactPerson.trim(),
      items,
      cookedAt: new Date(cookedAt).toISOString(),
      safeUntil: new Date(safeUntil).toISOString(),
      packagingAvailable,
      freshnessConfirmed,
    });
    setSubmitting(false);
    if (created) {
      localStorage.removeItem(DRAFT_KEY);
      router.push(`/donations/${created.id}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-900 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold">{t.postSurplusFood}</h1>
      </div>

      <StepProgress steps={["Event", "Food", "Safety", "Review"]} currentStep={step} />

      {/* Food Safety Notice */}
      <div className="rounded-xl bg-[#FBF4EB] dark:bg-amber-950/50 border border-[#B4691E]/40 px-4 py-3 flex items-start gap-2.5 text-xs text-[#8A4F14] dark:text-amber-200">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.safetyNoticeBanner}</span>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 px-4 py-3 text-sm text-[#991B1B]"
        >
          {error}
        </div>
      )}

      <Card className="space-y-4">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="ev-type" className="block text-sm font-semibold mb-1.5">
                Event Type
              </label>
              <select
                id="ev-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value as EventType)}
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px]"
              >
                <option value="wedding">Wedding / Function</option>
                <option value="party">Birthday / Party</option>
                <option value="corporate">Corporate Event</option>
                <option value="restaurant">Restaurant / Kitchen</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="ev-name" className="block text-sm font-semibold mb-1.5">
                Event Name
              </label>
              <input
                id="ev-name"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="e.g. Sharma Wedding Reception"
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="ev-area" className="block text-sm font-semibold mb-1.5">
                  Hyderabad Area
                </label>
                <select
                  id="ev-area"
                  value={area}
                  onChange={(e) => {
                    const a = e.target.value;
                    setArea(a);
                    if (HYDERABAD_AREAS[a]) setPin(HYDERABAD_AREAS[a]);
                  }}
                  className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px]"
                >
                  {Object.keys(HYDERABAD_AREAS).map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ev-contact" className="block text-sm font-semibold mb-1.5">
                  Contact Person
                </label>
                <input
                  id="ev-contact"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ev-addr" className="block text-sm font-semibold mb-1.5">
                Pickup Address
              </label>
              <input
                id="ev-addr"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Hall name, road, landmark"
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#5F6560] mb-1.5">
                Pin pickup location on Hyderabad map
              </span>
              <MapView center={pin} interactivePin onPinChange={setPin} heightClass="h-48" />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="space-y-3">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E6E3DC] dark:border-gray-700 p-3.5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#5F6560]">Item #{idx + 1}</span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                        aria-label="Remove item"
                        className="text-[#991B1B] p-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <input
                    value={item.name}
                    onChange={(e) =>
                      setItems((prev) =>
                        prev.map((x) => (x.id === item.id ? { ...x, name: e.target.value } : x))
                      )
                    }
                    placeholder="e.g. Veg Biryani, Dal, Roti"
                    aria-label={`Item ${idx + 1} name`}
                    className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px]"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={item.diet}
                      aria-label="Veg or Non-veg"
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) =>
                            x.id === item.id ? { ...x, diet: e.target.value as DietType } : x
                          )
                        )
                      }
                      className="rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-2 min-h-[48px] text-sm"
                    >
                      <option value="veg">Veg</option>
                      <option value="non_veg">Non-Veg</option>
                    </select>
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      aria-label="Quantity"
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) =>
                            x.id === item.id ? { ...x, quantity: Number(e.target.value) } : x
                          )
                        )
                      }
                      className="rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px] text-sm"
                    />
                    <select
                      value={item.unit}
                      aria-label="Unit"
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) =>
                            x.id === item.id ? { ...x, unit: e.target.value as FoodUnit } : x
                          )
                        )
                      }
                      className="rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-2 min-h-[48px] text-sm"
                    >
                      <option value="plates">Plates</option>
                      <option value="kg">Kg</option>
                      <option value="packets">Packets</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() =>
                setItems((prev) => [
                  ...prev,
                  {
                    id: `item-${Date.now()}`,
                    name: "",
                    diet: "veg",
                    quantity: 10,
                    unit: "plates",
                  },
                ])
              }
            >
              <Plus className="h-4 w-4" />
              Add Another Food Item
            </Button>

            <div className="rounded-xl bg-[#EDF3EE] dark:bg-emerald-950/60 p-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1F422B] dark:text-emerald-200">
                Estimated Total
              </span>
              <span className="text-lg font-bold tabular-nums text-[#2D5A3D] dark:text-emerald-300">
                ~{approxMeals} meals ({approxKg} kg)
              </span>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <label htmlFor="cooked-at" className="block text-sm font-semibold mb-1.5">
                Time Cooked
              </label>
              <input
                id="cooked-at"
                type="datetime-local"
                value={cookedAt}
                onChange={(e) => {
                  setCookedAt(e.target.value);
                  setSafeUntil(
                    toLocalDateTimeInput(
                      computeDefaultSafeUntil(new Date(e.target.value).toISOString())
                    )
                  );
                }}
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
              />
            </div>

            <div>
              <label htmlFor="safe-until" className="block text-sm font-semibold mb-1.5">
                Safe to Eat Until (Default: Cooked + 4 hours)
              </label>
              <input
                id="safe-until"
                type="datetime-local"
                value={safeUntil}
                onChange={(e) => setSafeUntil(e.target.value)}
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#E6E3DC] dark:border-gray-700 p-3.5">
              <span className="text-sm font-semibold">Packaging / Containers Available?</span>
              <div className="flex gap-2">
                {[true, false].map((val) => (
                  <button
                    key={String(val)}
                    type="button"
                    onClick={() => setPackagingAvailable(val)}
                    className={`min-h-[44px] px-4 rounded-xl text-sm font-bold cursor-pointer ${
                      packagingAvailable === val
                        ? "bg-[#2D5A3D] text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-[#5F6560]"
                    }`}
                  >
                    {val ? "Yes" : "No"}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-[#2D5A3D]/30 bg-[#EDF3EE]/40 dark:bg-emerald-950/30 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={freshnessConfirmed}
                onChange={(e) => setFreshnessConfirmed(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#2D5A3D]"
              />
              <span className="text-sm font-medium">
                I confirm this food is freshly cooked, hygienically covered, and untouched by guests.
              </span>
            </label>
          </>
        )}

        {step === 3 && (
          <div className="space-y-3 text-sm">
            <h2 className="text-lg font-bold">Review & Submit</h2>
            <p>
              <strong>Event:</strong> {eventName} ({eventType})
            </p>
            <p>
              <strong>Pickup:</strong> {address}, {area}
            </p>
            <p>
              <strong>Food:</strong>{" "}
              {items.map((i) => `${i.name} (${i.quantity} ${i.unit}, ${i.diet})`).join(" • ")}
            </p>
            <p>
              <strong>Approx. Meals:</strong> ~{approxMeals} meals ({approxKg} kg)
            </p>
            <p>
              <strong>Safe Until:</strong> {new Date(safeUntil).toLocaleString()}
            </p>
            <p>
              <strong>Packaging:</strong> {packagingAvailable ? "Available" : "Containers needed"}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E6E3DC] dark:border-gray-800">
          {step > 0 ? (
            <Button type="button" variant="secondary" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button type="button" variant="primary" onClick={handleNext}>
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="button" variant="primary" loading={submitting} onClick={handleSubmit}>
              <CheckCircle2 className="h-4 w-4" />
              Post Donation Now
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

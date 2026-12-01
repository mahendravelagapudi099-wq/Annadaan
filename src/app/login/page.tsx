"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Phone, ShieldCheck, KeyRound, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { HYDERABAD_AREAS, HYDERABAD_CENTER } from "@/lib/geo";
import type { UserRole } from "@/types/annadaan";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MapView } from "@/components/MapView";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = (searchParams.get("role") as UserRole | null) ?? "donor";

  const {
    currentUser,
    locale,
    loginDemo,
    loginWithPhoneOtp,
    verifyPhoneOtp,
    completeOnboarding,
  } = useApp();
  const t = getTranslations(locale);

  const [step, setStep] = useState<"phone" | "otp" | "onboarding">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Onboarding state
  const [role, setRole] = useState<UserRole>(
    ["donor", "receiver", "volunteer"].includes(initialRole) ? initialRole : "donor"
  );
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [area, setArea] = useState("Madhapur");
  const [address, setAddress] = useState("");
  const [fssaiOrRegNumber, setFssaiOrRegNumber] = useState("");
  const [pin, setPin] = useState(HYDERABAD_AREAS.Madhapur ?? HYDERABAD_CENTER);

  useEffect(() => {
    if (!currentUser) return;
    const dest =
      currentUser.role === "donor"
        ? "/donor"
        : currentUser.role === "receiver"
        ? "/receiver"
        : currentUser.role === "volunteer"
        ? "/volunteer"
        : "/admin";
    router.replace(dest);
  }, [currentUser, router]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setTimeout(() => setResendTimer((v) => v - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = phone.replace(/[^\d]/g, "");
    if (cleaned.length !== 10) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setSubmitting(true);
    const res = await loginWithPhoneOtp(cleaned);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Could not send OTP.");
      return;
    }
    setStep("otp");
    setResendTimer(30);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the 6-digit OTP (in Demo mode, enter any 6 digits e.g. 123456).");
      return;
    }
    setSubmitting(true);
    const res = await verifyPhoneOtp(phone.replace(/[^\d]/g, ""), otp);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Invalid OTP.");
      return;
    }
    if (res.needsOnboarding) {
      setStep("onboarding");
    }
  };

  const handleOnboardingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !address.trim()) {
      setError("Please fill in your name and address.");
      return;
    }
    setSubmitting(true);
    await completeOnboarding({
      phone: `+91${phone.replace(/[^\d]/g, "")}`,
      name: name.trim(),
      organizationName: organizationName.trim() || name.trim(),
      role,
      fssaiOrRegNumber: fssaiOrRegNumber.trim() || undefined,
      address: address.trim(),
      area,
      lat: pin.lat,
      lng: pin.lng,
      language: locale,
      notificationRadiusKm: 10,
      isAvailable: true,
    });
    setSubmitting(false);
  };

  const showDemoAuth = process.env.NEXT_PUBLIC_ENABLE_DEMO_AUTH !== "false";

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      <Card>
        <div className="flex items-center gap-3 mb-5">
          <div className="h-11 w-11 rounded-xl bg-[#EDF3EE] dark:bg-emerald-950 text-[#2D5A3D] flex items-center justify-center">
            {step === "otp" ? <KeyRound className="h-5 w-5" /> : <Phone className="h-5 w-5" />}
          </div>
          <div>
            <h1 className="text-xl font-bold">{t.loginTitle}</h1>
            <p className="text-xs text-[#5F6560] dark:text-gray-400">
              {step === "onboarding"
                ? "Complete your Hyderabad profile"
                : "OTP verified • Zero spam"}
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-sm text-[#991B1B] dark:text-red-300"
          >
            {error}
          </div>
        )}

        {step === "phone" && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label htmlFor="phone-input" className="block text-sm font-semibold mb-1.5">
                {t.phoneLabel}
              </label>
              <div className="flex items-center rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px]">
                <span className="text-sm font-semibold text-[#5F6560] pr-2 border-r border-[#E6E3DC] dark:border-gray-700">
                  +91
                </span>
                <input
                  id="phone-input"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="98480 11101"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
                  className="w-full bg-transparent px-3 py-2 text-base focus:outline-none"
                  required
                />
              </div>
            </div>
            <Button type="submit" fullWidth loading={submitting}>
              {t.sendOtp}
            </Button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label htmlFor="otp-input" className="block text-sm font-semibold mb-1.5">
                6-digit OTP sent to +91 {phone}
              </label>
              <input
                id="otp-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^\d]/g, ""))}
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-center text-xl tracking-[0.4em] font-bold min-h-[48px] focus:outline-none focus:ring-2 focus:ring-[#2D5A3D]"
                required
              />
            </div>
            <Button type="submit" fullWidth loading={submitting}>
              {t.verifyOtp}
            </Button>
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setStep("phone")}
                className="text-[#5F6560] hover:underline cursor-pointer min-h-[44px]"
              >
                Change number
              </button>
              {resendTimer > 0 ? (
                <span className="text-[#5F6560]">
                  {t.resendIn} {resendTimer}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setResendTimer(30)}
                  className="font-semibold text-[#2D5A3D] hover:underline cursor-pointer min-h-[44px]"
                >
                  {t.resendOtp}
                </button>
              )}
            </div>
          </form>
        )}

        {step === "onboarding" && (
          <form onSubmit={handleOnboardingSubmit} className="space-y-4">
            <div>
              <span className="block text-sm font-semibold mb-2">Choose your role</span>
              <div className="grid grid-cols-3 gap-2">
                {(["donor", "receiver", "volunteer"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`min-h-[48px] rounded-xl border text-xs font-bold capitalize cursor-pointer transition-colors ${
                      role === r
                        ? "bg-[#2D5A3D] text-white border-[#2D5A3D]"
                        : "bg-white dark:bg-gray-950 border-[#E6E3DC] dark:border-gray-700 text-[#1C1F1D] dark:text-gray-200"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="onb-name" className="block text-sm font-semibold mb-1">
                Full Name
              </label>
              <input
                id="onb-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Goud"
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
                required
              />
            </div>

            <div>
              <label htmlFor="onb-org" className="block text-sm font-semibold mb-1">
                {role === "receiver"
                  ? "NGO / Shelter / Orphanage Name"
                  : role === "donor"
                  ? "Caterer / Hall / Restaurant Name"
                  : "Group or Rider Name (Optional)"}
              </label>
              <input
                id="onb-org"
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                placeholder="e.g. Sri Sai Function Hall"
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
              />
            </div>

            {role === "receiver" && (
              <div>
                <label htmlFor="onb-fssai" className="block text-sm font-semibold mb-1">
                  FSSAI / NGO Registration Number (Optional)
                </label>
                <input
                  id="onb-fssai"
                  value={fssaiOrRegNumber}
                  onChange={(e) => setFssaiOrRegNumber(e.target.value)}
                  placeholder="e.g. TS-NGO-2024-XXXX"
                  className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="onb-area" className="block text-sm font-semibold mb-1">
                  Hyderabad Area
                </label>
                <select
                  id="onb-area"
                  value={area}
                  onChange={(e) => {
                    const nextArea = e.target.value;
                    setArea(nextArea);
                    if (HYDERABAD_AREAS[nextArea]) setPin(HYDERABAD_AREAS[nextArea]);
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
                <label htmlFor="onb-addr" className="block text-sm font-semibold mb-1">
                  Street Address
                </label>
                <input
                  id="onb-addr"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Plot / Road / Landmark"
                  className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
                  required
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#5F6560] mb-1.5">
                Tap or drag pin on map ({pin.lat}, {pin.lng})
              </span>
              <MapView center={pin} interactivePin onPinChange={setPin} heightClass="h-48" />
            </div>

            <Button type="submit" fullWidth>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Save Profile & Continue
            </Button>
          </form>
        )}
      </Card>

      {showDemoAuth && (
        <Card className="bg-[#EDF3EE]/50 dark:bg-emerald-950/20 border-[#2D5A3D]/20">
          <div className="flex items-center gap-2 text-xs font-bold text-[#2D5A3D] dark:text-emerald-400 mb-3">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Quick Demo Access (Seeded Hyderabad Accounts)</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={() => loginDemo("donor")}>
              Donor (Madhapur)
            </Button>
            <Button variant="secondary" onClick={() => loginDemo("receiver")}>
              Receiver NGO
            </Button>
            <Button variant="secondary" onClick={() => loginDemo("volunteer")}>
              Volunteer Rider
            </Button>
            <Button variant="secondary" onClick={() => loginDemo("admin")}>
              Admin Ops
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="max-w-lg mx-auto p-8 text-center">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}

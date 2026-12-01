"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Save } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { HYDERABAD_AREAS } from "@/lib/geo";
import type { Locale } from "@/types/annadaan";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, updateProfile, logout, locale, setLocale } = useApp();
  const t = getTranslations(locale);

  const [name, setName] = useState(currentUser?.name ?? "");
  const [organizationName, setOrganizationName] = useState(currentUser?.organizationName ?? "");
  const [area, setArea] = useState(currentUser?.area ?? "Madhapur");
  const [address, setAddress] = useState(currentUser?.address ?? "");
  const [radiusKm, setRadiusKm] = useState(currentUser?.notificationRadiusKm ?? 10);
  const [isAvailable, setIsAvailable] = useState(currentUser?.isAvailable ?? true);

  if (!currentUser) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center space-y-4">
        <p className="font-bold">Not signed in</p>
        <Button onClick={() => router.push("/login")}>Go to Login</Button>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const coords = HYDERABAD_AREAS[area];
    updateProfile({
      name: name.trim(),
      organizationName: organizationName.trim(),
      area,
      address: address.trim(),
      ...(coords ? { lat: coords.lat, lng: coords.lng } : {}),
      notificationRadiusKm: radiusKm,
      isAvailable,
      language: locale,
    });
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
      <h1 className="text-2xl font-bold">{t.profileSettingsTitle}</h1>

      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center justify-between text-xs bg-[#E8F5E9] dark:bg-emerald-950/50 rounded-xl px-3.5 py-2.5">
            <span className="font-bold uppercase text-[#2E7D32] dark:text-emerald-300">
              Role: {currentUser.role}
            </span>
            <span className="font-semibold capitalize">
              Status: {currentUser.verificationStatus}
            </span>
          </div>

          <div>
            <label htmlFor="prof-name" className="block text-sm font-semibold mb-1">
              Name
            </label>
            <input
              id="prof-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
            />
          </div>

          <div>
            <label htmlFor="prof-org" className="block text-sm font-semibold mb-1">
              Organization
            </label>
            <input
              id="prof-org"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="prof-area" className="block text-sm font-semibold mb-1">
                Area
              </label>
              <select
                id="prof-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px]"
              >
                {Object.keys(HYDERABAD_AREAS).map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="prof-lang" className="block text-sm font-semibold mb-1">
                Language
              </label>
              <select
                id="prof-lang"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="w-full rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[48px]"
              >
                <option value="en">English</option>
                <option value="te">తెలుగు</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="prof-addr" className="block text-sm font-semibold mb-1">
              Address
            </label>
            <input
              id="prof-addr"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
            />
          </div>

          <div>
            <label htmlFor="prof-rad" className="block text-sm font-semibold mb-1">
              Notification Radius ({radiusKm} km)
            </label>
            <input
              id="prof-rad"
              type="range"
              min={2}
              max={25}
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              className="w-full accent-[#2E7D32]"
            />
          </div>

          {currentUser.role === "volunteer" && (
            <label className="flex items-center justify-between rounded-xl border border-[#E5E7EB] dark:border-gray-700 p-3.5 cursor-pointer">
              <span className="text-sm font-semibold">Available for Pickups</span>
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
                className="h-5 w-5 accent-[#2E7D32]"
              />
            </label>
          )}

          <Button type="submit" variant="primary" fullWidth>
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </form>
      </Card>

      <Button
        variant="danger"
        fullWidth
        onClick={() => {
          logout();
          router.push("/");
        }}
      >
        <LogOut className="h-4 w-4" />
        {t.logout}
      </Button>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { List, Map as MapIcon, Search } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { applyReadTimeExpiry } from "@/lib/donation-utils";
import { haversineKm } from "@/lib/geo";
import { DonationCard } from "@/components/DonationCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { DonationCardSkeleton } from "@/components/ui/Skeleton";
import { MapView } from "@/components/MapView";
import { PendingVerificationGate } from "@/components/PendingVerificationGate";

export default function ReceiverDashboardPage() {
  const { currentUser, donations, loading, error, refreshData, locale } = useApp();
  const t = getTranslations(locale);

  const [tab, setTab] = useState<"available" | "claimed">("available");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(25);
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non_veg">("all");
  const [minMeals, setMinMeals] = useState<number>(0);

  if (currentUser && currentUser.verificationStatus !== "verified") {
    return <PendingVerificationGate />;
  }

  const userLoc = currentUser
    ? { lat: currentUser.lat, lng: currentUser.lng }
    : { lat: 17.4126, lng: 78.4398 };

  const enriched = useMemo(() => {
    return donations
      .map((d) => applyReadTimeExpiry(d))
      .map((d) => ({
        donation: d,
        distanceKm: haversineKm(userLoc, { lat: d.lat, lng: d.lng }),
      }));
  }, [donations, userLoc]);

  const query = searchQuery.trim().toLowerCase();

  const available = enriched
    .filter(({ donation, distanceKm }) => {
      if (donation.status !== "posted") return false;
      if (distanceKm > maxDistanceKm) return false;
      if (donation.approxMeals < minMeals) return false;
      if (dietFilter === "veg" && donation.items.some((i) => i.diet === "non_veg")) return false;
      if (dietFilter === "non_veg" && !donation.items.some((i) => i.diet === "non_veg"))
        return false;
      if (query) {
        const hay = `${donation.eventName} ${donation.area} ${donation.donorOrgName} ${donation.items
          .map((i) => i.name)
          .join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const distDiff = a.distanceKm - b.distanceKm;
      if (Math.abs(distDiff) > 2) return distDiff;
      return (
        new Date(a.donation.safeUntil).getTime() - new Date(b.donation.safeUntil).getTime()
      );
    });

  const claimedByMe = enriched.filter(
    ({ donation }) => currentUser && donation.claimedById === currentUser.id
  );

  const activeList = tab === "available" ? available : claimedByMe;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{t.availableFood}</h1>
          <p className="text-sm text-[#5F6560] dark:text-[#9CA39D]">
            Sorted by nearest &amp; soonest-to-expire in Hyderabad
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] p-1">
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`min-h-[40px] px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
              viewMode === "list" ? "bg-[#2D5A3D] text-white" : "text-[#5F6560]"
            }`}
          >
            <List className="h-4 w-4" />
            List
          </button>
          <button
            type="button"
            onClick={() => setViewMode("map")}
            className={`min-h-[40px] px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
              viewMode === "map" ? "bg-[#2D5A3D] text-white" : "text-[#5F6560]"
            }`}
          >
            <MapIcon className="h-4 w-4" />
            Map
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E6E3DC] dark:border-[#2A2D2A] pb-2">
        <button
          type="button"
          onClick={() => setTab("available")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "available" ? "bg-[#2D5A3D] text-white" : "text-[#5F6560]"
          }`}
        >
          {t.availableFood} ({available.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("claimed")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "claimed" ? "bg-[#2D5A3D] text-white" : "text-[#5F6560]"
          }`}
        >
          {t.claimedByMe} ({claimedByMe.length})
        </button>
      </div>

      {/* Search & Filters */}
      {tab === "available" && (
        <div className="space-y-2.5">
          <div className="relative">
            <Search
              className="h-4 w-4 text-[#5F6560] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search available donations"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] pl-10 pr-4 min-h-[48px] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A3D]"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <select
              aria-label="Filter by max distance"
              value={maxDistanceKm}
              onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
              className="rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] px-3 min-h-[44px] text-xs font-semibold"
            >
              <option value={5}>Within 5 km</option>
              <option value={10}>Within 10 km</option>
              <option value={25}>Within 25 km</option>
              <option value={100}>All Hyderabad</option>
            </select>

            <select
              aria-label="Filter by diet"
              value={dietFilter}
              onChange={(e) => setDietFilter(e.target.value as "all" | "veg" | "non_veg")}
              className="rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] px-3 min-h-[44px] text-xs font-semibold"
            >
              <option value="all">All Food</option>
              <option value="veg">Pure Veg</option>
              <option value="non_veg">Has Non-Veg</option>
            </select>

            <select
              aria-label="Filter by minimum meals"
              value={minMeals}
              onChange={(e) => setMinMeals(Number(e.target.value))}
              className="rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] px-3 min-h-[44px] text-xs font-semibold"
            >
              <option value={0}>Any quantity</option>
              <option value={25}>25+ meals</option>
              <option value={50}>50+ meals</option>
              <option value={100}>100+ meals</option>
            </select>
          </div>
        </div>
      )}

      <h2 className="sr-only">
        {tab === "available" ? t.availableFood : t.claimedByMe}
      </h2>
      {error && <ErrorBanner message={error} retryLabel={t.retry} onRetry={refreshData} />}

      {loading ? (
        <div className="space-y-3">
          <DonationCardSkeleton />
          <DonationCardSkeleton />
        </div>
      ) : viewMode === "map" ? (
        <MapView
          center={userLoc}
          markers={activeList.map(({ donation }) => ({
            id: donation.id,
            lat: donation.lat,
            lng: donation.lng,
            title: donation.eventName,
            subtitle: `~${donation.approxMeals} meals • ${donation.area}`,
          }))}
          heightClass="h-[420px]"
        />
      ) : activeList.length === 0 ? (
        <EmptyState
          title="No donations match your filters"
          description="Try increasing your distance radius or check back shortly — new donations appear live."
        />
      ) : (
        <div className="space-y-3">
          {activeList.map(({ donation, distanceKm }) => (
            <DonationCard key={donation.id} donation={donation} distanceKm={distanceKm} />
          ))}
        </div>
      )}
    </div>
  );
}

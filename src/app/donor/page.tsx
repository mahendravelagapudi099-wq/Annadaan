"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlusCircle, Utensils, Users, RefreshCw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DonationCard } from "@/components/DonationCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { DonationCardSkeleton } from "@/components/ui/Skeleton";

export default function DonorDashboardPage() {
  const { currentUser, donations, loading, error, refreshData, locale } = useApp();
  const t = getTranslations(locale);
  const [tab, setTab] = useState<"active" | "past">("active");

  if (!currentUser) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <EmptyState
          title="Sign in as a Donor"
          description="Log in to post surplus food from your event, hall, or restaurant."
          actionLabel="Go to Login"
          onAction={() => (window.location.href = "/login?role=donor")}
        />
      </div>
    );
  }

  const myDonations = donations.filter((d) => d.donorId === currentUser.id);
  const activeStatuses = ["posted", "claimed", "volunteer_assigned", "picked_up", "delivered"];
  const activeDonations = myDonations.filter((d) => activeStatuses.includes(d.status));
  const pastDonations = myDonations.filter((d) => !activeStatuses.includes(d.status));
  const visible = tab === "active" ? activeDonations : pastDonations;

  const totalMealsShared = myDonations
    .filter((d) => d.status === "completed")
    .reduce((sum, d) => sum + (d.peopleFed ?? d.approxMeals), 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{currentUser.organizationName || currentUser.name}</h1>
          <p className="text-sm text-[#5F6560] dark:text-gray-400">
            Donor Dashboard • {currentUser.area}
          </p>
        </div>
        <Link href="/donor/post" className="w-full sm:w-auto">
          <Button variant="primary" size="lg" fullWidth>
            <PlusCircle className="h-5 w-5" aria-hidden="true" />
            {t.postSurplusFood}
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-[#EDF3EE] dark:bg-emerald-950 text-[#2D5A3D] flex items-center justify-center shrink-0">
            <Utensils className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-bold tabular-nums">{myDonations.length}</p>
            <p className="text-xs text-[#5F6560] dark:text-gray-400">Total Donations</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-[#FBF4EB] dark:bg-amber-950 text-[#8A4F14] flex items-center justify-center shrink-0">
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-bold tabular-nums">{totalMealsShared}</p>
            <p className="text-xs text-[#5F6560] dark:text-gray-400">Meals Shared</p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E6E3DC] dark:border-gray-800 pb-2">
        <button
          type="button"
          onClick={() => setTab("active")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "active"
              ? "bg-[#2D5A3D] text-white"
              : "text-[#5F6560] hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          {t.activeTab} ({activeDonations.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("past")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "past"
              ? "bg-[#2D5A3D] text-white"
              : "text-[#5F6560] hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          {t.pastTab} ({pastDonations.length})
        </button>
      </div>

      {/* Error State */}
      {error && (
        <Card className="text-center space-y-3 border-red-200">
          <p className="text-sm text-[#991B1B]">{error}</p>
          <Button variant="secondary" onClick={refreshData}>
            <RefreshCw className="h-4 w-4" />
            {t.retry}
          </Button>
        </Card>
      )}

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          <DonationCardSkeleton />
          <DonationCardSkeleton />
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          title={tab === "active" ? "No active donations" : "No past donations yet"}
          description={
            tab === "active"
              ? "Have leftover food from an event or kitchen? Post it in under 2 minutes."
              : "Completed, expired, or cancelled donations will appear here."
          }
          actionLabel={tab === "active" ? t.postSurplusFood : undefined}
          onAction={tab === "active" ? () => (window.location.href = "/donor/post") : undefined}
        />
      ) : (
        <div className="space-y-3">
          {visible.map((donation) => (
            <DonationCard key={donation.id} donation={donation} />
          ))}
        </div>
      )}
    </div>
  );
}

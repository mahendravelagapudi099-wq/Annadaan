"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Check, X, AlertTriangle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { applyReadTimeExpiry } from "@/lib/donation-utils";
import type { DonationStatus } from "@/types/annadaan";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorBanner } from "@/components/ui/ErrorBanner";

export default function AdminPanelPage() {
  const { currentUser, profiles, donations, error, refreshData, verifyProfile, locale } = useApp();
  const t = getTranslations(locale);

  const [statusFilter, setStatusFilter] = useState<DonationStatus | "all">("all");
  const [rejectTargetId, setRejectTargetId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <EmptyState
          title="Admin Access Required"
          description="Only Annadaan administrators can review verifications and monitor all donations."
        />
      </div>
    );
  }

  const pendingProfiles = profiles.filter(
    (p) => (p.role === "receiver" || p.role === "volunteer") && p.verificationStatus === "pending"
  );

  const normalizedDonations = donations.map((d) => applyReadTimeExpiry(d));
  const filteredDonations =
    statusFilter === "all"
      ? normalizedDonations
      : normalizedDonations.filter((d) => d.status === statusFilter);
  const expiredCount = normalizedDonations.filter((d) => d.status === "expired").length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-6 w-6 text-[#2D5A3D]" />
        <h1 className="text-2xl font-bold">{t.adminPanelTitle}</h1>
      </div>

      {error && <ErrorBanner message={error} retryLabel={t.retry} onRetry={refreshData} />}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card padding="sm">
          <p className="text-xs text-[#5F6560]">Pending Approvals</p>
          <p className="text-2xl font-bold tabular-nums text-[#8A4F14]">{pendingProfiles.length}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-[#5F6560]">Total Donations</p>
          <p className="text-2xl font-bold tabular-nums">{normalizedDonations.length}</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-[#5F6560]">Completed</p>
          <p className="text-2xl font-bold tabular-nums text-[#2D5A3D]">
            {normalizedDonations.filter((d) => d.status === "completed").length}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-[#5F6560]">Expired Flag</p>
          <p className="text-2xl font-bold tabular-nums text-[#991B1B] flex items-center gap-1.5">
            {expiredCount}
            {expiredCount > 0 && <AlertTriangle className="h-4 w-4" />}
          </p>
        </Card>
      </div>

      {/* Verification Queue */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold">Verification Queue</h2>
        {pendingProfiles.length === 0 ? (
          <p className="text-sm text-[#5F6560]">All pending organizations and volunteers reviewed.</p>
        ) : (
          <div className="space-y-3">
            {pendingProfiles.map((p) => (
              <div
                key={p.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#E6E3DC] dark:border-gray-700 p-4"
              >
                <div>
                  <p className="font-bold">
                    {p.organizationName || p.name}{" "}
                    <span className="text-xs uppercase px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 ml-1">
                      {p.role}
                    </span>
                  </p>
                  <p className="text-xs text-[#5F6560]">
                    {p.name} • {p.area} • {p.phone}
                    {p.fssaiOrRegNumber ? ` • Reg: ${p.fssaiOrRegNumber}` : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    onClick={() => verifyProfile(p.id, "verified")}
                  >
                    <Check className="h-4 w-4" />
                    Approve
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      setRejectTargetId(p.id);
                      setRejectReason("");
                    }}
                  >
                    <X className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* All Donations Table */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">All Donations</h2>
          <select
            aria-label="Filter donations by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as DonationStatus | "all")}
            className="rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3 min-h-[44px] text-xs font-semibold"
          >
            <option value="all">All Statuses</option>
            <option value="posted">Posted</option>
            <option value="claimed">Claimed</option>
            <option value="volunteer_assigned">Volunteer Assigned</option>
            <option value="picked_up">Picked Up</option>
            <option value="delivered">Delivered</option>
            <option value="completed">Completed</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E3DC] dark:border-gray-800 text-xs text-[#5F6560]">
                <th className="py-2 pr-3">Event</th>
                <th className="py-2 pr-3">Donor</th>
                <th className="py-2 pr-3">Area</th>
                <th className="py-2 pr-3">Meals</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredDonations.map((d) => (
                <tr
                  key={d.id}
                  className="border-b border-[#E6E3DC]/60 dark:border-gray-800/60 last:border-0"
                >
                  <td className="py-3 pr-3 font-semibold">
                    <Link href={`/donations/${d.id}`} className="hover:text-[#2D5A3D]">
                      {d.eventName}
                    </Link>
                  </td>
                  <td className="py-3 pr-3 text-[#5F6560]">{d.donorOrgName}</td>
                  <td className="py-3 pr-3">{d.area}</td>
                  <td className="py-3 pr-3">{d.approxMeals}</td>
                  <td className="py-3">
                    <StatusBadge status={d.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={Boolean(rejectTargetId)}
        onClose={() => setRejectTargetId(null)}
        title="Reject Verification"
      >
        <div className="space-y-4">
          <label htmlFor="reject-reason" className="block text-sm font-semibold">
            Reason for rejection
          </label>
          <input
            id="reject-reason"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="e.g. Invalid NGO registration number"
            className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setRejectTargetId(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (rejectTargetId) {
                  verifyProfile(rejectTargetId, "rejected", rejectReason.trim() || undefined);
                  setRejectTargetId(null);
                }
              }}
            >
              Confirm Reject
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

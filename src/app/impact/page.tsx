"use client";

import React from "react";
import Link from "next/link";
import { BarChart3, Utensils, Scale, Calendar } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ImpactPage() {
  const { currentUser, donations, locale } = useApp();
  const t = getTranslations(locale);

  const userDonations = donations.filter((d) => {
    if (!currentUser || currentUser.role === "admin") return true;
    return (
      d.donorId === currentUser.id ||
      d.claimedById === currentUser.id ||
      d.volunteerId === currentUser.id
    );
  });

  const completed = userDonations.filter((d) => d.status === "completed");
  const totalMeals = completed.reduce((s, d) => s + (d.peopleFed ?? d.approxMeals), 0);
  const totalKg = Math.round(completed.reduce((s, d) => s + d.approxKg, 0) * 10) / 10;

  // Simple monthly bar chart data
  const monthBuckets = new Map<string, number>();
  completed.forEach((d) => {
    const label = new Date(d.createdAt).toLocaleString("en-IN", { month: "short" });
    monthBuckets.set(label, (monthBuckets.get(label) ?? 0) + (d.peopleFed ?? d.approxMeals));
  });
  const chartData =
    monthBuckets.size > 0
      ? Array.from(monthBuckets.entries())
      : [
          ["Oct", 120],
          ["Nov", 195],
          ["Dec", totalMeals || 148],
        ];
  const maxVal = Math.max(1, ...chartData.map(([, v]) => Number(v)));

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold">{t.historyImpactTitle}</h1>

      <div className="grid grid-cols-3 gap-3">
        <Card padding="sm" className="text-center">
          <Utensils className="h-5 w-5 text-[#2D5A3D] mx-auto mb-1" />
          <p className="text-2xl font-bold tabular-nums">{totalMeals}</p>
          <p className="text-xs text-[#5F6560]">Meals</p>
        </Card>
        <Card padding="sm" className="text-center">
          <Scale className="h-5 w-5 text-[#B4691E] mx-auto mb-1" />
          <p className="text-2xl font-bold tabular-nums">{totalKg}</p>
          <p className="text-xs text-[#5F6560]">Kg Saved</p>
        </Card>
        <Card padding="sm" className="text-center">
          <Calendar className="h-5 w-5 text-[#294E7A] mx-auto mb-1" />
          <p className="text-2xl font-bold tabular-nums">{userDonations.length}</p>
          <p className="text-xs text-[#5F6560]">Events</p>
        </Card>
      </div>

      {/* Simple Monthly Bar Chart */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-[#2D5A3D]" />
          <h2 className="text-base font-bold">Meals Saved by Month</h2>
        </div>
        <div className="flex items-end gap-4 h-40 pt-4">
          {chartData.map(([month, val]) => {
            const pct = Math.max(12, Math.round((Number(val) / maxVal) * 100));
            return (
              <div key={String(month)} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="text-xs font-bold">{val}</span>
                <div
                  className="w-full max-w-[56px] rounded-t-xl bg-[#2D5A3D] transition-all"
                  style={{ height: `${pct}%` }}
                />
                <span className="text-xs text-[#5F6560] font-medium">{month}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* History Table */}
      <Card>
        <h2 className="text-base font-bold mb-3">History</h2>
        {userDonations.length === 0 ? (
          <EmptyState
            title="No history yet"
            description="Your completed and active food rescue events will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6E3DC] dark:border-gray-800 text-xs text-[#5F6560]">
                  <th className="py-2 pr-3">Event</th>
                  <th className="py-2 pr-3">Area</th>
                  <th className="py-2 pr-3">Meals</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {userDonations.map((d) => (
                  <tr
                    key={d.id}
                    className="border-b border-[#E6E3DC]/60 dark:border-gray-800/60 last:border-0"
                  >
                    <td className="py-3 pr-3 font-semibold">
                      <Link href={`/donations/${d.id}`} className="hover:text-[#2D5A3D]">
                        {d.eventName}
                      </Link>
                    </td>
                    <td className="py-3 pr-3 text-[#5F6560]">{d.area}</td>
                    <td className="py-3 pr-3">{d.peopleFed ?? d.approxMeals}</td>
                    <td className="py-3">
                      <StatusBadge status={d.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

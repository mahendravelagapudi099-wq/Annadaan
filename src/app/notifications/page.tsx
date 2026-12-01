"use client";

import React from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { DonationCardSkeleton } from "@/components/ui/Skeleton";

export default function NotificationsPage() {
  const { currentUser, notifications, loading, error, refreshData, markAllNotificationsRead, locale } = useApp();
  const t = getTranslations(locale);

  const visible = notifications.filter(
    (n) => !currentUser || n.userId === currentUser.id
  );
  const unread = visible.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{t.notificationsTitle}</h1>
          <p className="text-xs text-[#5F6560] dark:text-[#9CA39D] tabular-nums">{unread} unread</p>
        </div>
        {unread > 0 && (
          <Button variant="secondary" onClick={markAllNotificationsRead}>
            <CheckCheck className="h-4 w-4" />
            {t.markAllRead}
          </Button>
        )}
      </div>

      <h2 className="sr-only">{t.notificationsTitle} list</h2>
      {error && <ErrorBanner message={error} retryLabel={t.retry} onRetry={refreshData} />}

      {loading ? (
        <div className="space-y-2.5">
          <DonationCardSkeleton />
          <DonationCardSkeleton />
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          title="No notifications yet"
          description="You will see alerts for new donations, claims, pickups, and expiry warnings here."
          icon={<Bell className="h-7 w-7" />}
        />
      ) : (
        <div className="space-y-2.5">
          {visible.map((n) => {
            const content = (
              <Card
                padding="sm"
                className={`transition-colors ${
                  !n.isRead ? "bg-[#EDF3EE]/60 dark:bg-[#1C2A21]/60 border-[#2D5A3D]/25" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">{n.title}</p>
                    <p className="text-xs text-[#5F6560] dark:text-[#9CA39D] mt-0.5">{n.body}</p>
                  </div>
                  {!n.isRead && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#2D5A3D] dark:bg-[#86B896] shrink-0 mt-1.5"
                      aria-label="Unread"
                    />
                  )}
                </div>
                <p className="text-[11px] text-[#5F6560] dark:text-[#9CA39D] mt-2 tabular-nums">
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </Card>
            );

            return n.donationId ? (
              <Link key={n.id} href={`/donations/${n.donationId}`} className="block">
                {content}
              </Link>
            ) : (
              <div key={n.id}>{content}</div>
            );
          })}
        </div>
      )}
    </div>
  );
}

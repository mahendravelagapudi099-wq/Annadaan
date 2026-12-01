"use client";

import React from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotificationsPage() {
  const { currentUser, notifications, markAllNotificationsRead, locale } = useApp();
  const t = getTranslations(locale);

  const visible = notifications.filter(
    (n) => !currentUser || n.userId === currentUser.id
  );
  const unread = visible.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{t.notificationsTitle}</h1>
          <p className="text-xs text-[#6B7280]">{unread} unread</p>
        </div>
        {unread > 0 && (
          <Button variant="secondary" onClick={markAllNotificationsRead}>
            <CheckCheck className="h-4 w-4" />
            {t.markAllRead}
          </Button>
        )}
      </div>

      {visible.length === 0 ? (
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
                  !n.isRead ? "border-l-4 border-l-[#2E7D32] bg-[#E8F5E9]/30 dark:bg-emerald-950/20" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold">{n.title}</p>
                    <p className="text-xs text-[#6B7280] dark:text-gray-300 mt-0.5">{n.body}</p>
                  </div>
                  {!n.isRead && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2E7D32] shrink-0 mt-1.5" />
                  )}
                </div>
                <p className="text-[11px] text-[#6B7280] mt-2">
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

"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  PlusCircle,
  Bell,
  BarChart3,
  User,
  Truck,
  ShieldCheck,
  Utensils,
  Moon,
  Sun,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getTranslations } from "@/lib/i18n";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { currentUser, locale, setLocale, notifications, darkMode, toggleDarkMode } = useApp();
  const t = getTranslations(locale);

  const unreadCount = notifications.filter(
    (n) => !n.isRead && (!currentUser || n.userId === currentUser.id)
  ).length;

  const isPublicLanding = pathname === "/";

  const roleHome =
    currentUser?.role === "donor"
      ? "/donor"
      : currentUser?.role === "receiver"
      ? "/receiver"
      : currentUser?.role === "volunteer"
      ? "/volunteer"
      : currentUser?.role === "admin"
      ? "/admin"
      : "/";

  const navItems =
    currentUser?.role === "donor"
      ? [
          { href: "/donor", label: "Dashboard", icon: Home },
          { href: "/donor/post", label: "Post Food", icon: PlusCircle },
          { href: "/notifications", label: "Alerts", icon: Bell, badge: unreadCount },
          { href: "/impact", label: "Impact", icon: BarChart3 },
          { href: "/profile", label: "Profile", icon: User },
        ]
      : currentUser?.role === "receiver"
      ? [
          { href: "/receiver", label: "Available", icon: Utensils },
          { href: "/notifications", label: "Alerts", icon: Bell, badge: unreadCount },
          { href: "/impact", label: "Impact", icon: BarChart3 },
          { href: "/profile", label: "Profile", icon: User },
        ]
      : currentUser?.role === "volunteer"
      ? [
          { href: "/volunteer", label: "Pickups", icon: Truck },
          { href: "/notifications", label: "Alerts", icon: Bell, badge: unreadCount },
          { href: "/impact", label: "Impact", icon: BarChart3 },
          { href: "/profile", label: "Profile", icon: User },
        ]
      : currentUser?.role === "admin"
      ? [
          { href: "/admin", label: "Admin", icon: ShieldCheck },
          { href: "/notifications", label: "Alerts", icon: Bell, badge: unreadCount },
          { href: "/impact", label: "Impact", icon: BarChart3 },
          { href: "/profile", label: "Profile", icon: User },
        ]
      : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] dark:bg-[#111211] text-[#1C1F1D] dark:text-[#F3F4F1]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 dark:bg-[#111211]/95 border-b border-[#E6E3DC] dark:border-[#2A2D2A]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <Link href={currentUser ? roleHome : "/"} className="flex items-center gap-2.5">
            <img
              src="/images/annadaan-logo.png"
              alt="Annadaan logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white shrink-0"
            />
            <div>
              <span className="font-semibold text-base text-[#1C1F1D] dark:text-[#F3F4F1] block leading-none">
                {t.appName}
              </span>
              <span className="text-[11px] text-[#5F6560] dark:text-[#9CA39D]">
                Hyderabad
              </span>
            </div>
          </Link>

          {/* Desktop Top Nav */}
          {currentUser && !isPublicLanding && (
            <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#EDF3EE] text-[#1F422B] dark:bg-[#1C2A21] dark:text-[#CBE0D0]"
                        : "text-[#5F6560] hover:bg-[#1C1F1D]/5 dark:text-[#9CA39D] dark:hover:bg-white/5"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.badge ? (
                      <span className="ml-1 px-1.5 py-0.5 text-[10px] rounded-full bg-[#B91C1C] text-white font-semibold tabular-nums">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} onChange={setLocale} />
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] text-[#1C1F1D] dark:text-[#F3F4F1] hover:bg-[#F3F2EE] dark:hover:bg-[#232523] cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4 text-[#D99B52]" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${currentUser && navItems.length > 0 ? "pb-20 md:pb-8" : ""}`}>
        {children}
      </main>

      {/* Mobile BottomNav */}
      {currentUser && navItems.length > 0 && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-[#191B19] border-t border-[#E6E3DC] dark:border-[#2A2D2A] px-2 py-1 flex items-center justify-around"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-col items-center justify-center min-h-[48px] min-w-[56px] px-2 py-1 rounded-xl text-[11px] font-medium ${
                  active
                    ? "text-[#2D5A3D] dark:text-[#86B896]"
                    : "text-[#5F6560] dark:text-[#9CA39D]"
                }`}
              >
                <Icon className="h-5 w-5 mb-0.5" aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="absolute top-1 right-2 h-4 min-w-[16px] px-1 rounded-full bg-[#B91C1C] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}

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
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] dark:bg-gray-950 text-[#1F2937] dark:text-gray-100">
      {/* Desktop & Mobile Header */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-[#E5E7EB] dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <Link href={currentUser ? roleHome : "/"} className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center font-bold text-lg shadow-sm">
              अ
            </span>
            <div>
              <span className="font-bold text-lg text-[#2E7D32] dark:text-emerald-400 block leading-none">
                {t.appName}
              </span>
              <span className="text-[11px] text-[#6B7280] dark:text-gray-400">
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
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#E8F5E9] text-[#2E7D32] dark:bg-emerald-950 dark:text-emerald-300"
                        : "text-[#6B7280] hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.badge ? (
                      <span className="ml-1 px-1.5 py-0.5 text-[10px] rounded-full bg-[#DC2626] text-white font-bold">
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
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-900 text-[#1F2937] dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4 text-[#F59E0B]" /> : <Moon className="h-4 w-4" />}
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
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-gray-900 border-t border-[#E5E7EB] dark:border-gray-800 px-2 py-1 flex items-center justify-around"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-col items-center justify-center min-h-[48px] min-w-[56px] px-2 py-1 rounded-xl text-[11px] font-semibold ${
                  active
                    ? "text-[#2E7D32] dark:text-emerald-400"
                    : "text-[#6B7280] dark:text-gray-400"
                }`}
              >
                <Icon className="h-5 w-5 mb-0.5" aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="absolute top-1 right-2 h-4 min-w-[16px] px-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center">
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

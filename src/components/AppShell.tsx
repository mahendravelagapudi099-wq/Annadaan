"use client";

import React, { useEffect, useState } from "react";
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
  Menu,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getTranslations } from "@/lib/i18n";

const LANDING_SECTION_IDS = ["how-it-works", "where-we-serve", "food-safety", "join-us"] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { currentUser, locale, setLocale, notifications, darkMode, toggleDarkMode } = useApp();
  const t = getTranslations(locale);

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(
    (n) => !n.isRead && (!currentUser || n.userId === currentUser.id)
  ).length;

  const isPublicLanding = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isPublicLanding) {
      setActiveSection("");
      return;
    }

    const elements = LANDING_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isPublicLanding, pathname]);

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

  const landingNavLinks = [
    { href: "#how-it-works", id: "how-it-works", label: t.navHowItWorks },
    { href: "#where-we-serve", id: "where-we-serve", label: t.navWhereWeServe },
    { href: "#food-safety", id: "food-safety", label: t.navFoodSafety },
    { href: "#join-us", id: "join-us", label: t.navJoin },
  ];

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
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F5F2EA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[12px] focus:bg-[#1B5E20] focus:text-white focus:ring-2 focus:ring-[#F59E0B] focus:outline-none text-sm font-medium"
      >
        {t.skipToContent}
      </a>

      {/* Frosted Sticky Header — solid/translucent backdrop blur + 1px border */}
      <header
        className={`sticky top-0 z-40 border-b border-[#E5E7EB] dark:border-[#2C3F34] bg-[#FFF8EE]/88 dark:bg-[#14201A]/88 backdrop-blur-md transition-[height,box-shadow,background-color] duration-200 ${
          scrolled
            ? "h-16 shadow-[0_6px_24px_-12px_rgba(31,41,55,0.14)] dark:shadow-[0_6px_24px_-12px_rgba(0,0,0,0.45)]"
            : "h-[76px]"
        }`}
      >
        <div
          className={`${
            isPublicLanding ? "max-w-[1280px]" : "max-w-5xl"
          } mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3`}
        >
          <Link
            href={currentUser ? roleHome : "/"}
            className="flex items-center gap-2.5 shrink-0 rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <img
              src="/images/logo-circle-transparent.webp"
              alt="Annadaan logo"
              width={40}
              height={40}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-contain shrink-0"
            />
            <div className="min-w-0">
              <span className="font-semibold text-base text-[#1F2937] dark:text-[#F5F2EA] block leading-none font-[family-name:var(--font-heading)]">
                {t.appName}
              </span>
              <span className="text-[11px] font-medium text-[#6B7280] dark:text-[#B6C4BC] block mt-0.5">
                {t.cityName}
              </span>
            </div>
          </Link>

          {/* Public Landing Desktop Nav with scroll-spy underline */}
          {isPublicLanding && (
            <nav
              aria-label="Landing sections"
              className="hidden lg:flex items-center gap-5 xl:gap-7"
            >
              {landingNavLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-md ${
                      isActive
                        ? "text-[#1B5E20] dark:text-[#F5F2EA]"
                        : "text-[#6B7280] hover:text-[#1F2937] dark:text-[#B6C4BC] dark:hover:text-[#F5F2EA]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#F59E0B] transition-transform duration-200 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          )}

          {/* Authenticated Role Portal Nav */}
          {currentUser && !isPublicLanding && (
            <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      active
                        ? "bg-[#EBF3EC] text-[#1B5E20] dark:bg-[#1D2B23] dark:text-[#81C784]"
                        : "text-[#6B7280] hover:bg-[#1F2937]/5 dark:text-[#B6C4BC] dark:hover:bg-white/5"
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

          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher locale={locale} onChange={setLocale} />
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[12px] border border-[#E5E7EB] dark:border-[#2C3F34] bg-white dark:bg-[#1D2B23] text-[#1F2937] dark:text-[#F5F2EA] hover:bg-[#F4EDE2] dark:hover:bg-[#233329] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer"
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#1B5E20]" aria-hidden="true" />
              )}
            </button>

            {isPublicLanding && (
              <>
                <Link
                  href="/login"
                  className="hidden sm:inline-flex items-center justify-center min-h-[44px] lg:min-h-[48px] px-4 lg:px-5 rounded-[12px] bg-[#1B5E20] hover:bg-[#2E7D32] text-white text-sm font-medium transition-[transform,background-color] duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8EE] dark:focus-visible:ring-offset-[#14201A] whitespace-nowrap"
                >
                  {t.ctaJoinNetwork}
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-landing-nav"
                  aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                  className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[12px] border border-[#E5E7EB] dark:border-[#2C3F34] bg-white dark:bg-[#1D2B23] text-[#1F2937] dark:text-[#F5F2EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer"
                >
                  {mobileMenuOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Tablet/Mobile Slide-down Nav Sheet for Landing */}
        {isPublicLanding && mobileMenuOpen && (
          <nav
            id="mobile-landing-nav"
            aria-label="Mobile landing sections"
            className="lg:hidden border-b border-[#E5E7EB] dark:border-[#2C3F34] bg-[#FFF8EE] dark:bg-[#14201A] px-4 py-4 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {landingNavLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[48px] px-3 flex items-center justify-between rounded-[12px] text-base font-medium text-[#1F2937] dark:text-[#F5F2EA] hover:bg-[#F4EDE2] dark:hover:bg-[#1D2B23]"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      activeSection === item.id ? "bg-[#F59E0B]" : "bg-transparent"
                    }`}
                  />
                </a>
              ))}
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="sm:hidden mt-2 min-h-[48px] px-4 rounded-[12px] bg-[#1B5E20] hover:bg-[#2E7D32] text-white text-base font-medium inline-flex items-center justify-center"
              >
                {t.ctaJoinNetwork}
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main
        id="main-content"
        tabIndex={-1}
        className={`flex-1 focus:outline-none ${
          currentUser && navItems.length > 0 ? "pb-20 md:pb-8" : ""
        }`}
      >
        {children}
      </main>

      {/* Mobile BottomNav (authenticated routes) */}
      {currentUser && navItems.length > 0 && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-[#1D2B23] border-t border-[#E5E7EB] dark:border-[#2C3F34] px-2 py-1 flex items-center justify-around"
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
                    ? "text-[#1B5E20] dark:text-[#81C784]"
                    : "text-[#6B7280] dark:text-[#B6C4BC]"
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

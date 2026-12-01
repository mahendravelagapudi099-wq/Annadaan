"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { HeroSection } from "@/components/landing/HeroSection";
import { ImpactStrip } from "@/components/landing/ImpactStrip";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { WhereWeServeMosaic } from "@/components/landing/WhereWeServeMosaic";
import { BeforeAfterSlider } from "@/components/landing/BeforeAfterSlider";
import { JoinRolesSection } from "@/components/landing/JoinRolesSection";
import { FoodSafetySection } from "@/components/landing/FoodSafetySection";
import { FinalCtaBand } from "@/components/landing/FinalCtaBand";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { RevealBlock } from "@/components/landing/RevealBlock";

export default function LandingPage() {
  const router = useRouter();
  const { currentUser, donations, profiles, isLiveBackend, locale, setLocale, loading } = useApp();
  const t = getTranslations(locale);

  const [liveStats, setLiveStats] = useState<{
    mealsSaved: number;
    donationsCompleted: number;
    partnersJoined: number;
  } | null>(null);
  const [showMobileDonateBar, setShowMobileDonateBar] = useState(false);

  useEffect(() => {
    if (!isLiveBackend) return;
    fetch("/api/impact")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.source === "supabase") {
          setLiveStats({
            mealsSaved: data.mealsSaved,
            donationsCompleted: data.donationsCompleted,
            partnersJoined: data.partnersJoined,
          });
        }
      })
      .catch(() => undefined);
  }, [isLiveBackend]);

  useEffect(() => {
    if (loading || !currentUser) return;
    const dest =
      currentUser.role === "donor"
        ? "/donor"
        : currentUser.role === "receiver"
        ? "/receiver"
        : currentUser.role === "volunteer"
        ? "/volunteer"
        : "/admin";
    router.replace(dest);
  }, [currentUser, loading, router]);

  // Show bottom sticky "Donate food" bar on narrow screens once the hero primary CTA scrolls above fold
  useEffect(() => {
    const heroCta = document.getElementById("hero-primary-cta-group");
    if (!heroCta || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setShowMobileDonateBar(scrolledPastHero);
      },
      { threshold: 0 }
    );

    io.observe(heroCta);
    return () => io.disconnect();
  }, []);

  const completedDonations = donations.filter((d) => d.status === "completed");
  const totalMealsSaved =
    liveStats?.mealsSaved ??
    completedDonations.reduce((sum, d) => sum + (d.peopleFed ?? d.approxMeals), 0);
  const totalCompletedCount = liveStats?.donationsCompleted ?? completedDonations.length;
  const totalPartners =
    liveStats?.partnersJoined ??
    profiles.filter(
      (p) =>
        (p.role === "receiver" || p.role === "volunteer") &&
        p.verificationStatus === "verified"
    ).length;

  return (
    <div className="flex flex-col">
      {/* Section 2: Image-led Editorial Hero */}
      <HeroSection t={t} locale={locale} />

      {/* Section 3: Real Impact Strip */}
      <RevealBlock>
        <ImpactStrip
          t={t}
          mealsSaved={totalMealsSaved}
          donationsCompleted={totalCompletedCount}
          partnersJoined={totalPartners}
        />
      </RevealBlock>

      {/* Section 4: Sticky Scroll Storytelling (How it works) */}
      <RevealBlock>
        <HowItWorksSection t={t} />
      </RevealBlock>

      {/* Section 5: Asymmetric Bento Mosaic + Accessible Lightbox */}
      <RevealBlock>
        <WhereWeServeMosaic t={t} />
      </RevealBlock>

      {/* Section 6: Full-width Interactive Before & After Slider */}
      <RevealBlock>
        <BeforeAfterSlider t={t} />
      </RevealBlock>

      {/* Section 7: Join Us Tall Role Cards */}
      <RevealBlock>
        <JoinRolesSection t={t} />
      </RevealBlock>

      {/* Section 8: Food Safety First (4-hour ring + hygiene & privacy rules) */}
      <RevealBlock>
        <FoodSafetySection t={t} />
      </RevealBlock>

      {/* Section 9: Final Full-Bleed CTA + Algorithmic Steam Canvas */}
      <FinalCtaBand t={t} />

      {/* Section 10: Multi-Column Footer with 72px bottom padding clearance */}
      <LandingFooter t={t} locale={locale} onLocaleChange={setLocale} />

      {/* Mobile (<768px) sticky bottom "Donate food" bar once user scrolls past Hero */}
      {showMobileDonateBar && (
        <div className="md:hidden fixed bottom-3 inset-x-4 z-30">
          <Link
            href="/login?role=donor"
            className="w-full min-h-[48px] px-5 py-3 rounded-[12px] bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-semibold text-sm shadow-[0_12px_28px_-6px_rgba(20,32,26,0.45)] border border-[#F59E0B]/40 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <span>{t.mobileDonateSticky}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ShieldCheck, Clock, Lock, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemedHeroBrand } from "@/components/ThemedHeroBrand";

export default function LandingPage() {
  const router = useRouter();
  const { currentUser, donations, profiles, isLiveBackend, locale, setLocale, loading } = useApp();
  const t = getTranslations(locale);
  const [liveStats, setLiveStats] = React.useState<{
    mealsSaved: number;
    donationsCompleted: number;
    partnersJoined: number;
  } | null>(null);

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

  const completedDonations = donations.filter((d) => d.status === "completed");
  const totalMealsSaved =
    liveStats?.mealsSaved ??
    1420 + completedDonations.reduce((sum, d) => sum + (d.peopleFed ?? d.approxMeals), 0);
  const totalCompletedCount = liveStats?.donationsCompleted ?? 42 + completedDonations.length;
  const totalPartners =
    liveStats?.partnersJoined ??
    18 +
      profiles.filter(
        (p) =>
          (p.role === "receiver" || p.role === "volunteer") &&
          p.verificationStatus === "verified"
      ).length;

  return (
    <div className="flex flex-col">
      {/* Hero — editorial split on warm alabaster canvas */}
      <section className="px-4 pt-10 pb-12 sm:pt-16 sm:pb-14">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1F1D] dark:text-[#F3F4F1] leading-[1.12] mb-5">
                {t.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-[#5F6560] dark:text-[#9CA39D] max-w-[58ch] leading-relaxed mb-8">
                {t.heroSubheadline}
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="/login?role=donor" className="flex-1">
                <Button variant="primary" size="lg" fullWidth>
                  {t.ctaDonate}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/login?role=receiver" className="flex-1">
                <Button variant="secondary" size="lg" fullWidth>
                  {t.ctaReceiveVolunteer}
                </Button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <ThemedHeroBrand />
          </motion.div>
        </div>
      </section>

      {/* Impact Strip — hairline-divided tabular numbers */}
      <section className="max-w-5xl mx-auto w-full px-4 pb-12">
        <div className="grid grid-cols-3 divide-x divide-[#E6E3DC] dark:divide-[#2A2D2A] rounded-2xl bg-white dark:bg-[#191B19] border border-[#E6E3DC] dark:border-[#2A2D2A] py-5">
          <div className="px-4 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-[#2D5A3D] dark:text-[#86B896] tabular-nums">
              <AnimatedCounter value={totalMealsSaved} suffix="+" />
            </p>
            <p className="text-xs font-medium text-[#5F6560] dark:text-[#9CA39D] mt-1">
              {t.mealsSaved}
            </p>
          </div>
          <div className="px-4 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-[#1C1F1D] dark:text-[#F3F4F1] tabular-nums">
              <AnimatedCounter value={totalCompletedCount} />
            </p>
            <p className="text-xs font-medium text-[#5F6560] dark:text-[#9CA39D] mt-1">
              {t.donationsCompleted}
            </p>
          </div>
          <div className="px-4 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-[#1C1F1D] dark:text-[#F3F4F1] tabular-nums">
              <AnimatedCounter value={totalPartners} suffix="+" />
            </p>
            <p className="text-xs font-medium text-[#5F6560] dark:text-[#9CA39D] mt-1">
              {t.partnersJoined}
            </p>
          </div>
        </div>
      </section>

      {/* How It Works — editorial rule-separated rows + meal sharing photo */}
      <section className="max-w-5xl mx-auto w-full px-4 py-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-[#1C1F1D] dark:text-[#F3F4F1] mb-6">
          {t.howItWorksTitle}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 divide-y divide-[#E6E3DC] dark:divide-[#2A2D2A] border-y border-[#E6E3DC] dark:border-[#2A2D2A]">
            {[
              { title: t.step1Title, desc: t.step1Desc },
              { title: t.step2Title, desc: t.step2Desc },
              { title: t.step3Title, desc: t.step3Desc },
            ].map((step) => (
              <div key={step.title} className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <h3 className="text-base font-semibold text-[#1C1F1D] dark:text-[#F3F4F1] sm:w-52 shrink-0">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5F6560] dark:text-[#9CA39D] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] aspect-[16/10]">
            <img
              src="/images/hero-meal-sharing.jpg"
              alt="Freshly cooked South Indian vegetarian food packed cleanly in stainless-steel vessels for Hyderabad community sharing"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust & Food Safety — tinted surface with matching hue text & image */}
      <section className="max-w-5xl mx-auto w-full px-4 py-8">
        <div className="rounded-2xl bg-[#EDF3EE] dark:bg-[#1C2A21] border border-[#2D5A3D]/15 dark:border-[#2D5A3D]/40 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3">
            <h2 className="text-lg font-semibold text-[#1F422B] dark:text-[#CBE0D0]">
              {t.safetyTitle}
            </h2>
            <p className="text-sm text-[#2D5A3D] dark:text-[#A7CBB1]">{t.safetySubtitle}</p>
            <ul className="space-y-2 pt-1 text-sm text-[#1F422B] dark:text-[#CBE0D0]">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.safetyRule1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.safetyRule2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.safetyRule3}</span>
              </li>
            </ul>
            <div className="pt-3">
              <Link href="/login">
                <Button variant="primary" size="lg">
                  Join Hyderabad Network
                </Button>
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 overflow-hidden rounded-xl border border-[#2D5A3D]/15 aspect-[16/10]">
            <img
              src="/images/safety-hygiene.jpg"
              alt="Sealed stainless-steel food containers prepared hygienically for volunteer pickup"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E6E3DC] dark:border-[#2A2D2A] mt-8">
        <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#5F6560] dark:text-[#9CA39D]">
            Annadaan Hyderabad • Madhapur • Banjara Hills • Secunderabad • Kukatpally • Gachibowli
          </p>
          <LanguageSwitcher locale={locale} onChange={setLocale} />
        </div>
      </footer>
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  HeartHandshake,
  ShieldCheck,
  Clock,
  Truck,
  Utensils,
  ArrowRight,
  Lock,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { FADE_UP_ITEM, STAGGER_CONTAINER } from "@/lib/motion";

export default function LandingPage() {
  const router = useRouter();
  const { currentUser, donations, profiles, locale, setLocale, loading } = useApp();
  const t = getTranslations(locale);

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
    1420 +
    completedDonations.reduce((sum, d) => sum + (d.peopleFed ?? d.approxMeals), 0);
  const totalCompletedCount = 42 + completedDonations.length;
  const totalPartners =
    18 +
    profiles.filter((p) => (p.role === "receiver" || p.role === "volunteer") && p.verificationStatus === "verified").length;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E8F5E9]/70 via-[#FFF8EE] to-[#FFF8EE] dark:from-emerald-950/40 dark:via-gray-950 dark:to-gray-950 px-4 pt-12 pb-14">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] dark:bg-amber-950/60 text-[#B45309] dark:text-amber-300 px-4 py-1.5 text-xs font-bold mb-5 border border-[#F59E0B]/30">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              {t.tagline}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1F2937] dark:text-white leading-tight mb-4">
              {t.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-[#6B7280] dark:text-gray-300 max-w-2xl mx-auto mb-8">
              {t.heroSubheadline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-xl mx-auto"
          >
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
          </motion.div>
        </div>
      </section>

      {/* Live Impact Counters */}
      <section className="max-w-5xl mx-auto w-full px-4 -mt-4 pb-12">
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <motion.div variants={FADE_UP_ITEM}>
            <Card className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#2E7D32] dark:text-emerald-400">
                <AnimatedCounter value={totalMealsSaved} suffix="+" />
              </p>
              <p className="text-sm font-medium text-[#6B7280] dark:text-gray-300 mt-1">
                {t.mealsSaved}
              </p>
            </Card>
          </motion.div>
          <motion.div variants={FADE_UP_ITEM}>
            <Card className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#F59E0B]">
                <AnimatedCounter value={totalCompletedCount} />
              </p>
              <p className="text-sm font-medium text-[#6B7280] dark:text-gray-300 mt-1">
                {t.donationsCompleted}
              </p>
            </Card>
          </motion.div>
          <motion.div variants={FADE_UP_ITEM}>
            <Card className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#2563EB] dark:text-blue-400">
                <AnimatedCounter value={totalPartners} suffix="+" />
              </p>
              <p className="text-sm font-medium text-[#6B7280] dark:text-gray-300 mt-1">
                {t.partnersJoined}
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto w-full px-4 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-[#1F2937] dark:text-white">
          {t.howItWorksTitle}
        </h2>
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {[
            { icon: Utensils, title: t.step1Title, desc: t.step1Desc },
            { icon: HeartHandshake, title: t.step2Title, desc: t.step2Desc },
            { icon: Truck, title: t.step3Title, desc: t.step3Desc },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <motion.div key={step.title} variants={FADE_UP_ITEM}>
                <Card className="h-full">
                  <div className="h-12 w-12 rounded-xl bg-[#E8F5E9] dark:bg-emerald-950 text-[#2E7D32] dark:text-emerald-300 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-[#6B7280] dark:text-gray-300">{step.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Trust & Food Safety */}
      <section className="max-w-5xl mx-auto w-full px-4 py-10">
        <Card className="bg-[#E8F5E9]/60 dark:bg-emerald-950/30 border-[#2E7D32]/20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-[#2E7D32] dark:text-emerald-400 font-bold text-sm">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span>{t.safetyTitle}</span>
              </div>
              <p className="text-sm text-[#6B7280] dark:text-gray-300">{t.safetySubtitle}</p>
              <ul className="space-y-2 pt-2 text-sm text-[#1F2937] dark:text-gray-200">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                  <span>{t.safetyRule1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-[#D97706] mt-0.5 shrink-0" />
                  <span>{t.safetyRule2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Lock className="h-4 w-4 text-[#2563EB] mt-0.5 shrink-0" />
                  <span>{t.safetyRule3}</span>
                </li>
              </ul>
            </div>
            <Link href="/login" className="shrink-0 w-full md:w-auto">
              <Button variant="primary" size="lg" fullWidth>
                Join Hyderabad Network
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB] dark:border-gray-800 bg-white dark:bg-gray-900 mt-8">
        <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280] dark:text-gray-400">
            Annadaan Hyderabad • Madhapur • Banjara Hills • Secunderabad • Kukatpally • Gachibowli
          </p>
          <LanguageSwitcher locale={locale} onChange={setLocale} />
        </div>
      </footer>
    </div>
  );
}

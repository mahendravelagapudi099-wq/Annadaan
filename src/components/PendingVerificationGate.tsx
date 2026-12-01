"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";

export function PendingVerificationGate() {
  const { currentUser, locale } = useApp();
  const t = getTranslations(locale);

  if (!currentUser) return null;
  if (currentUser.role === "donor" || currentUser.role === "admin") return null;
  if (currentUser.verificationStatus === "verified") return null;

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <Card className="text-center space-y-4 border-[#E8D5BD] dark:border-[#4A3822]">
        <div className="mx-auto h-14 w-14 rounded-full bg-[#FBF4EB] text-[#8A4F14] dark:bg-[#292015] dark:text-[#E5B887] flex items-center justify-center">
          <ShieldAlert className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-semibold text-[#1C1F1D] dark:text-[#F3F4F1]">
          {currentUser.verificationStatus === "rejected"
            ? "Verification Not Approved"
            : t.pendingVerificationTitle}
        </h1>
        <p className="text-sm text-[#5F6560] dark:text-[#9CA39D]">
          {currentUser.verificationStatus === "rejected"
            ? currentUser.rejectionReason || "Please update your profile details and contact support."
            : t.pendingVerificationDesc}
        </p>
        <div className="pt-2 flex justify-center">
          <Link href="/profile">
            <Button variant="secondary">
              <User className="h-4 w-4" aria-hidden="true" />
              View Profile
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

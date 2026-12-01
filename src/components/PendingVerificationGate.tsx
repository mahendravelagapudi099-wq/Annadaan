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
      <Card className="text-center space-y-4 border-[#F59E0B]/40">
        <div className="mx-auto h-14 w-14 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
          <ShieldAlert className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-bold text-[#1F2937] dark:text-white">
          {currentUser.verificationStatus === "rejected"
            ? "Verification Not Approved"
            : t.pendingVerificationTitle}
        </h1>
        <p className="text-sm text-[#6B7280] dark:text-gray-300">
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

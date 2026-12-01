"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImageById } from "@/data/images";
import type { TranslationMap } from "@/lib/i18n";
import { ResponsivePhoto } from "./ResponsivePhoto";

interface JoinRolesSectionProps {
  t: TranslationMap;
}

export function JoinRolesSection({ t }: JoinRolesSectionProps) {
  const donorAsset = getImageById("05-wedding-packing");
  const receiverAsset = getImageById("10-elderly-home");
  const volunteerAsset = getImageById("01-hero-volunteer");

  const roles = [
    {
      key: "donor" as const,
      title: t.joinDonorTitle,
      benefit: t.joinDonorBenefit,
      cta: t.joinDonorCta,
      href: "/login?role=donor",
      asset: donorAsset,
      section: "join-donor" as const,
      extraImgClass: "",
    },
    {
      key: "receiver" as const,
      title: t.joinReceiverTitle,
      benefit: t.joinReceiverBenefit,
      cta: t.joinReceiverCta,
      href: "/login?role=receiver",
      asset: receiverAsset,
      section: "join-receiver" as const,
      extraImgClass: "",
    },
    {
      key: "volunteer" as const,
      title: t.joinVolunteerTitle,
      benefit: t.joinVolunteerBenefit,
      cta: t.joinVolunteerCta,
      href: "/login?role=volunteer",
      asset: volunteerAsset,
      section: "join-volunteer" as const,
      extraImgClass: "scale-[1.08] origin-[28%_20%]",
    },
  ];

  return (
    <section id="join-us" aria-labelledby="join-us-heading" className="py-[var(--space-section)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 lg:mb-12">
          <h2
            id="join-us-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1F2937] dark:text-[#F5F2EA]"
          >
            {t.joinTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#B6C4BC] mt-3 leading-relaxed">
            {t.joinSubtitle}
          </p>
        </div>

        {/* Tall role cards side by side; hovered desktop card widens gently & brightens */}
        <div className="flex flex-col md:flex-row gap-5 lg:gap-6">
          {roles.map((role) => (
            <article
              key={role.key}
              className="group relative md:flex-1 lg:hover:flex-[1.16] transition-[flex-grow,transform,box-shadow] duration-300 ease-out min-h-[380px] sm:min-h-[420px] lg:min-h-[490px] rounded-[24px] overflow-hidden border border-[#E5E7EB] dark:border-[#2C3F34] bg-[#14201A] shadow-[0_16px_40px_-18px_rgba(20,32,26,0.28)] flex flex-col justify-end"
            >
              <div className="absolute inset-0 overflow-hidden">
                <ResponsivePhoto
                  asset={role.asset}
                  section={role.section}
                  sizes="(max-width: 767px) 100vw, 33vw"
                  imgClassName={`brightness-[0.92] transition-[transform,filter] duration-500 ease-out group-hover:brightness-[1.04] group-hover:scale-[1.03] ${role.extraImgClass}`}
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14201A] via-[#14201A]/55 to-[#14201A]/10"
              />

              <div className="relative z-10 p-6 sm:p-7 flex flex-col gap-3">
                <h3 className="text-xl sm:text-2xl font-bold text-[#FFF8EE]">
                  {role.title}
                </h3>
                <p className="text-sm sm:text-base text-[#E5ECE6] leading-relaxed max-w-[42ch]">
                  {role.benefit}
                </p>
                <div className="pt-2">
                  <Link
                    href={role.href}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-[12px] bg-[#FFF8EE] text-[#1B5E20] hover:bg-[#F59E0B] hover:text-[#14201A] font-semibold text-sm transition-[background-color,color,transform] duration-150 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14201A]"
                  >
                    <span>{role.cta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

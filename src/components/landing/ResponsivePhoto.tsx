"use client";

import React, { useState } from "react";
import {
  buildSrcSet,
  resolveFocalPoint,
  type LandingImageAsset,
  type LandingImageSection,
} from "@/data/images";

interface ResponsivePhotoProps {
  asset: LandingImageAsset;
  section?: LandingImageSection;
  sizes: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
  decorative?: boolean;
  altOverride?: string;
  objectFit?: "cover" | "contain";
}

export function ResponsivePhoto({
  asset,
  section,
  sizes,
  eager = false,
  className = "",
  imgClassName = "",
  decorative = false,
  altOverride,
  objectFit = "cover",
}: ResponsivePhotoProps) {
  const [failed, setFailed] = useState(false);
  const focalPoint = resolveFocalPoint(asset, section);

  if (failed) {
    return (
      <div
        role={decorative ? undefined : "img"}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : altOverride ?? asset.alt}
        className={`w-full h-full bg-gradient-to-br from-[#EBF3EC] via-[#FFF8EE] to-[#F7EBD5] dark:from-[#1D2B23] dark:via-[#14201A] dark:to-[#243429] flex items-center justify-center p-6 text-center ${className}`}
      >
        <span className="text-xs font-medium text-[#1B5E20]/70 dark:text-[#B6C4BC]">
          {decorative ? "" : altOverride ?? asset.alt}
        </span>
      </div>
    );
  }

  return (
    <picture className={`block w-full h-full ${className}`}>
      <source type="image/avif" srcSet={buildSrcSet(asset.slug, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet(asset.slug, "webp")} sizes={sizes} />
      <img
        src={`/images/${asset.slug}-1024.webp`}
        alt={decorative ? "" : altOverride ?? asset.alt}
        aria-hidden={decorative || undefined}
        width={asset.width}
        height={asset.height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding={eager ? "sync" : "async"}
        onError={() => setFailed(true)}
        style={{ objectPosition: focalPoint }}
        className={`w-full h-full ${
          objectFit === "contain" ? "object-contain" : "object-cover"
        } ${imgClassName}`}
      />
    </picture>
  );
}

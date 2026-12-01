"use client";

import React from "react";
import { useApp } from "@/context/AppContext";

export function ThemedHeroBrand() {
  const { darkMode } = useApp();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-[#FAFAFA] dark:bg-black aspect-[3/2]">
      <img
        src="/images/annadaan-hero-light.jpg"
        alt="Annadaan — Save Food Share Food"
        aria-hidden={darkMode}
        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-200 ${
          darkMode ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />
      <img
        src="/images/annadaan-hero-dark.jpg"
        alt="Annadaan — Save Food Share Food"
        aria-hidden={!darkMode}
        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-200 ${
          darkMode ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
    </div>
  );
}

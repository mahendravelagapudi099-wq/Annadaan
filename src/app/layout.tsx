import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/noto-sans-telugu/400.css";
import "@fontsource/noto-sans-telugu/600.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/600.css";
import { MotionConfig } from "motion/react";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { ToastProvider } from "@/components/ui/Toast";
import { AppProvider } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const SITE_TITLE = "Annadaan — Save Food Share Food | Hyderabad Surplus Food Network";
const SITE_DESC =
  "Connecting caterers, function halls and restaurants across Hyderabad with verified NGOs, orphanages and shelters through local volunteers.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://annadaan-hyderabad.netlify.app"
  ),
  title: SITE_TITLE,
  description: SITE_DESC,
  manifest: "/manifest.json",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Annadaan volunteer handing a warm meal on a Hyderabad street",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
    images: ["/images/og-hero.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: "/icons/apple-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Annadaan",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8EE" },
    { media: "(prefers-color-scheme: dark)", color: "#14201A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet="/images/01-hero-volunteer-640.avif 640w, /images/01-hero-volunteer-1024.avif 1024w, /images/01-hero-volunteer-1600.avif 1600w, /images/01-hero-volunteer-2400.avif 2400w"
          imageSizes="(max-width: 1023px) 100vw, 56vw"
        />
      </head>
      <body className="antialiased">
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <AppProvider>
              <ServiceWorkerRegister />
              <AppShell>{children}</AppShell>
            </AppProvider>
          </ToastProvider>
        </MotionConfig>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Poppins, Inter, Noto_Sans_Telugu, Noto_Sans_Devanagari } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { ToastProvider } from "@/components/ui/Toast";
import { AppProvider } from "@/context/AppContext";
import { AppShell } from "@/components/AppShell";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "600", "700"],
  variable: "--font-telugu",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Annadaan — Hyderabad Surplus Food Rescue",
  description:
    "Connect surplus food from caterers, function halls, and restaurants in Hyderabad with verified NGOs, orphanages, and shelters.",
  manifest: "/manifest.json",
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
  themeColor: "#2D5A3D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${notoTelugu.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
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

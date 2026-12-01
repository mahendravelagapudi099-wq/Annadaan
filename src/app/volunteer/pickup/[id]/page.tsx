"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Navigation, ShieldAlert, CheckCircle2, Camera, ArrowLeft } from "lucide-react";
import { useApp, type DonationContacts } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { buildGoogleMapsDirectionsUrl } from "@/lib/geo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StepProgress } from "@/components/ui/StepProgress";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function ActivePickupPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { donations, markPickedUp, markDelivered, fetchDonationContacts, locale } = useApp();
  const t = getTranslations(locale);

  const donation = donations.find((d) => d.id === params.id);
  const [checkCovered, setCheckCovered] = useState(false);
  const [checkFresh, setCheckFresh] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | undefined>(undefined);
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [navigatedPickup, setNavigatedPickup] = useState(false);
  const [navigatedDropoff, setNavigatedDropoff] = useState(false);
  const [busy, setBusy] = useState(false);
  const [contacts, setContacts] = useState<DonationContacts | null>(null);

  useEffect(() => {
    if (!donation) return;
    fetchDonationContacts(donation.id).then((res) => {
      if (res) setContacts(res);
    });
  }, [donation?.id, fetchDonationContacts]);

  if (!donation) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <p className="font-bold">Pickup not found</p>
      </div>
    );
  }

  const currentStep =
    donation.status === "delivered" || donation.status === "completed"
      ? 4
      : donation.status === "picked_up"
      ? navigatedDropoff
        ? 4
        : 3
      : navigatedPickup
      ? 1
      : 0;

  return (
    <div className="max-w-xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/volunteer")}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#5F6560] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.pickupsTitle}
        </button>
        <StatusBadge status={donation.status} />
      </div>

      <StepProgress
        steps={["Go Pickup", "Quality", "Picked Up", "Drop-off", "Delivered"]}
        currentStep={currentStep}
      />

      <div className="rounded-xl bg-[#FBF4EB] dark:bg-[#292015] border border-[#E8D5BD] dark:border-[#4A3822] px-4 py-3 flex items-start gap-2.5 text-xs text-[#8A4F14] dark:text-[#E5B887]">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
        <span>{t.safetyNoticeBanner}</span>
      </div>

      <Card className="space-y-4">
        <h1 className="text-xl font-bold">{donation.eventName}</h1>
        <div className="text-sm space-y-1 text-[#5F6560] dark:text-[#9CA39D]">
          <p>
            <strong>Pickup:</strong> {donation.address}, {donation.area} (
            {contacts?.donorPhone || donation.donorPhone || "Contact on arrival"})
          </p>
          <p>
            <strong>Drop-off:</strong> {donation.claimedByName} —{" "}
            {donation.claimedByAddress || "Hyderabad"} (
            {contacts?.receiverPhone || donation.claimedByPhone || "NGO"})
          </p>
        </div>

        {/* Single Large Action Flow */}
        {donation.status === "volunteer_assigned" && !navigatedPickup && (
          <a
            href={buildGoogleMapsDirectionsUrl(donation.lat, donation.lng)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setNavigatedPickup(true)}
            className="block"
          >
            <Button variant="primary" size="lg" fullWidth>
              <Navigation className="h-5 w-5" />
              1. Go to Pickup (Google Maps)
            </Button>
          </a>
        )}

        {donation.status === "volunteer_assigned" && navigatedPickup && (
          <div className="space-y-4 pt-2">
            <p className="text-sm font-bold">2. Confirm Food Quality</p>
            <label className="flex items-center gap-3 rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checkCovered}
                onChange={(e) => setCheckCovered(e.target.checked)}
                className="h-5 w-5 accent-[#2D5A3D]"
              />
              <span className="text-sm">Containers are sealed &amp; covered</span>
            </label>
            <label className="flex items-center gap-3 rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checkFresh}
                onChange={(e) => setCheckFresh(e.target.checked)}
                className="h-5 w-5 accent-[#2D5A3D]"
              />
              <span className="text-sm">Food smells fresh with no visible spoilage</span>
            </label>

            <label className="flex items-center gap-2 rounded-xl border border-dashed border-[#E6E3DC] dark:border-[#2A2D2A] p-3.5 text-sm text-[#5F6560] cursor-pointer">
              <Camera className="h-4 w-4 text-[#2D5A3D]" />
              <span>{photoFile ? `Photo attached: ${photoFile.name}` : "Add optional pickup photo"}</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setPhotoFile(file);
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => setPhotoPreview(String(reader.result));
                    reader.readAsDataURL(file);
                  } else {
                    setPhotoPreview(undefined);
                  }
                }}
              />
            </label>

            {photoPreview && (
              <img
                src={photoPreview}
                alt="Selected pickup container preview"
                className="w-full max-h-44 object-cover rounded-xl border border-[#E6E3DC]"
              />
            )}

            <Button
              variant="primary"
              size="lg"
              fullWidth
              loading={busy}
              disabled={!checkCovered || !checkFresh}
              onClick={async () => {
                setBusy(true);
                await markPickedUp(donation.id, true, photoFile, photoPreview ?? photoFile?.name);
                setBusy(false);
              }}
            >
              <CheckCircle2 className="h-5 w-5" />
              3. Mark Picked Up
            </Button>
          </div>
        )}

        {donation.status === "picked_up" && !navigatedDropoff && (
          <a
            href={buildGoogleMapsDirectionsUrl(
              donation.claimedByLat ?? 17.4399,
              donation.claimedByLng ?? 78.4983
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setNavigatedDropoff(true)}
            className="block"
          >
            <Button variant="primary" size="lg" fullWidth>
              <Navigation className="h-5 w-5" />
              4. Go to Drop-off (Google Maps)
            </Button>
          </a>
        )}

        {donation.status === "picked_up" && navigatedDropoff && (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={busy}
            onClick={async () => {
              setBusy(true);
              await markDelivered(donation.id);
              setBusy(false);
            }}
          >
            <CheckCircle2 className="h-5 w-5" />
            5. Mark Delivered
          </Button>
        )}

        {["delivered", "completed"].includes(donation.status) && (
          <div className="rounded-xl bg-[#EDF3EE] dark:bg-[#1C2A21] p-4 text-center text-sm font-semibold text-[#1F422B] dark:text-[#CBE0D0]">
            Delivery complete! Thank you for serving Hyderabad.
          </div>
        )}
      </Card>
    </div>
  );
}

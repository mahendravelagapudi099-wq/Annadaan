"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Phone,
  Lock,
  CheckCircle2,
  Share2,
  ArrowLeft,
  Truck,
  MapPin,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import {
  applyReadTimeExpiry,
  canRevealPhone,
  DONATION_TIMELINE_STEPS,
  maskPhone,
} from "@/lib/donation-utils";
import { buildWhatsAppShareUrl } from "@/lib/geo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { Modal } from "@/components/ui/Modal";
import { MapView } from "@/components/MapView";

export default function DonationDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { currentUser, donations, cancelDonation, claimDonation, acceptPickup, locale } = useApp();
  const t = getTranslations(locale);

  const [claimOpen, setClaimOpen] = useState(false);
  const [peopleToServe, setPeopleToServe] = useState("50");

  const rawDonation = donations.find((d) => d.id === params.id);
  const donation = rawDonation ? applyReadTimeExpiry(rawDonation) : null;

  if (!donation) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-4">
        <p className="text-lg font-bold">Donation not found</p>
        <Button variant="secondary" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  const isOwnerOrAdmin =
    currentUser?.role === "admin" ||
    currentUser?.id === donation.donorId ||
    currentUser?.id === donation.claimedById ||
    currentUser?.id === donation.volunteerId;

  const showPhone = canRevealPhone(donation.status, Boolean(isOwnerOrAdmin));
  const isExpiredOrClosed = ["expired", "cancelled", "completed"].includes(donation.status);

  const shareText = `Annadaan Hyderabad Food Alert: ${donation.eventName} in ${donation.area} (~${donation.approxMeals} meals). Safe until ${new Date(
    donation.safeUntil
  ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;

  const currentStepIndex = DONATION_TIMELINE_STEPS.indexOf(donation.status);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B7280] hover:text-[#1F2937] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <a
          href={buildWhatsAppShareUrl(shareText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366]/15 text-[#128C7E] dark:text-emerald-300 px-3.5 min-h-[44px] text-xs font-bold"
        >
          <Share2 className="h-4 w-4" />
          {t.shareOnWhatsapp}
        </a>
      </div>

      {/* Header Card */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{donation.eventName}</h1>
            <p className="text-sm text-[#6B7280] dark:text-gray-400">
              {donation.donorOrgName} • {donation.area}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge status={donation.status} />
            <CountdownTimer safeUntil={donation.safeUntil} />
          </div>
        </div>

        {/* Items */}
        <div className="rounded-xl bg-[#FFF8EE] dark:bg-gray-800/60 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#6B7280]">
            <span>FOOD ITEMS</span>
            <span>
              ~{donation.approxMeals} meals ({donation.approxKg} kg)
            </span>
          </div>
          <ul className="space-y-1.5 text-sm">
            {donation.items.map((item) => (
              <li key={item.id} className="flex items-center justify-between">
                <span className="font-medium">
                  {item.name}{" "}
                  <span className="text-xs text-[#6B7280]">
                    ({item.diet === "veg" ? "Veg" : "Non-Veg"})
                  </span>
                </span>
                <span className="font-semibold">
                  {item.quantity} {item.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacts (Privacy Masked before claim) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-[#E5E7EB] dark:border-gray-700 p-3.5">
            <p className="text-xs font-bold text-[#6B7280] mb-1">DONOR CONTACT</p>
            <p className="font-semibold">{donation.contactPerson}</p>
            <p className="flex items-center gap-1.5 text-xs mt-1 text-[#2E7D32] dark:text-emerald-400">
              {showPhone ? <Phone className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              <span>{showPhone ? donation.donorPhone : maskPhone(donation.donorPhone)}</span>
            </p>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] dark:border-gray-700 p-3.5">
            <p className="text-xs font-bold text-[#6B7280] mb-1">PICKUP ADDRESS</p>
            <p className="flex items-start gap-1.5 font-medium">
              <MapPin className="h-4 w-4 text-[#2E7D32] shrink-0 mt-0.5" />
              <span>
                {donation.address}, {donation.area}
              </span>
            </p>
          </div>
        </div>

        {/* Map */}
        <MapView
          center={{ lat: donation.lat, lng: donation.lng }}
          markers={[
            {
              id: donation.id,
              lat: donation.lat,
              lng: donation.lng,
              title: donation.eventName,
              subtitle: donation.address,
            },
          ]}
          heightClass="h-52"
        />

        {/* Role Actions */}
        <div className="flex flex-wrap gap-3 pt-2">
          {currentUser?.id === donation.donorId && donation.status === "posted" && (
            <Button variant="danger" onClick={() => cancelDonation(donation.id)}>
              Cancel Donation
            </Button>
          )}

          {currentUser?.role === "receiver" &&
            currentUser.verificationStatus === "verified" &&
            donation.status === "posted" && (
              <Button
                variant="primary"
                fullWidth
                disabled={isExpiredOrClosed}
                onClick={() => {
                  setPeopleToServe(String(donation.approxMeals));
                  setClaimOpen(true);
                }}
              >
                Claim this food
              </Button>
            )}

          {currentUser?.role === "receiver" &&
            currentUser.id === donation.claimedById &&
            donation.status === "delivered" && (
              <Link href={`/donations/${donation.id}/confirm`} className="w-full">
                <Button variant="primary" fullWidth>
                  Confirm Receipt & Feedback
                </Button>
              </Link>
            )}

          {currentUser?.role === "volunteer" &&
            currentUser.verificationStatus === "verified" &&
            donation.status === "claimed" && (
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  const ok = acceptPickup(donation.id);
                  if (ok) router.push(`/volunteer/pickup/${donation.id}`);
                }}
              >
                <Truck className="h-4 w-4" />
                Accept pickup
              </Button>
            )}

          {currentUser?.role === "volunteer" &&
            currentUser.id === donation.volunteerId &&
            ["volunteer_assigned", "picked_up"].includes(donation.status) && (
              <Link href={`/volunteer/pickup/${donation.id}`} className="w-full">
                <Button variant="primary" fullWidth>
                  Open Active Pickup
                </Button>
              </Link>
            )}
        </div>
      </Card>

      {/* Status Timeline */}
      <Card>
        <h2 className="text-base font-bold mb-4">Status Timeline</h2>
        <ol className="space-y-3">
          {DONATION_TIMELINE_STEPS.map((st, idx) => {
            const reached = currentStepIndex >= idx;
            return (
              <li key={st} className="flex items-center gap-3">
                <span
                  className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    reached
                      ? "bg-[#2E7D32] text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-[#6B7280]"
                  }`}
                >
                  {reached ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                </span>
                <span
                  className={`text-sm capitalize ${
                    reached ? "font-bold text-[#1F2937] dark:text-white" : "text-[#6B7280]"
                  }`}
                >
                  {st.replace("_", " ")}
                </span>
              </li>
            );
          })}
        </ol>
      </Card>

      {/* Claim Modal */}
      <Modal open={claimOpen} onClose={() => setClaimOpen(false)} title="Claim Surplus Food">
        <div className="space-y-4">
          <p className="text-sm text-[#6B7280] dark:text-gray-300">
            Confirm how many people your NGO/shelter can serve from{" "}
            <strong>{donation.eventName}</strong>.
          </p>
          <div>
            <label htmlFor="serve-count" className="block text-sm font-semibold mb-1.5">
              How many people can you serve?
            </label>
            <input
              id="serve-count"
              type="number"
              min={1}
              value={peopleToServe}
              onChange={(e) => setPeopleToServe(e.target.value)}
              className="w-full rounded-xl border border-[#E5E7EB] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setClaimOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                claimDonation(donation.id, Math.max(1, Number(peopleToServe) || 1));
                setClaimOpen(false);
              }}
            >
              Confirm Claim
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

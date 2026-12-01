"use client";

import React, { useEffect, useState } from "react";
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
  Pencil,
} from "lucide-react";
import { useApp, type DonationContacts } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import {
  applyReadTimeExpiry,
  canRevealPhone,
  DONATION_TIMELINE_STEPS,
  maskPhone,
} from "@/lib/donation-utils";
import { buildWhatsAppShareUrl, HYDERABAD_AREAS } from "@/lib/geo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { Modal } from "@/components/ui/Modal";
import { MapView } from "@/components/MapView";

function toLocalInput(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function DonationDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    currentUser,
    donations,
    cancelDonation,
    updateDonation,
    claimDonation,
    acceptPickup,
    fetchDonationContacts,
    locale,
  } = useApp();
  const t = getTranslations(locale);

  const [claimOpen, setClaimOpen] = useState(false);
  const [peopleToServe, setPeopleToServe] = useState("50");
  const [editOpen, setEditOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [liveContacts, setLiveContacts] = useState<DonationContacts | null>(null);

  const rawDonation = donations.find((d) => d.id === params.id);
  const donation = rawDonation ? applyReadTimeExpiry(rawDonation) : null;

  const [editName, setEditName] = useState("");
  const [editArea, setEditArea] = useState("Madhapur");
  const [editAddress, setEditAddress] = useState("");
  const [editContact, setEditContact] = useState("");
  const [editSafeUntil, setEditSafeUntil] = useState("");
  const [editPackaging, setEditPackaging] = useState(true);

  const isOwnerOrAdmin =
    currentUser?.role === "admin" ||
    currentUser?.id === donation?.donorId ||
    currentUser?.id === donation?.claimedById ||
    currentUser?.id === donation?.volunteerId;

  const showPhone = donation
    ? canRevealPhone(donation.status, Boolean(isOwnerOrAdmin))
    : false;

  useEffect(() => {
    if (!donation || !showPhone) return;
    fetchDonationContacts(donation.id).then((res) => {
      if (res) setLiveContacts(res);
    });
  }, [donation?.id, donation?.status, showPhone, fetchDonationContacts]);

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

  const resolvedDonorPhone = liveContacts?.donorPhone || donation.donorPhone;
  const isExpiredOrClosed = ["expired", "cancelled", "completed"].includes(donation.status);

  const shareText = `Annadaan Hyderabad Food Alert: ${donation.eventName} in ${donation.area} (~${donation.approxMeals} meals). Safe until ${new Date(
    donation.safeUntil
  ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;

  const currentStepIndex = DONATION_TIMELINE_STEPS.indexOf(donation.status);

  const openEditModal = () => {
    setEditName(donation.eventName);
    setEditArea(donation.area);
    setEditAddress(donation.address);
    setEditContact(donation.contactPerson);
    setEditSafeUntil(toLocalInput(donation.safeUntil));
    setEditPackaging(donation.packagingAvailable);
    setEditOpen(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#5F6560] hover:text-[#1C1F1D] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <a
          href={buildWhatsAppShareUrl(shareText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#EDF3EE] text-[#1F422B] dark:bg-[#1C2A21] dark:text-[#CBE0D0] px-3.5 min-h-[44px] text-xs font-semibold"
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
            <p className="text-sm text-[#5F6560] dark:text-[#9CA39D]">
              {donation.donorOrgName} • {donation.area}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge status={donation.status} />
            <CountdownTimer safeUntil={donation.safeUntil} />
          </div>
        </div>

        {/* Items */}
        <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#232523] p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5F6560] dark:text-[#9CA39D] tabular-nums">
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
                  <span className="text-xs text-[#5F6560]">
                    ({item.diet === "veg" ? "Veg" : "Non-Veg"})
                  </span>
                </span>
                <span className="font-semibold tabular-nums">
                  {item.quantity} {item.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacts (Privacy Masked before claim) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] p-3.5">
            <p className="text-xs font-semibold text-[#5F6560] mb-1">DONOR CONTACT</p>
            <p className="font-semibold">{donation.contactPerson}</p>
            <p className="flex items-center gap-1.5 text-xs mt-1 text-[#2D5A3D] dark:text-[#86B896] tabular-nums">
              {showPhone ? <Phone className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              <span>
                {showPhone ? resolvedDonorPhone || "Available on request" : maskPhone(resolvedDonorPhone)}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] p-3.5">
            <p className="text-xs font-semibold text-[#5F6560] mb-1">PICKUP ADDRESS</p>
            <p className="flex items-start gap-1.5 font-medium">
              <MapPin className="h-4 w-4 text-[#2D5A3D] shrink-0 mt-0.5" />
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

        {donation.pickupPhotoUrl && (
          <div className="rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] p-3 space-y-2">
            <p className="text-xs font-semibold text-[#5F6560]">VOLUNTEER PICKUP CHECK PHOTO</p>
            {donation.pickupPhotoUrl.startsWith("http") || donation.pickupPhotoUrl.startsWith("data:") ? (
              <img
                src={donation.pickupPhotoUrl}
                alt="Food container quality verification"
                className="w-full max-h-52 object-cover rounded-lg"
              />
            ) : (
              <p className="text-xs text-[#5F6560]">Attached: {donation.pickupPhotoUrl}</p>
            )}
          </div>
        )}

        {/* Role Actions */}
        <div className="flex flex-wrap gap-3 pt-2">
          {currentUser?.id === donation.donorId && donation.status === "posted" && (
            <>
              <Button variant="secondary" onClick={openEditModal}>
                <Pencil className="h-4 w-4" />
                {t.editDonation}
              </Button>
              <Button
                variant="danger"
                loading={busy}
                onClick={async () => {
                  setBusy(true);
                  await cancelDonation(donation.id);
                  setBusy(false);
                }}
              >
                {t.cancelDonation}
              </Button>
            </>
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
                {t.claimFood}
              </Button>
            )}

          {currentUser?.role === "receiver" &&
            currentUser.id === donation.claimedById &&
            donation.status === "delivered" && (
              <Link href={`/donations/${donation.id}/confirm`} className="w-full">
                <Button variant="primary" fullWidth>
                  {t.confirmReceipt}
                </Button>
              </Link>
            )}

          {currentUser?.role === "volunteer" &&
            currentUser.verificationStatus === "verified" &&
            donation.status === "claimed" && (
              <Button
                variant="primary"
                fullWidth
                loading={busy}
                onClick={async () => {
                  setBusy(true);
                  const ok = await acceptPickup(donation.id);
                  setBusy(false);
                  if (ok) router.push(`/volunteer/pickup/${donation.id}`);
                }}
              >
                <Truck className="h-4 w-4" />
                {t.acceptPickup}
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
                  className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                    reached
                      ? "bg-[#2D5A3D] text-white"
                      : "bg-[#EFECE6] dark:bg-[#232523] text-[#5F6560]"
                  }`}
                >
                  {reached ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                </span>
                <span
                  className={`text-sm ${
                    reached ? "font-semibold text-[#1C1F1D] dark:text-[#F3F4F1]" : "text-[#5F6560]"
                  }`}
                >
                  {t.statusLabels[st] ?? st.replace("_", " ")}
                </span>
              </li>
            );
          })}
        </ol>
      </Card>

      {/* Claim Modal */}
      <Modal open={claimOpen} onClose={() => setClaimOpen(false)} title="Claim Surplus Food">
        <div className="space-y-4">
          <p className="text-sm text-[#5F6560] dark:text-[#9CA39D]">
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
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#111211] px-3.5 min-h-[48px]"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setClaimOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              loading={busy}
              onClick={async () => {
                setBusy(true);
                await claimDonation(donation.id, Math.max(1, Number(peopleToServe) || 1));
                setBusy(false);
                setClaimOpen(false);
              }}
            >
              Confirm Claim
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Donation Modal (before claim) */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title={t.editDonation}>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            const coords = HYDERABAD_AREAS[editArea];
            const ok = await updateDonation(donation.id, {
              eventName: editName.trim(),
              area: editArea,
              address: editAddress.trim(),
              contactPerson: editContact.trim(),
              safeUntil: new Date(editSafeUntil).toISOString(),
              packagingAvailable: editPackaging,
              ...(coords ? { lat: coords.lat, lng: coords.lng } : {}),
            });
            setBusy(false);
            if (ok) setEditOpen(false);
          }}
          className="space-y-3.5"
        >
          <div>
            <label htmlFor="edit-ev-name" className="block text-xs font-semibold mb-1">
              Event Name
            </label>
            <input
              id="edit-ev-name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#111211] px-3.5 min-h-[48px] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="edit-area" className="block text-xs font-semibold mb-1">
                Area
              </label>
              <select
                id="edit-area"
                value={editArea}
                onChange={(e) => setEditArea(e.target.value)}
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#111211] px-3 min-h-[48px] text-sm"
              >
                {Object.keys(HYDERABAD_AREAS).map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-contact" className="block text-xs font-semibold mb-1">
                Contact Person
              </label>
              <input
                id="edit-contact"
                value={editContact}
                onChange={(e) => setEditContact(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#111211] px-3.5 min-h-[48px] text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-address" className="block text-xs font-semibold mb-1">
              Address
            </label>
            <input
              id="edit-address"
              value={editAddress}
              onChange={(e) => setEditAddress(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#111211] px-3.5 min-h-[48px] text-sm"
            />
          </div>

          <div>
            <label htmlFor="edit-safe" className="block text-xs font-semibold mb-1">
              Safe to Eat Until
            </label>
            <input
              id="edit-safe"
              type="datetime-local"
              value={editSafeUntil}
              onChange={(e) => setEditSafeUntil(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#111211] px-3.5 min-h-[48px] text-sm"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={editPackaging}
              onChange={(e) => setEditPackaging(e.target.checked)}
              className="h-4 w-4 accent-[#2D5A3D]"
            />
            <span>Packaging / Containers Available</span>
          </label>

          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="ghost" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={busy}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function ConfirmDeliveryPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { donations, confirmDelivery } = useApp();

  const donation = donations.find((d) => d.id === params.id);
  const [peopleFed, setPeopleFed] = useState(String(donation?.approxMeals ?? 50));
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState("");

  if (!donation) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <p className="font-bold">Donation not found</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confirmDelivery(donation.id, Math.max(1, Number(peopleFed) || 1), rating, note.trim() || undefined);
    router.push("/receiver");
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <Card>
        <h1 className="text-xl font-bold mb-1">Confirm Food Receipt</h1>
        <p className="text-sm text-[#5F6560] mb-5">{donation.eventName}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fed-count" className="block text-sm font-semibold mb-1.5">
              Number of people fed
            </label>
            <input
              id="fed-count"
              type="number"
              min={1}
              value={peopleFed}
              onChange={(e) => setPeopleFed(e.target.value)}
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 px-3.5 min-h-[48px]"
              required
            />
          </div>

          <div>
            <span className="block text-sm font-semibold mb-1.5">Rating (Optional)</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E6E3DC] dark:border-gray-700 cursor-pointer"
                >
                  <Star
                    className={`h-5 w-5 ${
                      star <= rating ? "fill-[#B4691E] text-[#B4691E]" : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="fb-note" className="block text-sm font-semibold mb-1.5">
              Feedback Note (Optional)
            </label>
            <textarea
              id="fb-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share how the food quality and pickup went..."
              className="w-full rounded-xl border border-[#E6E3DC] dark:border-gray-700 bg-white dark:bg-gray-950 p-3"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            <CheckCircle2 className="h-5 w-5" />
            Confirm Delivery &amp; Complete
          </Button>
        </form>
      </Card>
    </div>
  );
}

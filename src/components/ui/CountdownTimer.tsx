"use client";

import React, { useEffect, useState } from "react";
import { Clock, AlertTriangle } from "lucide-react";

interface CountdownTimerProps {
  safeUntil: string;
  compact?: boolean;
}

function getRemaining(safeUntil: string) {
  const diffMs = new Date(safeUntil).getTime() - Date.now();
  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return { expired: true, urgent: true, text: "Expired" };
  }
  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const urgent = diffMs < 60 * 60 * 1000;
  const text = hours > 0 ? `${hours}h ${minutes}m left` : `${minutes}m left`;
  return { expired: false, urgent, text };
}

export function CountdownTimer({ safeUntil, compact = false }: CountdownTimerProps) {
  const [state, setState] = useState(() => getRemaining(safeUntil));

  useEffect(() => {
    setState(getRemaining(safeUntil));
    const timer = setInterval(() => {
      setState(getRemaining(safeUntil));
    }, 30000);
    return () => clearInterval(timer);
  }, [safeUntil]);

  const colorClasses = state.urgent
    ? "bg-red-50 text-[#DC2626] border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-900"
    : "bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/30 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold ${
        compact ? "px-2 py-0.5 text-xs" : "px-3 py-1.5 text-sm"
      } ${colorClasses}`}
      aria-live="polite"
    >
      {state.urgent ? (
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{state.text}</span>
    </span>
  );
}

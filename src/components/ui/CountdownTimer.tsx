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
    ? "bg-[#FDF1F1] text-[#991B1B] border-[#F2D0D0] dark:bg-[#2E1919] dark:text-[#E6A3A3] dark:border-[#4F2929]"
    : "bg-[#FBF4EB] text-[#8A4F14] border-[#E8D5BD] dark:bg-[#292015] dark:text-[#E5B887] dark:border-[#4A3822]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border font-medium tabular-nums ${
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

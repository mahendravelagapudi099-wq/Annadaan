"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

type ToastKind = "success" | "error" | "info";

interface ToastItem {
  id: string;
  message: string;
  kind: ToastKind;
}

interface ToastContextValue {
  showToast: (message: string, kind?: ToastKind) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, kind: ToastKind = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, kind }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const Icon =
            toast.kind === "success"
              ? CheckCircle2
              : toast.kind === "error"
              ? AlertCircle
              : Info;
          const iconColor =
            toast.kind === "success"
              ? "text-[#2D5A3D] dark:text-[#6EA881]"
              : toast.kind === "error"
              ? "text-[#B91C1C] dark:text-[#E6A3A3]"
              : "text-[#294E7A] dark:text-[#A4C2E6]";

          return (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-center gap-3 rounded-xl bg-white dark:bg-[#191B19] border border-[#E6E3DC] dark:border-[#2A2D2A] px-4 py-3 shadow-[0_6px_20px_rgba(28,31,29,0.08)]"
            >
              <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
              <p className="text-sm font-medium text-[#1C1F1D] dark:text-[#F3F4F1] flex-1">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 text-[#5F6560] hover:text-[#1C1F1D] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Card } from "./Card";
import { Button } from "./Button";

interface ErrorBannerProps {
  message: string;
  retryLabel?: string;
  onRetry: () => void;
}

export function ErrorBanner({
  message,
  retryLabel = "Retry",
  onRetry,
}: ErrorBannerProps) {
  return (
    <Card
      role="alert"
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-[#F2D0D0] bg-[#FDF1F1]/70 dark:border-[#4F2929] dark:bg-[#2E1919]/60"
    >
      <div className="flex items-start gap-2.5 text-sm text-[#991B1B] dark:text-[#E6A3A3]">
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{message}</span>
      </div>
      <Button variant="secondary" onClick={onRetry} className="shrink-0">
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        {retryLabel}
      </Button>
    </Card>
  );
}
